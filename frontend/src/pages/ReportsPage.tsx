import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboard";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

export default function ReportsPage() {
  const { data, isLoading } = useQuery({ queryKey: ["dashboard"], queryFn: dashboardService.get });
  if (isLoading || !data) return <div>Carregando…</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Relatórios</h1>

      <div className="card p-6">
        <h3 className="font-semibold mb-4">Evolução mensal</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data.byMonth}>
            <XAxis dataKey="label"/><YAxis/><Tooltip/>
            <Line type="monotone" dataKey="value" stroke="#3a5cff" strokeWidth={2}/>
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="card p-6">
        <h3 className="font-semibold mb-4">Categorias mais utilizadas</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data.byCategory}>
            <XAxis dataKey="label"/><YAxis/><Tooltip/>
            <Bar dataKey="value" fill="#22c55e" radius={[6,6,0,0]}/>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
