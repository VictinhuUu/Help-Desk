import { Bell, LogOut, Moon, Sun } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";

export default function Topbar() {
  const { user, logout } = useAuth();
  const { theme, toggle } = useTheme();

  return (
    <header className="flex h-14 items-center justify-end gap-3 border-b border-slate-200 bg-white px-6 dark:border-slate-800 dark:bg-slate-900">
      <button onClick={toggle} className="btn-ghost p-2" aria-label="Alternar tema">
        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
      </button>
      <button className="btn-ghost p-2" aria-label="Notificações"><Bell size={18} /></button>
      <div className="flex items-center gap-3 pl-3 border-l border-slate-200 dark:border-slate-800">
        <div className="text-right hidden sm:block">
          <div className="text-sm font-medium text-slate-900 dark:text-slate-100">{user?.name}</div>
          <div className="text-xs text-slate-500">{user?.role}</div>
        </div>
        <div className="h-9 w-9 rounded-full bg-brand-600 text-white grid place-items-center font-semibold">
          {user?.name.charAt(0)}
        </div>
        <button onClick={logout} className="btn-ghost p-2" aria-label="Sair"><LogOut size={18} /></button>
      </div>
    </header>
  );
}
