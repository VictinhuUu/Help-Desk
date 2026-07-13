package com.ticketflow.controller;

import com.ticketflow.dto.UserDtos.*;
import com.ticketflow.service.UserService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
@Tag(name = "Users")
public class UserController {
    private final UserService userService;

    @GetMapping("/me")
    public UserResponse me() { return userService.me(); }

    @PostMapping("/me/change-password")
    public void changePassword(@Valid @RequestBody ChangePasswordRequest req) {
        userService.changePassword(req);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','TECH')")
    public Page<UserResponse> list(Pageable pageable) { return userService.list(pageable); }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','TECH')")
    public UserResponse get(@PathVariable Long id) { return userService.get(id); }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public UserResponse create(@Valid @RequestBody CreateUserRequest req) { return userService.create(req); }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public UserResponse update(@PathVariable Long id, @Valid @RequestBody UpdateUserRequest req) {
        return userService.update(id, req);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public void delete(@PathVariable Long id) { userService.delete(id); }
}
