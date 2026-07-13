package com.ticketflow.service;

import com.ticketflow.dto.DepartmentDtos.*;
import com.ticketflow.entity.Department;
import com.ticketflow.exception.NotFoundException;
import com.ticketflow.repository.DepartmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DepartmentService {
    private final DepartmentRepository repo;

    public List<DepartmentResponse> list() {
        return repo.findAll().stream()
            .map(d -> new DepartmentResponse(d.getId(), d.getName()))
            .toList();
    }

    @Transactional
    public DepartmentResponse create(UpsertDepartmentRequest req) {
        Department d = repo.save(Department.builder().name(req.name()).build());
        return new DepartmentResponse(d.getId(), d.getName());
    }

    @Transactional
    public DepartmentResponse update(Long id, UpsertDepartmentRequest req) {
        Department d = repo.findById(id).orElseThrow(() -> new NotFoundException("Department not found"));
        d.setName(req.name());
        return new DepartmentResponse(d.getId(), d.getName());
    }

    @Transactional
    public void delete(Long id) { repo.deleteById(id); }
}
