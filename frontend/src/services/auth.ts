import api from "./api";
import type { User } from "@/types";

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export const authService = {
  async login(email: string, password: string): Promise<AuthResponse> {
    const { data } = await api.post("/auth/login", { email, password });
    return data;
  },
  async register(payload: any): Promise<AuthResponse> {
    const { data } = await api.post("/auth/register", payload);
    return data;
  },
  async me(): Promise<User> {
    const { data } = await api.get("/users/me");
    return data;
  },
};
