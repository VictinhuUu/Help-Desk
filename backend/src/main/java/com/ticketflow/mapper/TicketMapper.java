package com.ticketflow.mapper;

import com.ticketflow.dto.TicketDtos.*;
import com.ticketflow.entity.*;
import org.springframework.stereotype.Component;

@Component
public class TicketMapper {
    public TicketResponse toResponse(Ticket t) {
        return new TicketResponse(
            t.getId(), t.getCode(), t.getTitle(), t.getDescription(),
            t.getPriority(), t.getStatus(),
            t.getCategory().getId(), t.getCategory().getName(),
            t.getAuthor().getId(), t.getAuthor().getName(),
            t.getAssignee() != null ? t.getAssignee().getId() : null,
            t.getAssignee() != null ? t.getAssignee().getName() : null,
            t.getCreatedAt(), t.getUpdatedAt(), t.getClosedAt()
        );
    }
    public MessageResponse toMessage(Message m) {
        return new MessageResponse(m.getId(), m.getTicket().getId(),
            m.getAuthor().getId(), m.getAuthor().getName(),
            m.getContent(), m.getCreatedAt());
    }
    public HistoryResponse toHistory(TicketHistory h) {
        return new HistoryResponse(h.getId(), h.getAction(), h.getDetails(),
            h.getUser() != null ? h.getUser().getId() : null,
            h.getUser() != null ? h.getUser().getName() : null,
            h.getCreatedAt());
    }
    public AttachmentResponse toAttachment(Attachment a, String url) {
        return new AttachmentResponse(a.getId(), a.getFileName(), a.getContentType(),
            a.getSizeBytes(), url, a.getCreatedAt());
    }
}
