package com.ticketflow.websocket;

import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class RealtimeGateway {
    private final SimpMessagingTemplate messaging;

    public void publishMessage(Long ticketId, Object payload) {
        messaging.convertAndSend("/topic/tickets/" + ticketId + "/messages", payload);
    }
    public void publishTicket(Long ticketId, Object payload) {
        messaging.convertAndSend("/topic/tickets/" + ticketId, payload);
    }
    public void publishNotification(String userEmail, Object payload) {
        messaging.convertAndSendToUser(userEmail, "/queue/notifications", payload);
    }
}
