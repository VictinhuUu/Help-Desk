package com.ticketflow.controller;

import com.ticketflow.dto.DashboardDtos.DashboardResponse;
import com.ticketflow.service.DashboardService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/dashboard")
@RequiredArgsConstructor
@Tag(name = "Dashboard")
public class DashboardController {
    private final DashboardService service;

    @GetMapping
    public DashboardResponse get() { return service.compute(); }
}
