import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

export function connectRealtime(token: string) {
  const url = (import.meta.env.VITE_API_URL || "http://localhost:8080/api") + "/ws";
  const client = new Client({
    webSocketFactory: () => new SockJS(url),
    connectHeaders: { Authorization: `Bearer ${token}` },
    reconnectDelay: 5000,
  });
  return client;
}
