import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { catalogService } from "@/services/catalog";
import toast from "react-hot-toast";

const schema = z.object({
  name: z.string().min(2, "Informe seu nome"),
  email: z.string().email(),
  password: z.string().min(6, "Mínimo 6 caracteres"),
  confirmPassword: z.string(),
  company: z.string().optional(),
  phone: z.string().optional(),
  departmentId: z.coerce.number().optional(),
  jobTitle: z.string().optional(),
}).refine(d => d.password === d.confirmPassword, {
  message: "As senhas não conferem", path: ["confirmPassword"],
});
type FormData = z.infer<typeof schema>;

export default function RegisterPage() {
  const { register: doRegister } = useAuth();
  const navigate = useNavigate();
  const { data: departments } = useQuery({ queryKey: ["deps"], queryFn: catalogService.departments });
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (d: FormData) => {
    try {
      await doRegister({ ...d, departmentId: d.departmentId || null });
      toast.success("Conta criada!");
      navigate("/app/dashboard");
    } catch (e: any) {
      toast.error(e?.response?.data?.message || "Falha no cadastro");
    }
  };

  return (
    <div className="min-h-screen grid place-items-center bg-slate-50 dark:bg-slate-950 p-6">
      <div className="card w-full max-w-2xl p-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Criar conta</h1>
        <p className="mt-1 text-sm text-slate-500">Comece a abrir chamados em segundos</p>

        <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
          <div className="sm:col-span-2">
            <label className="label">Nome completo</label>
            <input className="input" {...register("name")}/>
            {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="label">Email</label>
            <input type="email" className="input" {...register("email")}/>
            {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label className="label">Empresa</label>
            <input className="input" {...register("company")}/>
          </div>
          <div>
            <label className="label">Telefone</label>
            <input className="input" {...register("phone")}/>
          </div>
          <div>
            <label className="label">Cargo</label>
            <input className="input" {...register("jobTitle")}/>
          </div>
          <div className="sm:col-span-2">
            <label className="label">Departamento</label>
            <select className="input" {...register("departmentId")}>
              <option value="">Selecione…</option>
              {departments?.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Senha</label>
            <input type="password" className="input" {...register("password")}/>
            {errors.password && <p className="text-xs text-red-600 mt-1">{errors.password.message}</p>}
          </div>
          <div>
            <label className="label">Confirmar senha</label>
            <input type="password" className="input" {...register("confirmPassword")}/>
            {errors.confirmPassword && <p className="text-xs text-red-600 mt-1">{errors.confirmPassword.message}</p>}
          </div>
          <div className="sm:col-span-2">
            <button className="btn-primary w-full" disabled={isSubmitting}>
              {isSubmitting ? "Criando…" : "Criar conta"}
            </button>
          </div>
        </form>

        <p className="mt-6 text-sm text-center text-slate-600 dark:text-slate-400">
          Já tem conta? <Link to="/login" className="text-brand-600 hover:underline">Entrar</Link>
        </p>
      </div>
    </div>
  );
}
