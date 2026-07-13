import { useAuth } from "@/contexts/AuthContext";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { usersService } from "@/services/users";
import toast from "react-hot-toast";

const schema = z.object({
  currentPassword: z.string().min(6),
  newPassword: z.string().min(6),
});
type F = z.infer<typeof schema>;

export default function ProfilePage() {
  const { user } = useAuth();
  const { register, handleSubmit, reset, formState: { isSubmitting } } =
    useForm<F>({ resolver: zodResolver(schema) });

  const onSubmit = async (d: F) => {
    try {
      await usersService.changePassword(d.currentPassword, d.newPassword);
      toast.success("Senha atualizada");
      reset();
    } catch (e: any) {
      toast.error(e?.response?.data?.message || "Erro ao trocar senha");
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Perfil</h1>

      <div className="card p-6 flex items-center gap-4">
        <div className="h-16 w-16 rounded-full bg-brand-600 grid place-items-center text-white text-2xl font-bold">
          {user?.name.charAt(0)}
        </div>
        <div>
          <div className="text-lg font-semibold">{user?.name}</div>
          <div className="text-sm text-slate-500">{user?.email}</div>
          <div className="text-xs text-slate-500 mt-1">{user?.role} · {user?.departmentName || "Sem departamento"}</div>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="font-semibold mb-4 text-slate-900 dark:text-slate-100">Alterar senha</h3>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Senha atual</label>
            <input type="password" className="input" {...register("currentPassword")}/>
          </div>
          <div>
            <label className="label">Nova senha</label>
            <input type="password" className="input" {...register("newPassword")}/>
          </div>
          <div className="sm:col-span-2 flex justify-end">
            <button className="btn-primary" disabled={isSubmitting}>Salvar</button>
          </div>
        </form>
      </div>
    </div>
  );
}
