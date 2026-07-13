package com.ticketflow.dto;

import java.util.List;
import java.util.Map;

public class DashboardDtos {
    public record Summary(
        long open, long inProgress, long waitingUser, long resolved, long closed,
        long urgent, long todayCount, double avgResolutionHours
    ) {}
    public record ChartPoint(String label, long value) {}
    public record DashboardResponse(
        Summary summary,
        List<ChartPoint> byCategory,
        List<ChartPoint> byPriority,
        List<ChartPoint> byStatus,
        List<ChartPoint> byMonth,
        List<ChartPoint> topTechnicians
    ) {}
}
