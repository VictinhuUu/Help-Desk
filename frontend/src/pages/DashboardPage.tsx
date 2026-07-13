import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboard";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { Ticket, Clock, CheckCircle2, AlertTriangle, TrendingUp, Calendar } from "lucide-react";
import { Skeleton } from "@/components/ui/Skeleton";

const COLORS = ["#3a5cff","#22c55e","#f59e0b","#ef4444","#8b5cf6","#0ea5e9","#f97316"];

export default function DashboardPage() {
  const { data, isLoading } = useQuery({ queryKey: ["dashboard"], queryFn: dashboardService.get });

  if (isLoading) return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({length: 6}).map((_,i)=><Skeleton key={i} className="h-24"/>)}
    </div>
  );

  const s = data.summary;
  const cards = [
    { icon: <Ticket/>,        label: "Abertos",         value: s.open,          color: "text-blue-600" },
    { icon: <Clock/>,         label: "Em Atendimento",  value: s.inProgress,    color: "text-amber-600" },
    { icon: <CheckCircle2/>,  label: "Resolvidos",      value: s.resolved,      color: "text-emerald-600" },
    { icon: <AlertTriangle/>, label: "Urgentes",        value: s.urgent,        color: "text-red-600" },
    { icon: <TrendingUp/>,    label: "Tempo Médio (h)", value: s.avgResolutionHours.toFixed(1), color: "text-purple-600" },
    { icon: <Calendar/>,      label: "Chamados Hoje",   value: s.todayCount,    color: "text-indigo-600" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Dashboard</h1>
        <p className="text-sm text-slate-500">Visão geral do seu Help Desk</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {cards.map((c,i)=>(
          <div key={i} className="card p-4">
            <div className={`${c.color} mb-2`}>{c.icon}</div>
            <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">{c.value}</div>
            <div className="text-xs text-slate-500">{c.label}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h3 className="font-semibold mb-4 text-slate-900 dark:text-slate-100">Chamados por Categoria</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={data.byCategory} dataKey="value" nameKey="label" outerRadius={90} label>
                {data.byCategory.map((_: any, i: number) => <Cell key={i} fill={COLORS[i % COLORS.length]}/>)}
              </Pie>
              <Tooltip/><Legend/>
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-6">
          <h3 className="font-semibold mb-4 text-slate-900 dark:text-slate-100">Chamados por Prioridade</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={data.byPriority}>
              <XAxis dataKey="label" stroke="currentColor" opacity={0.6}/>
              <YAxis stroke="currentColor" opacity={0.6}/>
              <Tooltip/>
              <Bar dataKey="value" fill="#3a5cff" radius={[6,6,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-6">
          <h3 className="font-semibold mb-4 text-slate-900 dark:text-slate-100">Chamados por Mês</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={data.byMonth}>
              <XAxis dataKey="label" stroke="currentColor" opacity={0.6}/>
              <YAxis stroke="currentColor" opacity={0.6}/>
              <Tooltip/>
              <Bar dataKey="value" fill="#22c55e" radius={[6,6,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-6">
          <h3 className="font-semibold mb-4 text-slate-900 dark:text-slate-100">Ranking dos Técnicos</h3>
          {data.topTechnicians.length === 0 ? (
            <p className="text-sm text-slate-500">Nenhum atendimento ainda.</p>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={data.topTechnicians} layout="vertical">
                <XAxis type="number" stroke="currentColor" opacity={0.6}/>
                <YAxis type="category" dataKey="label" width={120} stroke="currentColor" opacity={0.6}/>
                <Tooltip/>
                <Bar dataKey="value" fill="#8b5cf6" radius={[0,6,6,0]}/>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
