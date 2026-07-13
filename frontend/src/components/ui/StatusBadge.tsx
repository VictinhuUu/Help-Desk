import type { TicketStatus } from "@/types";

const map: Record<TicketStatus, { label: string; cls: string }> = {
  OPEN:         { label: "Aberto",           cls: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300" },
  IN_PROGRESS:  { label: "Em Atendimento",   cls: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300" },
  WAITING_USER: { label: "Aguardando",       cls: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300" },
  RESOLVED:     { label: "Resolvido",        cls: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300" },
  CLOSED:       { label: "Fechado",          cls: "bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300" },
};

export default function StatusBadge({ status }: { status: TicketStatus }) {
  const s = map[status];
  return <span className={`badge ${s.cls}`}>{s.label}</span>;
}
