package com.ticketflow;

import com.ticketflow.dto.AuthDtos;
import com.ticketflow.entity.Role;
import com.ticketflow.entity.User;
import com.ticketflow.repository.UserRepository;
import com.ticketflow.service.AuthService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@ActiveProfiles("test")
@Transactional
class AuthServiceTest {

    @Autowired AuthService authService;
    @Autowired UserRepository userRepository;
    @Autowired PasswordEncoder encoder;

    @Test
    void loginReturnsTokens() {
        userRepository.save(User.builder()
            .name("Test").email("t@t.com").password(encoder.encode("secret123"))
            .role(Role.USER).active(true).build());
        var res = authService.login(new AuthDtos.LoginRequest("t@t.com", "secret123"));
        assertThat(res.accessToken()).isNotBlank();
        assertThat(res.user().email()).isEqualTo("t@t.com");
    }
}
