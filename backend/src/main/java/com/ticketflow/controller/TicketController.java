package com.ticketflow.controller;

import com.ticketflow.dto.TicketDtos.*;
import com.ticketflow.entity.TicketPriority;
import com.ticketflow.entity.TicketStatus;
import com.ticketflow.service.AttachmentService;
import com.ticketflow.service.TicketService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/tickets")
@RequiredArgsConstructor
@Tag(name = "Tickets")
public class TicketController {
    private final TicketService ticketService;
    private final AttachmentService attachmentService;

    @GetMapping
    public Page<TicketResponse> list(
        @RequestParam(required = false) String search,
        @RequestParam(required = false) TicketStatus status,
        @RequestParam(required = false) TicketPriority priority,
        @RequestParam(required = false) Long categoryId,
        @RequestParam(required = false) Long assigneeId,
        Pageable pageable) {
        return ticketService.list(search, status, priority, categoryId, assigneeId, pageable);
    }

    @GetMapping("/{id}")
    public TicketResponse get(@PathVariable Long id) { return ticketService.get(id); }

    @PostMapping
    public TicketResponse create(@Valid @RequestBody CreateTicketRequest req) {
        return ticketService.create(req);
    }

    @PutMapping("/{id}/status")
    public TicketResponse status(@PathVariable Long id, @Valid @RequestBody UpdateStatusRequest req) {
        return ticketService.updateStatus(id, req.status());
    }

    @PostMapping("/{id}/assign")
    public TicketResponse assign(@PathVariable Long id, @Valid @RequestBody AssignRequest req) {
        return ticketService.assign(id, req.assigneeId());
    }

    @GetMapping("/{id}/messages")
    public List<MessageResponse> messages(@PathVariable Long id) { return ticketService.messages(id); }

    @PostMapping("/{id}/messages")
    public MessageResponse addMessage(@PathVariable Long id, @Valid @RequestBody CreateMessageRequest req) {
        return ticketService.addMessage(id, req);
    }

    @GetMapping("/{id}/history")
    public List<HistoryResponse> history(@PathVariable Long id) { return ticketService.history(id); }

    @GetMapping("/{id}/attachments")
    public List<AttachmentResponse> attachments(@PathVariable Long id) { return attachmentService.list(id); }

    @PostMapping("/{id}/attachments")
    public AttachmentResponse upload(@PathVariable Long id, @RequestParam("file") MultipartFile file) {
        return attachmentService.upload(id, file);
    }
}
