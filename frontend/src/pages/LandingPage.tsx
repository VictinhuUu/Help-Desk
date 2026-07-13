import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Ticket, MessageSquare, ShieldCheck, BarChart3, Zap, Users2 } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-brand-600 grid place-items-center text-white font-bold">T</div>
          <span className="text-lg font-bold">TicketFlow</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="btn-ghost">Entrar</Link>
          <Link to="/register" className="btn-primary">Criar conta</Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pt-12 pb-20 grid gap-12 lg:grid-cols-2 items-center">
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.5}}>
          <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300">Help Desk Corporativo</span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight">
            Chamados técnicos <span className="text-brand-600">sem caos</span> no WhatsApp.
          </h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            TicketFlow centraliza suporte, mensagens e histórico em um único painel moderno.
            Feito para empresas que valorizam agilidade, rastreabilidade e experiência do colaborador.
          </p>
          <div className="mt-8 flex gap-3">
            <Link to="/register" className="btn-primary">Começar grátis</Link>
            <a href="#features" className="btn-secondary">Ver funcionalidades</a>
          </div>
        </motion.div>

        <motion.div initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} transition={{duration:0.5,delay:0.15}}
          className="card p-6">
          <div className="flex items-center gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
            <div className="h-8 w-8 rounded-full bg-brand-600 grid place-items-center text-white text-sm font-bold">A</div>
            <div>
              <div className="text-sm font-medium">TF-4A1B</div>
              <div className="text-xs text-slate-500">Impressora offline no setor comercial</div>
            </div>
            <span className="badge ml-auto bg-amber-100 text-amber-700">Em atendimento</span>
          </div>
          <div className="space-y-3 py-4">
            <div className="flex gap-2"><div className="h-7 w-7 rounded-full bg-slate-300"/>
              <div className="rounded-2xl rounded-tl-none bg-slate-100 dark:bg-slate-800 p-3 text-sm max-w-sm">
                A impressora do 3º andar não responde desde ontem.
              </div></div>
            <div className="flex gap-2 flex-row-reverse"><div className="h-7 w-7 rounded-full bg-brand-600"/>
              <div className="rounded-2xl rounded-tr-none bg-brand-600 text-white p-3 text-sm max-w-sm">
                Já estou a caminho — vou reiniciar o servidor de impressão.
              </div></div>
          </div>
        </motion.div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-16 border-t border-slate-200 dark:border-slate-800">
        <h2 className="text-3xl font-bold text-center">Tudo que sua equipe de TI precisa</h2>
        <p className="mt-2 text-center text-slate-600 dark:text-slate-400">Do primeiro chamado ao relatório executivo.</p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {i:<Ticket/>, t:"Fluxo completo de chamados", d:"Aberto, em atendimento, aguardando, resolvido e fechado com cores e SLAs."},
            {i:<MessageSquare/>, t:"Chat em tempo real", d:"WebSocket integrado — mensagens e status atualizam instantaneamente."},
            {i:<ShieldCheck/>, t:"Segurança corporativa", d:"JWT, Spring Security, BCrypt e controle por papéis."},
            {i:<BarChart3/>, t:"Relatórios executivos", d:"Gráficos por categoria, prioridade, técnico e evolução mensal."},
            {i:<Zap/>, t:"Anexos e histórico", d:"Envio de arquivos, histórico automático e rastreabilidade total."},
            {i:<Users2/>, t:"Multi-perfil", d:"Usuário, técnico e administrador com permissões granulares."},
          ].map((f,i)=>(
            <div key={i} className="card p-6">
              <div className="h-10 w-10 rounded-lg bg-brand-50 dark:bg-brand-900/30 text-brand-600 grid place-items-center mb-3">{f.i}</div>
              <div className="font-semibold">{f.t}</div>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 border-t border-slate-200 dark:border-slate-800">
        <h2 className="text-3xl font-bold text-center">Como funciona</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-4">
          {["Colaborador abre o chamado","Técnico assume o atendimento","Time conversa e resolve","Histórico e métricas salvos"].map((s,i)=>(
            <div key={i} className="card p-6">
              <div className="text-3xl font-bold text-brand-600">0{i+1}</div>
              <div className="mt-2 font-medium">{s}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500">
          <div>© {new Date().getFullYear()} TicketFlow — Projeto de portfólio</div>
          <div className="flex gap-4">
            <Link to="/login" className="hover:text-brand-600">Entrar</Link>
            <Link to="/register" className="hover:text-brand-600">Criar conta</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
