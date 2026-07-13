import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ticketsService } from "@/services/tickets";
import type { TicketPriority, TicketStatus } from "@/types";
import StatusBadge from "@/components/ui/StatusBadge";
import PriorityBadge from "@/components/ui/PriorityBadge";
import EmptyState from "@/components/ui/EmptyState";
import { Search, PlusCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/Skeleton";

export default function TicketsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<TicketStatus | "">("");
  const [priority, setPriority] = useState<TicketPriority | "">("");
  const [page, setPage] = useState(0);

  const { data, isLoading } = useQuery({
    queryKey: ["tickets", { search, status, priority, page }],
    queryFn: () => ticketsService.list({
      search: search || undefined,
      status: status || undefined,
      priority: priority || undefined,
      page, size: 15, sort: "createdAt,desc",
    }),
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Chamados</h1>
          <p className="text-sm text-slate-500">Lista completa com filtros e busca</p>
        </div>
        <Link to="/app/tickets/new" className="btn-primary"><PlusCircle size={16}/> Novo Chamado</Link>
      </div>

      <div className="card p-4 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16}/>
          <input value={search} onChange={e=>setSearch(e.target.value)}
            placeholder="Pesquisar por código ou título…" className="input pl-9"/>
        </div>
        <select className="input w-auto" value={status} onChange={e=>setStatus(e.target.value as any)}>
          <option value="">Todos os status</option>
          <option value="OPEN">Aberto</option>
          <option value="IN_PROGRESS">Em Atendimento</option>
          <option value="WAITING_USER">Aguardando</option>
          <option value="RESOLVED">Resolvido</option>
          <option value="CLOSED">Fechado</option>
        </select>
        <select className="input w-auto" value={priority} onChange={e=>setPriority(e.target.value as any)}>
          <option value="">Todas as prioridades</option>
          <option value="LOW">Baixa</option>
          <option value="MEDIUM">Média</option>
          <option value="HIGH">Alta</option>
          <option value="URGENT">Urgente</option>
        </select>
      </div>

      {isLoading ? (
        <div className="space-y-2">{Array.from({length:5}).map((_,i)=><Skeleton key={i} className="h-14"/>)}</div>
      ) : !data || data.content.length === 0 ? (
        <EmptyState title="Nenhum chamado encontrado"
          description="Ajuste os filtros ou crie um novo chamado."
          action={<Link to="/app/tickets/new" className="btn-primary">Novo Chamado</Link>} />
      ) : (
        <>
          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 dark:bg-slate-800/50 text-left text-slate-500 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3">Código</th>
                  <th className="px-4 py-3">Título</th>
                  <th className="px-4 py-3">Categoria</th>
                  <th className="px-4 py-3">Prioridade</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Responsável</th>
                  <th className="px-4 py-3">Data</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {data.content.map(t => (
                  <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="px-4 py-3 font-mono text-xs text-slate-500">{t.code}</td>
                    <td className="px-4 py-3">
                      <Link to={`/app/tickets/${t.id}`} className="font-medium text-slate-900 dark:text-slate-100 hover:text-brand-600">
                        {t.title}
                      </Link>
                    </td>
                    <td className="px-4 py-3">{t.categoryName}</td>
                    <td className="px-4 py-3"><PriorityBadge priority={t.priority}/></td>
                    <td className="px-4 py-3"><StatusBadge status={t.status}/></td>
                    <td className="px-4 py-3">{t.assigneeName || "—"}</td>
                    <td className="px-4 py-3 text-slate-500">{new Date(t.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Página {data.number+1} de {data.totalPages} · {data.totalElements} chamados</span>
            <div className="flex gap-2">
              <button className="btn-secondary" disabled={page===0} onClick={()=>setPage(p=>p-1)}>Anterior</button>
              <button className="btn-secondary" disabled={page+1>=data.totalPages} onClick={()=>setPage(p=>p+1)}>Próxima</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
