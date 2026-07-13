import api from "./api";
import type { Page, Role, User } from "@/types";

export const usersService = {
  list: async (params: any = {}): Promise<Page<User>> =>
    (await api.get("/users", { params })).data,
  get: async (id: number): Promise<User> => (await api.get(`/users/${id}`)).data,
  create: async (payload: any) => (await api.post("/users", payload)).data,
  update: async (id: number, payload: any) => (await api.put(`/users/${id}`, payload)).data,
  remove: async (id: number) => (await api.delete(`/users/${id}`)).data,
  changePassword: async (currentPassword: string, newPassword: string) =>
    (await api.post("/users/me/change-password", { currentPassword, newPassword })).data,
};
