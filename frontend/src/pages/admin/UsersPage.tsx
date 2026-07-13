import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { usersService } from "@/services/users";
import toast from "react-hot-toast";
import { Trash2 } from "lucide-react";

export default function UsersPage() {
  const qc = useQueryClient();
  const { data } = useQuery({ queryKey: ["users"], queryFn: () => usersService.list({ size: 50 }) });
  const del = useMutation({
    mutationFn: (id: number) => usersService.remove(id),
    onSuccess: () => { toast.success("Usuário desativado"); qc.invalidateQueries({ queryKey: ["users"] }); },
  });

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Usuários</h1>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-slate-800/50 text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Nome</th><th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Papel</th><th className="px-4 py-3">Departamento</th>
              <th className="px-4 py-3">Ativo</th><th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {data?.content.map(u => (
              <tr key={u.id}>
                <td className="px-4 py-3 font-medium">{u.name}</td>
                <td className="px-4 py-3">{u.email}</td>
                <td className="px-4 py-3"><span className="badge bg-brand-50 text-brand-700">{u.role}</span></td>
                <td className="px-4 py-3">{u.departmentName || "—"}</td>
                <td className="px-4 py-3">{u.active ? "Sim" : "Não"}</td>
                <td className="px-4 py-3 text-right">
                  <button className="btn-ghost text-red-600" onClick={() => {
                    if (confirm(`Desativar ${u.name}?`)) del.mutate(u.id);
                  }}><Trash2 size={16}/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
