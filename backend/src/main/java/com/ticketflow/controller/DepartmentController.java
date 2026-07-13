package com.ticketflow.controller;

import com.ticketflow.dto.DepartmentDtos.*;
import com.ticketflow.service.DepartmentService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/departments")
@RequiredArgsConstructor
@Tag(name = "Departments")
public class DepartmentController {
    private final DepartmentService service;

    @GetMapping public List<DepartmentResponse> list() { return service.list(); }

    @PostMapping @PreAuthorize("hasRole('ADMIN')")
    public DepartmentResponse create(@Valid @RequestBody UpsertDepartmentRequest r) { return service.create(r); }

    @PutMapping("/{id}") @PreAuthorize("hasRole('ADMIN')")
    public DepartmentResponse update(@PathVariable Long id, @Valid @RequestBody UpsertDepartmentRequest r) {
        return service.update(id, r);
    }

    @DeleteMapping("/{id}") @PreAuthorize("hasRole('ADMIN')")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
