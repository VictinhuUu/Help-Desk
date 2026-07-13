package com.ticketflow.service;

import com.ticketflow.dto.AuthDtos.*;
import com.ticketflow.dto.UserDtos.UserResponse;
import com.ticketflow.entity.Department;
import com.ticketflow.entity.Role;
import com.ticketflow.entity.User;
import com.ticketflow.exception.BusinessException;
import com.ticketflow.exception.NotFoundException;
import com.ticketflow.mapper.UserMapper;
import com.ticketflow.repository.DepartmentRepository;
import com.ticketflow.repository.UserRepository;
import com.ticketflow.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository userRepository;
    private final DepartmentRepository departmentRepository;
    private final PasswordEncoder encoder;
    private final AuthenticationManager authManager;
    private final JwtService jwtService;
    private final UserMapper userMapper;

    @Transactional
    public AuthResponse register(RegisterRequest req) {
        if (userRepository.existsByEmail(req.email())) {
            throw new BusinessException("Email already registered");
        }
        Department dep = null;
        if (req.departmentId() != null) {
            dep = departmentRepository.findById(req.departmentId())
                .orElseThrow(() -> new NotFoundException("Department not found"));
        }
        User u = User.builder()
            .name(req.name()).email(req.email())
            .password(encoder.encode(req.password()))
            .phone(req.phone()).company(req.company()).jobTitle(req.jobTitle())
            .role(Role.USER).active(true).department(dep)
            .build();
        userRepository.save(u);
        return buildTokens(u);
    }

    public AuthResponse login(LoginRequest req) {
        try {
            authManager.authenticate(new UsernamePasswordAuthenticationToken(req.email(), req.password()));
        } catch (BadCredentialsException e) {
            throw new BusinessException("Invalid credentials");
        }
        User u = userRepository.findByEmail(req.email())
            .orElseThrow(() -> new NotFoundException("User not found"));
        return buildTokens(u);
    }

    public AuthResponse refresh(RefreshRequest req) {
        String email = jwtService.extractSubject(req.refreshToken());
        User u = userRepository.findByEmail(email)
            .orElseThrow(() -> new NotFoundException("User not found"));
        return buildTokens(u);
    }

    private AuthResponse buildTokens(User u) {
        String access = jwtService.generateAccessToken(u.getEmail(),
            Map.of("role", u.getRole().name(), "userId", u.getId()));
        String refresh = jwtService.generateRefreshToken(u.getEmail());
        UserResponse dto = userMapper.toResponse(u);
        return new AuthResponse(access, refresh, dto);
    }
}
