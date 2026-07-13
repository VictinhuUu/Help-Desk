import type { TicketPriority } from "@/types";

const map: Record<TicketPriority, { label: string; cls: string }> = {
  LOW:    { label: "Baixa",   cls: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300" },
  MEDIUM: { label: "Média",   cls: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300" },
  HIGH:   { label: "Alta",    cls: "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300" },
  URGENT: { label: "Urgente", cls: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300" },
};

export default function PriorityBadge({ priority }: { priority: TicketPriority }) {
  const p = map[priority];
  return <span className={`badge ${p.cls}`}>{p.label}</span>;
}
