import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const schema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Mínimo 6 caracteres"),
  remember: z.boolean().optional(),
});
type FormData = z.infer<typeof schema>;

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    try {
      await login(data.email, data.password);
      toast.success("Bem-vindo!");
      navigate("/app/dashboard");
    } catch (e: any) {
      toast.error(e?.response?.data?.message || "Falha no login");
    }
  };

  return (
    <div className="min-h-screen grid place-items-center bg-slate-50 dark:bg-slate-950 p-6">
      <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} className="card w-full max-w-md p-8">
        <div className="flex items-center gap-2 mb-6">
          <div className="h-9 w-9 rounded-lg bg-brand-600 grid place-items-center text-white font-bold">T</div>
          <span className="text-lg font-bold text-slate-900 dark:text-slate-100">TicketFlow</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Entrar</h1>
        <p className="mt-1 text-sm text-slate-500">Acesse sua conta corporativa</p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="label">Email</label>
            <input type="email" className="input" {...register("email")} placeholder="voce@empresa.com"/>
            {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label className="label">Senha</label>
            <input type="password" className="input" {...register("password")} />
            {errors.password && <p className="text-xs text-red-600 mt-1">{errors.password.message}</p>}
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <input type="checkbox" {...register("remember")}/> Lembrar de mim
            </label>
            <a className="text-brand-600 hover:underline" href="#">Esqueci minha senha</a>
          </div>
          <button className="btn-primary w-full" disabled={isSubmitting}>
            {isSubmitting ? "Entrando…" : "Entrar"}
          </button>
        </form>

        <p className="mt-6 text-sm text-center text-slate-600 dark:text-slate-400">
          Não tem conta? <Link to="/register" className="text-brand-600 hover:underline">Criar agora</Link>
        </p>
      </motion.div>
    </div>
  );
}
