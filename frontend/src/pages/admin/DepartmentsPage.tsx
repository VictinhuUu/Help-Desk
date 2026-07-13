import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { catalogService } from "@/services/catalog";
import { useState } from "react";
import toast from "react-hot-toast";
import { Trash2 } from "lucide-react";

export default function DepartmentsPage() {
  const qc = useQueryClient();
  const [name, setName] = useState("");
  const { data } = useQuery({ queryKey: ["deps"], queryFn: catalogService.departments });

  const create = useMutation({
    mutationFn: () => catalogService.createDepartment(name),
    onSuccess: () => { setName(""); toast.success("Criado"); qc.invalidateQueries({ queryKey: ["deps"] }); },
  });
  const del = useMutation({
    mutationFn: (id: number) => catalogService.deleteDepartment(id),
    onSuccess: () => { toast.success("Removido"); qc.invalidateQueries({ queryKey: ["deps"] }); },
  });

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Departamentos</h1>
      <div className="card p-4 flex gap-2">
        <input className="input flex-1" value={name} onChange={e=>setName(e.target.value)} placeholder="Novo departamento"/>
        <button className="btn-primary" disabled={!name.trim() || create.isPending} onClick={()=>create.mutate()}>Adicionar</button>
      </div>
      <div className="card divide-y divide-slate-200 dark:divide-slate-800">
        {data?.map(d => (
          <div key={d.id} className="flex items-center justify-between px-4 py-3">
            <div className="font-medium">{d.name}</div>
            <button className="btn-ghost text-red-600" onClick={() => {
              if (confirm(`Remover ${d.name}?`)) del.mutate(d.id);
            }}><Trash2 size={16}/></button>
          </div>
        ))}
      </div>
    </div>
  );
}
