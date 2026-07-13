package com.ticketflow.controller;

import com.ticketflow.dto.CategoryDtos.*;
import com.ticketflow.service.CategoryService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/categories")
@RequiredArgsConstructor
@Tag(name = "Categories")
public class CategoryController {
    private final CategoryService service;

    @GetMapping public List<CategoryResponse> list() { return service.list(); }

    @PostMapping @PreAuthorize("hasRole('ADMIN')")
    public CategoryResponse create(@Valid @RequestBody UpsertCategoryRequest r) { return service.create(r); }

    @PutMapping("/{id}") @PreAuthorize("hasRole('ADMIN')")
    public CategoryResponse update(@PathVariable Long id, @Valid @RequestBody UpsertCategoryRequest r) {
        return service.update(id, r);
    }

    @DeleteMapping("/{id}") @PreAuthorize("hasRole('ADMIN')")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
