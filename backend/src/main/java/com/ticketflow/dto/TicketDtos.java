package com.ticketflow.dto;

import com.ticketflow.entity.TicketPriority;
import com.ticketflow.entity.TicketStatus;
import jakarta.validation.constraints.*;
import java.time.Instant;

public class TicketDtos {
    public record CreateTicketRequest(
        @NotBlank @Size(max = 180) String title,
        @NotBlank String description,
        @NotNull Long categoryId,
        @NotNull TicketPriority priority
    ) {}

    public record TicketResponse(
        Long id, String code, String title, String description,
        TicketPriority priority, TicketStatus status,
        Long categoryId, String categoryName,
        Long authorId, String authorName,
        Long assigneeId, String assigneeName,
        Instant createdAt, Instant updatedAt, Instant closedAt
    ) {}

    public record UpdateStatusRequest(@NotNull TicketStatus status) {}
    public record AssignRequest(@NotNull Long assigneeId) {}
    public record CreateMessageRequest(@NotBlank String content) {}

    public record MessageResponse(
        Long id, Long ticketId, Long authorId, String authorName,
        String content, Instant createdAt
    ) {}

    public record HistoryResponse(
        Long id, String action, String details,
        Long userId, String userName, Instant createdAt
    ) {}

    public record AttachmentResponse(
        Long id, String fileName, String contentType,
        Long sizeBytes, String url, Instant createdAt
    ) {}
}
