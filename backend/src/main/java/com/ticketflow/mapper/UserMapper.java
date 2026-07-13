package com.ticketflow.mapper;

import com.ticketflow.dto.UserDtos.UserResponse;
import com.ticketflow.entity.User;
import org.springframework.stereotype.Component;

@Component
public class UserMapper {
    public UserResponse toResponse(User u) {
        return new UserResponse(
            u.getId(), u.getName(), u.getEmail(), u.getPhone(), u.getCompany(),
            u.getJobTitle(), u.getAvatarUrl(), u.getRole(), u.isActive(),
            u.getDepartment() != null ? u.getDepartment().getId() : null,
            u.getDepartment() != null ? u.getDepartment().getName() : null,
            u.getCreatedAt()
        );
    }
}
