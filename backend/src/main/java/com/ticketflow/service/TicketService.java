package com.ticketflow.service;

import com.ticketflow.dto.TicketDtos.*;
import com.ticketflow.entity.*;
import com.ticketflow.exception.BusinessException;
import com.ticketflow.exception.NotFoundException;
import com.ticketflow.mapper.TicketMapper;
import com.ticketflow.repository.*;
import com.ticketflow.security.AuthenticatedUserProvider;
import com.ticketflow.websocket.RealtimeGateway;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TicketService {
    private final TicketRepository ticketRepo;
    private final MessageRepository messageRepo;
    private final CategoryRepository categoryRepo;
    private final UserRepository userRepo;
    private final TicketHistoryRepository historyRepo;
    private final NotificationRepository notificationRepo;
    private final TicketMapper mapper;
    private final AuthenticatedUserProvider currentUser;
    private final RealtimeGateway realtime;

    public Page<TicketResponse> list(String search, TicketStatus status, TicketPriority priority,
                                      Long categoryId, Long assigneeId, Pageable pageable) {
        User me = currentUser.current();
        Specification<Ticket> spec = Specification.where(null);
        if (me.getRole() == Role.USER) {
            spec = spec.and((r, q, cb) -> cb.equal(r.get("author").get("id"), me.getId()));
        }
        if (search != null && !search.isBlank()) {
            String like = "%" + search.toLowerCase() + "%";
            spec = spec.and((r, q, cb) -> cb.or(
                cb.like(cb.lower(r.get("title")), like),
                cb.like(cb.lower(r.get("code")), like)));
        }
        if (status != null)     spec = spec.and((r, q, cb) -> cb.equal(r.get("status"), status));
        if (priority != null)   spec = spec.and((r, q, cb) -> cb.equal(r.get("priority"), priority));
        if (categoryId != null) spec = spec.and((r, q, cb) -> cb.equal(r.get("category").get("id"), categoryId));
        if (assigneeId != null) spec = spec.and((r, q, cb) -> cb.equal(r.get("assignee").get("id"), assigneeId));
        return ticketRepo.findAll(spec, pageable).map(mapper::toResponse);
    }

    public TicketResponse get(Long id) { return mapper.toResponse(loadWithAccess(id)); }

    @Transactional
    public TicketResponse create(CreateTicketRequest req) {
        User me = currentUser.current();
        Category cat = categoryRepo.findById(req.categoryId())
            .orElseThrow(() -> new NotFoundException("Category not found"));
        Ticket t = Ticket.builder()
            .code(generateCode()).title(req.title()).description(req.description())
            .priority(req.priority()).status(TicketStatus.OPEN)
            .category(cat).author(me).build();
        ticketRepo.save(t);
        history(t, me, "TICKET_CREATED", "Ticket criado por " + me.getName());
        return mapper.toResponse(t);
    }

    @Transactional
    public TicketResponse updateStatus(Long id, TicketStatus status) {
        Ticket t = loadWithAccess(id);
        User me = currentUser.current();
        requireTechOrAdmin(me);
        t.setStatus(status);
        if (status == TicketStatus.RESOLVED || status == TicketStatus.CLOSED) {
            t.setClosedAt(Instant.now());
        }
        history(t, me, "STATUS_CHANGED", status.name());
        notify(t.getAuthor(), t, "Status atualizado", "O status do chamado " + t.getCode() + " mudou para " + status);
        realtime.publishTicket(t.getId(), mapper.toResponse(t));
        return mapper.toResponse(t);
    }

    @Transactional
    public TicketResponse assign(Long id, Long assigneeId) {
        Ticket t = loadWithAccess(id);
        User me = currentUser.current();
        requireTechOrAdmin(me);
        User assignee = userRepo.findById(assigneeId)
            .orElseThrow(() -> new NotFoundException("Assignee not found"));
        t.setAssignee(assignee);
        if (t.getStatus() == TicketStatus.OPEN) t.setStatus(TicketStatus.IN_PROGRESS);
        history(t, me, "ASSIGNED", "Responsável: " + assignee.getName());
        notify(t.getAuthor(), t, "Chamado assumido", assignee.getName() + " assumiu seu chamado " + t.getCode());
        realtime.publishTicket(t.getId(), mapper.toResponse(t));
        return mapper.toResponse(t);
    }

    @Transactional
    public MessageResponse addMessage(Long ticketId, CreateMessageRequest req) {
        Ticket t = loadWithAccess(ticketId);
        User me = currentUser.current();
        Message m = messageRepo.save(Message.builder()
            .ticket(t).author(me).content(req.content()).build());
        history(t, me, "MESSAGE_SENT", "Mensagem enviada");
        MessageResponse dto = mapper.toMessage(m);
        realtime.publishMessage(t.getId(), dto);
        User target = me.getId().equals(t.getAuthor().getId()) ? t.getAssignee() : t.getAuthor();
        if (target != null) notify(target, t, "Nova mensagem no chamado " + t.getCode(), req.content());
        return dto;
    }

    public List<MessageResponse> messages(Long ticketId) {
        loadWithAccess(ticketId);
        return messageRepo.findByTicketIdOrderByCreatedAtAsc(ticketId)
            .stream().map(mapper::toMessage).toList();
    }

    public List<HistoryResponse> history(Long ticketId) {
        loadWithAccess(ticketId);
        return historyRepo.findByTicketIdOrderByCreatedAtDesc(ticketId)
            .stream().map(mapper::toHistory).toList();
    }

    // ---- helpers ----
    Ticket loadWithAccess(Long id) {
        Ticket t = ticketRepo.findById(id)
            .orElseThrow(() -> new NotFoundException("Ticket not found"));
        User me = currentUser.current();
        if (me.getRole() == Role.USER && !me.getId().equals(t.getAuthor().getId())) {
            throw new BusinessException("Access denied to this ticket");
        }
        return t;
    }

    private void requireTechOrAdmin(User u) {
        if (u.getRole() == Role.USER) throw new BusinessException("Requires TECH or ADMIN");
    }

    private String generateCode() {
        return "TF-" + UUID.randomUUID().toString().substring(0,8).toUpperCase();
    }

    private void history(Ticket t, User u, String action, String details) {
        historyRepo.save(TicketHistory.builder().ticket(t).user(u).action(action).details(details).build());
    }

    private void notify(User user, Ticket t, String title, String msg) {
        Notification n = notificationRepo.save(Notification.builder()
            .user(user).ticket(t).title(title).message(msg).read(false).build());
        realtime.publishNotification(user.getEmail(), n);
    }
}
