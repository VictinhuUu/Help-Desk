package com.ticketflow.dto;

import com.ticketflow.entity.Role;
import jakarta.validation.constraints.*;

public class AuthDtos {
    public record LoginRequest(
        @NotBlank @Email String email,
        @NotBlank String password
    ) {}

    public record RegisterRequest(
        @NotBlank @Size(min = 2, max = 150) String name,
        @NotBlank @Email String email,
        @NotBlank @Size(min = 6, max = 100) String password,
        String phone,
        String company,
        String jobTitle,
        Long departmentId
    ) {}

    public record AuthResponse(
        String accessToken,
        String refreshToken,
        UserDtos.UserResponse user
    ) {}

    public record RefreshRequest(@NotBlank String refreshToken) {}
}
