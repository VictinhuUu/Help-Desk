package com.ticketflow.dto;

import com.ticketflow.entity.Role;
import jakarta.validation.constraints.*;
import java.time.Instant;

public class UserDtos {
    public record UserResponse(
        Long id, String name, String email, String phone, String company,
        String jobTitle, String avatarUrl, Role role, boolean active,
        Long departmentId, String departmentName, Instant createdAt
    ) {}

    public record CreateUserRequest(
        @NotBlank String name,
        @NotBlank @Email String email,
        @NotBlank @Size(min = 6) String password,
        String phone, String company, String jobTitle,
        @NotNull Role role,
        Long departmentId
    ) {}

    public record UpdateUserRequest(
        @NotBlank String name,
        String phone, String company, String jobTitle,
        Long departmentId, Role role, Boolean active
    ) {}

    public record ChangePasswordRequest(
        @NotBlank String currentPassword,
        @NotBlank @Size(min = 6) String newPassword
    ) {}
}
