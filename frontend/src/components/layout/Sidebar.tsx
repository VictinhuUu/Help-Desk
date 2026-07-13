import { NavLink } from "react-router-dom";
import { LayoutDashboard, Ticket, PlusCircle, Users, Tag, Building2, FileBarChart, User } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
    isActive
      ? "bg-brand-600 text-white"
      : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
  }`;

export default function Sidebar() {
  const { user } = useAuth();
  const isAdmin = user?.role === "ADMIN";

  return (
    <aside className="w-64 shrink-0 border-r border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-6 flex items-center gap-2 px-2">
        <div className="h-9 w-9 rounded-lg bg-brand-600 grid place-items-center text-white font-bold">T</div>
        <div>
          <div className="font-semibold text-slate-900 dark:text-slate-100">TicketFlow</div>
          <div className="text-xs text-slate-500">Help Desk Pro</div>
        </div>
      </div>

      <nav className="space-y-1">
        <NavLink to="/app/dashboard" className={linkClass}><LayoutDashboard size={18} /> Dashboard</NavLink>
        <NavLink to="/app/tickets" className={linkClass}><Ticket size={18} /> Chamados</NavLink>
        <NavLink to="/app/tickets/new" className={linkClass}><PlusCircle size={18} /> Novo Chamado</NavLink>
        <NavLink to="/app/reports" className={linkClass}><FileBarChart size={18} /> Relatórios</NavLink>
        <NavLink to="/app/profile" className={linkClass}><User size={18} /> Perfil</NavLink>

        {isAdmin && (
          <>
            <div className="mt-6 mb-2 px-3 text-xs font-semibold uppercase text-slate-400">Administração</div>
            <NavLink to="/app/admin/users" className={linkClass}><Users size={18} /> Usuários</NavLink>
            <NavLink to="/app/admin/categories" className={linkClass}><Tag size={18} /> Categorias</NavLink>
            <NavLink to="/app/admin/departments" className={linkClass}><Building2 size={18} /> Departamentos</NavLink>
          </>
        )}
      </nav>
    </aside>
  );
}
