import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { catalogService } from "@/services/catalog";
import { ticketsService } from "@/services/tickets";
import toast from "react-hot-toast";

const schema = z.object({
  title: z.string().min(3, "Mínimo 3 caracteres").max(180),
  description: z.string().min(10, "Descreva com mais detalhes"),
  categoryId: z.coerce.number(),
  priority: z.enum(["LOW","MEDIUM","HIGH","URGENT"]),
});
type FormData = z.infer<typeof schema>;

export default function NewTicketPage() {
  const navigate = useNavigate();
  const { data: categories } = useQuery({ queryKey: ["categories"], queryFn: catalogService.categories });
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<FormData>({ resolver: zodResolver(schema), defaultValues: { priority: "MEDIUM" } });

  const onSubmit = async (d: FormData) => {
    try {
      const t = await ticketsService.create(d);
      toast.success("Chamado criado!");
      navigate(`/app/tickets/${t.id}`);
    } catch (e: any) {
      toast.error(e?.response?.data?.message || "Erro ao criar");
    }
  };

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Novo Chamado</h1>
      <p className="text-sm text-slate-500">Descreva seu problema com o máximo de detalhes possível</p>

      <form className="card p-6 mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label className="label">Título</label>
          <input className="input" placeholder="Ex.: Impressora não imprime" {...register("title")}/>
          {errors.title && <p className="text-xs text-red-600 mt-1">{errors.title.message}</p>}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Categoria</label>
            <select className="input" {...register("categoryId")}>
              <option value="">Selecione…</option>
              {categories?.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            {errors.categoryId && <p className="text-xs text-red-600 mt-1">Selecione uma categoria</p>}
          </div>
          <div>
            <label className="label">Prioridade</label>
            <select className="input" {...register("priority")}>
              <option value="LOW">Baixa</option>
              <option value="MEDIUM">Média</option>
              <option value="HIGH">Alta</option>
              <option value="URGENT">Urgente</option>
            </select>
          </div>
        </div>
        <div>
          <label className="label">Descrição</label>
          <textarea rows={6} className="input" placeholder="Explique o problema…" {...register("description")}/>
          {errors.description && <p className="text-xs text-red-600 mt-1">{errors.description.message}</p>}
        </div>
        <div className="flex justify-end gap-2">
          <button type="button" className="btn-secondary" onClick={()=>navigate(-1)}>Cancelar</button>
          <button className="btn-primary" disabled={isSubmitting}>{isSubmitting ? "Enviando…" : "Abrir chamado"}</button>
        </div>
      </form>
    </div>
  );
}
