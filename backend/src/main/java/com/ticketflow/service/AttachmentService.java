package com.ticketflow.service;

import com.ticketflow.dto.TicketDtos.AttachmentResponse;
import com.ticketflow.entity.Attachment;
import com.ticketflow.entity.Ticket;
import com.ticketflow.exception.BusinessException;
import com.ticketflow.exception.NotFoundException;
import com.ticketflow.mapper.TicketMapper;
import com.ticketflow.repository.AttachmentRepository;
import com.ticketflow.repository.TicketRepository;
import com.ticketflow.security.AuthenticatedUserProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AttachmentService {
    private final AttachmentRepository repo;
    private final TicketRepository ticketRepo;
    private final AuthenticatedUserProvider currentUser;
    private final TicketMapper mapper;

    @Value("${app.upload.dir}")
    private String uploadDir;

    @Transactional
    public AttachmentResponse upload(Long ticketId, MultipartFile file) {
        if (file.isEmpty()) throw new BusinessException("Empty file");
        Ticket t = ticketRepo.findById(ticketId)
            .orElseThrow(() -> new NotFoundException("Ticket not found"));
        try {
            Path dir = Paths.get(uploadDir);
            Files.createDirectories(dir);
            String stored = UUID.randomUUID() + "_" + file.getOriginalFilename();
            Path target = dir.resolve(stored);
            file.transferTo(target.toFile());
            Attachment a = repo.save(Attachment.builder()
                .ticket(t).uploader(currentUser.current())
                .fileName(file.getOriginalFilename())
                .storedName(stored)
                .contentType(file.getContentType())
                .sizeBytes(file.getSize())
                .build());
            return mapper.toAttachment(a, "/api/uploads/" + stored);
        } catch (IOException e) {
            throw new BusinessException("Failed to store file: " + e.getMessage());
        }
    }

    public List<AttachmentResponse> list(Long ticketId) {
        return repo.findByTicketIdOrderByCreatedAtDesc(ticketId).stream()
            .map(a -> mapper.toAttachment(a, "/api/uploads/" + a.getStoredName())).toList();
    }
}
