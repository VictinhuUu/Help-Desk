package com.ticketflow.repository;

import com.ticketflow.entity.Ticket;
import com.ticketflow.entity.TicketStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface TicketRepository extends JpaRepository<Ticket, Long>, JpaSpecificationExecutor<Ticket> {
    Page<Ticket> findByAuthorId(Long authorId, Pageable pageable);
    long countByStatus(TicketStatus status);
}
