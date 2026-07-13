import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { catalogService } from "@/services/catalog";
import { useState } from "react";
import toast from "react-hot-toast";
import { Trash2 } from "lucide-react";

export default function CategoriesPage() {
  const qc = useQueryClient();
  const [name, setName] = useState("");
  const { data } = useQuery({ queryKey: ["categories"], queryFn: catalogService.categories });

  const create = useMutation({
    mutationFn: () => catalogService.createCategory(name),
    onSuccess: () => { setName(""); toast.success("Criada"); qc.invalidateQueries({ queryKey: ["categories"] }); },
  });
  const del = useMutation({
    mutationFn: (id: number) => catalogService.deleteCategory(id),
    onSuccess: () => { toast.success("Removida"); qc.invalidateQueries({ queryKey: ["categories"] }); },
  });

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Categorias</h1>
      <div className="card p-4 flex gap-2">
        <input className="input flex-1" value={name} onChange={e=>setName(e.target.value)} placeholder="Nova categoria"/>
        <button className="btn-primary" disabled={!name.trim() || create.isPending} onClick={()=>create.mutate()}>Adicionar</button>
      </div>
      <div className="card divide-y divide-slate-200 dark:divide-slate-800">
        {data?.map(c => (
          <div key={c.id} className="flex items-center justify-between px-4 py-3">
            <div>
              <div className="font-medium">{c.name}</div>
              {c.description && <div className="text-xs text-slate-500">{c.description}</div>}
            </div>
            <button className="btn-ghost text-red-600" onClick={() => {
              if (confirm(`Remover ${c.name}?`)) del.mutate(c.id);
            }}><Trash2 size={16}/></button>
          </div>
        ))}
      </div>
    </div>
  );
}
