package com.ticketflow.service;

import com.ticketflow.dto.DashboardDtos.*;
import com.ticketflow.entity.Ticket;
import com.ticketflow.entity.TicketPriority;
import com.ticketflow.entity.TicketStatus;
import com.ticketflow.repository.TicketRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.*;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardService {
    private final TicketRepository ticketRepo;

    public DashboardResponse compute() {
        List<Ticket> all = ticketRepo.findAll();
        long open = count(all, t -> t.getStatus() == TicketStatus.OPEN);
        long inProg = count(all, t -> t.getStatus() == TicketStatus.IN_PROGRESS);
        long waiting = count(all, t -> t.getStatus() == TicketStatus.WAITING_USER);
        long resolved = count(all, t -> t.getStatus() == TicketStatus.RESOLVED);
        long closed = count(all, t -> t.getStatus() == TicketStatus.CLOSED);
        long urgent = count(all, t -> t.getPriority() == TicketPriority.URGENT);
        LocalDate today = LocalDate.now();
        long todayCount = count(all, t ->
            LocalDate.ofInstant(t.getCreatedAt(), ZoneId.systemDefault()).equals(today));

        double avg = all.stream().filter(t -> t.getClosedAt() != null)
            .mapToLong(t -> ChronoUnit.HOURS.between(t.getCreatedAt(), t.getClosedAt()))
            .average().orElse(0);

        List<ChartPoint> byCategory = all.stream()
            .collect(Collectors.groupingBy(t -> t.getCategory().getName(), Collectors.counting()))
            .entrySet().stream().map(e -> new ChartPoint(e.getKey(), e.getValue())).toList();

        List<ChartPoint> byPriority = Arrays.stream(TicketPriority.values())
            .map(p -> new ChartPoint(p.name(), count(all, t -> t.getPriority() == p))).toList();

        List<ChartPoint> byStatus = Arrays.stream(TicketStatus.values())
            .map(s -> new ChartPoint(s.name(), count(all, t -> t.getStatus() == s))).toList();

        Map<String, Long> monthMap = new LinkedHashMap<>();
        for (int i = 5; i >= 0; i--) {
            YearMonth ym = YearMonth.now().minusMonths(i);
            monthMap.put(ym.toString(), 0L);
        }
        for (Ticket t : all) {
            YearMonth ym = YearMonth.from(LocalDate.ofInstant(t.getCreatedAt(), ZoneId.systemDefault()));
            monthMap.computeIfPresent(ym.toString(), (k,v) -> v + 1);
        }
        List<ChartPoint> byMonth = monthMap.entrySet().stream()
            .map(e -> new ChartPoint(e.getKey(), e.getValue())).toList();

        List<ChartPoint> topTechs = all.stream()
            .filter(t -> t.getAssignee() != null)
            .collect(Collectors.groupingBy(t -> t.getAssignee().getName(), Collectors.counting()))
            .entrySet().stream()
            .sorted(Map.Entry.<String,Long>comparingByValue().reversed())
            .limit(5)
            .map(e -> new ChartPoint(e.getKey(), e.getValue())).toList();

        return new DashboardResponse(
            new Summary(open, inProg, waiting, resolved, closed, urgent, todayCount, avg),
            byCategory, byPriority, byStatus, byMonth, topTechs);
    }

    private long count(List<Ticket> l, java.util.function.Predicate<Ticket> p) {
        return l.stream().filter(p).count();
    }
}
