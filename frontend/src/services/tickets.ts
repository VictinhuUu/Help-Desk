import api from "./api";
import type { Page, Ticket, Message, TicketPriority, TicketStatus } from "@/types";

export interface TicketFilters {
  search?: string;
  status?: TicketStatus;
  priority?: TicketPriority;
  categoryId?: number;
  assigneeId?: number;
  page?: number;
  size?: number;
  sort?: string;
}

export const ticketsService = {
  async list(f: TicketFilters = {}): Promise<Page<Ticket>> {
    const { data } = await api.get("/tickets", { params: f });
    return data;
  },
  async get(id: number): Promise<Ticket> { return (await api.get(`/tickets/${id}`)).data; },
  async create(payload: { title: string; description: string; categoryId: number; priority: TicketPriority; }) {
    return (await api.post("/tickets", payload)).data;
  },
  async updateStatus(id: number, status: TicketStatus) {
    return (await api.put(`/tickets/${id}/status`, { status })).data;
  },
  async assign(id: number, assigneeId: number) {
    return (await api.post(`/tickets/${id}/assign`, { assigneeId })).data;
  },
  async messages(id: number): Promise<Message[]> {
    return (await api.get(`/tickets/${id}/messages`)).data;
  },
  async sendMessage(id: number, content: string): Promise<Message> {
    return (await api.post(`/tickets/${id}/messages`, { content })).data;
  },
  async history(id: number) { return (await api.get(`/tickets/${id}/history`)).data; },
  async uploadAttachment(id: number, file: File) {
    const form = new FormData();
    form.append("file", file);
    return (await api.post(`/tickets/${id}/attachments`, form, {
      headers: { "Content-Type": "multipart/form-data" },
    })).data;
  },
};
