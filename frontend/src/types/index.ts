export type Role = "USER" | "TECH" | "ADMIN";
export type TicketStatus = "OPEN" | "IN_PROGRESS" | "WAITING_USER" | "RESOLVED" | "CLOSED";
export type TicketPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

export interface User {
  id: number; name: string; email: string; phone?: string; company?: string;
  jobTitle?: string; avatarUrl?: string; role: Role; active: boolean;
  departmentId?: number; departmentName?: string; createdAt: string;
}

export interface Ticket {
  id: number; code: string; title: string; description: string;
  priority: TicketPriority; status: TicketStatus;
  categoryId: number; categoryName: string;
  authorId: number; authorName: string;
  assigneeId?: number; assigneeName?: string;
  createdAt: string; updatedAt: string; closedAt?: string;
}

export interface Message {
  id: number; ticketId: number; authorId: number; authorName: string;
  content: string; createdAt: string;
}

export interface Category { id: number; name: string; description?: string; }
export interface Department { id: number; name: string; }

export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}
