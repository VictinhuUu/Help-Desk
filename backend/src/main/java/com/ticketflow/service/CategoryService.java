package com.ticketflow.service;

import com.ticketflow.dto.CategoryDtos.*;
import com.ticketflow.entity.Category;
import com.ticketflow.exception.NotFoundException;
import com.ticketflow.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryService {
    private final CategoryRepository repo;

    public List<CategoryResponse> list() {
        return repo.findAll().stream()
            .map(c -> new CategoryResponse(c.getId(), c.getName(), c.getDescription()))
            .toList();
    }

    @Transactional
    public CategoryResponse create(UpsertCategoryRequest req) {
        Category c = repo.save(Category.builder().name(req.name()).description(req.description()).build());
        return new CategoryResponse(c.getId(), c.getName(), c.getDescription());
    }

    @Transactional
    public CategoryResponse update(Long id, UpsertCategoryRequest req) {
        Category c = repo.findById(id).orElseThrow(() -> new NotFoundException("Category not found"));
        c.setName(req.name());
        c.setDescription(req.description());
        return new CategoryResponse(c.getId(), c.getName(), c.getDescription());
    }

    @Transactional
    public void delete(Long id) { repo.deleteById(id); }
}
