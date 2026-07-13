import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ticketsService } from "@/services/tickets";
import { connectRealtime } from "@/services/realtime";
import type { Message, TicketStatus } from "@/types";
import { useAuth } from "@/contexts/AuthContext";
import StatusBadge from "@/components/ui/StatusBadge";
import PriorityBadge from "@/components/ui/PriorityBadge";
import { Paperclip, Send } from "lucide-react";
import toast from "react-hot-toast";

export default function TicketDetailPage() {
  const { id } = useParams();
  const ticketId = Number(id);
  const { user } = useAuth();
  const qc = useQueryClient();
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);

  const { data: ticket } = useQuery({
    queryKey: ["ticket", ticketId],
    queryFn: () => ticketsService.get(ticketId),
  });

  const { data: initialMessages } = useQuery({
    queryKey: ["messages", ticketId],
    queryFn: () => ticketsService.messages(ticketId),
  });

  useEffect(() => { if (initialMessages) setMessages(initialMessages); }, [initialMessages]);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  useEffect(() => {
    const token = localStorage.getItem("tf_access");
    if (!token) return;
    const client = connectRealtime(token);
    client.onConnect = () => {
      client.subscribe(`/topic/tickets/${ticketId}/messages`, (frame) => {
        const m: Message = JSON.parse(frame.body);
        setMessages(prev => prev.some(x => x.id === m.id) ? prev : [...prev, m]);
      });
      client.subscribe(`/topic/tickets/${ticketId}`, () => {
        qc.invalidateQueries({ queryKey: ["ticket", ticketId] });
      });
    };
    client.activate();
    return () => { client.deactivate(); };
  }, [ticketId, qc]);

  const sendMutation = useMutation({
    mutationFn: (content: string) => ticketsService.sendMessage(ticketId, content),
    onSuccess: (m) => {
      setMessage("");
      setMessages(prev => prev.some(x => x.id === m.id) ? prev : [...prev, m]);
    },
    onError: () => toast.error("Erro ao enviar mensagem"),
  });

  const statusMutation = useMutation({
    mutationFn: (s: TicketStatus) => ticketsService.updateStatus(ticketId, s),
    onSuccess: () => { toast.success("Status atualizado"); qc.invalidateQueries({ queryKey: ["ticket", ticketId] }); },
  });

  async function onUpload(file: File) {
    try {
      await ticketsService.uploadAttachment(ticketId, file);
      toast.success("Arquivo enviado");
    } catch { toast.error("Falha no upload"); }
  }

  if (!ticket) return <div>Carregando…</div>;
  const canManage = user?.role === "TECH" || user?.role === "ADMIN";

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="space-y-4">
        <div className="card p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs font-mono text-slate-500">{ticket.code}</div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">{ticket.title}</h1>
              <div className="flex flex-wrap gap-2 mt-2">
                <StatusBadge status={ticket.status}/>
                <PriorityBadge priority={ticket.priority}/>
                <span className="badge bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">{ticket.categoryName}</span>
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap">{ticket.description}</p>
        </div>

        <div className="card flex flex-col h-[500px]">
          <div className="border-b border-slate-200 dark:border-slate-800 px-4 py-3 font-semibold">Conversa</div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map(m => {
              const mine = m.authorId === user?.id;
              return (
                <div key={m.id} className={`flex gap-2 ${mine ? "flex-row-reverse" : ""}`}>
                  <div className="h-8 w-8 rounded-full bg-brand-600 grid place-items-center text-white text-xs font-semibold shrink-0">
                    {m.authorName.charAt(0)}
                  </div>
                  <div className={`rounded-2xl p-3 max-w-md text-sm ${
                    mine ? "bg-brand-600 text-white rounded-tr-none" :
                           "bg-slate-100 dark:bg-slate-800 rounded-tl-none"
                  }`}>
                    <div className="text-xs opacity-70 mb-1">{m.authorName} · {new Date(m.createdAt).toLocaleTimeString()}</div>
                    {m.content}
                  </div>
                </div>
              );
            })}
            <div ref={bottomRef}/>
          </div>
          <div className="border-t border-slate-200 dark:border-slate-800 p-3 flex items-center gap-2">
            <label className="btn-ghost cursor-pointer p-2">
              <Paperclip size={18}/>
              <input type="file" className="hidden" onChange={e => e.target.files && onUpload(e.target.files[0])}/>
            </label>
            <input value={message} onChange={e=>setMessage(e.target.value)}
              onKeyDown={e => e.key === "Enter" && message.trim() && sendMutation.mutate(message)}
              className="input flex-1" placeholder="Digite sua mensagem…"/>
            <button className="btn-primary" disabled={!message.trim() || sendMutation.isPending}
              onClick={()=>sendMutation.mutate(message)}>
              <Send size={16}/>
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="card p-5 text-sm">
          <h3 className="font-semibold mb-3 text-slate-900 dark:text-slate-100">Detalhes</h3>
          <dl className="space-y-2">
            <div className="flex justify-between"><dt className="text-slate-500">Autor</dt><dd>{ticket.authorName}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Responsável</dt><dd>{ticket.assigneeName || "—"}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Criado em</dt><dd>{new Date(ticket.createdAt).toLocaleString()}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Atualizado</dt><dd>{new Date(ticket.updatedAt).toLocaleString()}</dd></div>
          </dl>
        </div>

        {canManage && (
          <div className="card p-5">
            <h3 className="font-semibold mb-3 text-slate-900 dark:text-slate-100">Ações</h3>
            <label className="label">Alterar status</label>
            <select className="input"
              value={ticket.status}
              onChange={e => statusMutation.mutate(e.target.value as TicketStatus)}>
              <option value="OPEN">Aberto</option>
              <option value="IN_PROGRESS">Em Atendimento</option>
              <option value="WAITING_USER">Aguardando Usuário</option>
              <option value="RESOLVED">Resolvido</option>
              <option value="CLOSED">Fechado</option>
            </select>
          </div>
        )}
      </div>
    </div>
  );
}
