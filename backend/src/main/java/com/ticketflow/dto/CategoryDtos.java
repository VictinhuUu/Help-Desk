package com.ticketflow.dto;

import jakarta.validation.constraints.NotBlank;

public class CategoryDtos {
    public record CategoryResponse(Long id, String name, String description) {}
    public record UpsertCategoryRequest(@NotBlank String name, String description) {}
}
