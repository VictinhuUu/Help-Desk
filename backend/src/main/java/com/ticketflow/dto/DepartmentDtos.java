package com.ticketflow.dto;

import jakarta.validation.constraints.NotBlank;

public class DepartmentDtos {
    public record DepartmentResponse(Long id, String name) {}
    public record UpsertDepartmentRequest(@NotBlank String name) {}
}
