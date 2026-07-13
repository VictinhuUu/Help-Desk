package com.ticketflow.service;

import com.ticketflow.dto.UserDtos.*;
import com.ticketflow.entity.Department;
import com.ticketflow.entity.User;
import com.ticketflow.exception.BusinessException;
import com.ticketflow.exception.NotFoundException;
import com.ticketflow.mapper.UserMapper;
import com.ticketflow.repository.DepartmentRepository;
import com.ticketflow.repository.UserRepository;
import com.ticketflow.security.AuthenticatedUserProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;
    private final DepartmentRepository departmentRepository;
    private final PasswordEncoder encoder;
    private final UserMapper mapper;
    private final AuthenticatedUserProvider currentUser;

    public Page<UserResponse> list(Pageable pageable) {
        return userRepository.findAll(pageable).map(mapper::toResponse);
    }

    public UserResponse get(Long id) {
        return mapper.toResponse(userRepository.findById(id)
            .orElseThrow(() -> new NotFoundException("User not found")));
    }

    public UserResponse me() { return mapper.toResponse(currentUser.current()); }

    @Transactional
    public UserResponse create(CreateUserRequest req) {
        if (userRepository.existsByEmail(req.email()))
            throw new BusinessException("Email already registered");
        Department dep = req.departmentId() == null ? null :
            departmentRepository.findById(req.departmentId())
                .orElseThrow(() -> new NotFoundException("Department not found"));
        User u = User.builder()
            .name(req.name()).email(req.email())
            .password(encoder.encode(req.password()))
            .phone(req.phone()).company(req.company()).jobTitle(req.jobTitle())
            .role(req.role()).active(true).department(dep)
            .build();
        return mapper.toResponse(userRepository.save(u));
    }

    @Transactional
    public UserResponse update(Long id, UpdateUserRequest req) {
        User u = userRepository.findById(id)
            .orElseThrow(() -> new NotFoundException("User not found"));
        u.setName(req.name());
        u.setPhone(req.phone());
        u.setCompany(req.company());
        u.setJobTitle(req.jobTitle());
        if (req.role() != null) u.setRole(req.role());
        if (req.active() != null) u.setActive(req.active());
        if (req.departmentId() != null) {
            u.setDepartment(departmentRepository.findById(req.departmentId())
                .orElseThrow(() -> new NotFoundException("Department not found")));
        }
        return mapper.toResponse(u);
    }

    @Transactional
    public void delete(Long id) {
        User u = userRepository.findById(id)
            .orElseThrow(() -> new NotFoundException("User not found"));
        u.setActive(false); // soft-deactivate
    }

    @Transactional
    public void changePassword(ChangePasswordRequest req) {
        User u = currentUser.current();
        if (!encoder.matches(req.currentPassword(), u.getPassword())) {
            throw new BusinessException("Current password is incorrect");
        }
        u.setPassword(encoder.encode(req.newPassword()));
    }
}
