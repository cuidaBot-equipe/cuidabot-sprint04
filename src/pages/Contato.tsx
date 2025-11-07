import { Link } from "react-router-dom";
import SectionHeader from "@/components/SectionHeader";
import Badge from "@/components/Badge";
import Card from "@/components/Card";

export default function Contato() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 space-y-8">
      <SectionHeader
        title="Fale com a equipe CuidaBot"
        subtitle="Dúvidas, sugestões ou mais informações? Envie sua mensagem, retornamos rapidinho."
        badges={
          <>
            <Badge>📩 Suporte ao usuário</Badge>
            <Badge>⚡ Resposta rápida</Badge>
          </>
        }
      />

      <Card>
        <form className="grid gap-4 max-w-xl">
          <label className="grid gap-1">
            <span className="text-sm font-medium text-slate-700">Nome completo</span>
            <input className="rounded-xl border px-3 py-2" placeholder="Digite seu nome..." />
          </label>

          <label className="grid gap-1">
            <span className="text-sm font-medium text-slate-700">E-mail</span>
            <input className="rounded-xl border px-3 py-2" placeholder="email@exemplo.com" />
          </label>

          <label className="grid gap-1">
            <span className="text-sm font-medium text-slate-700">Mensagem</span>
            <textarea className="rounded-xl border px-3 py-2 h-28" placeholder="Escreva sua mensagem..." />
          </label>

          <div className="flex gap-3">
            <button
              className="rounded-2xl bg-sky-900 px-5 py-2 text-white font-semibold hover:bg-sky-800"
              type="button"
            >
              Enviar mensagem
            </button>
            <Link
              to="/faq"
              className="rounded-2xl bg-white px-5 py-2 font-semibold text-sky-900 ring-1 ring-slate-200 hover:bg-slate-50"
            >
              Ver FAQ
            </Link>
          </div>
        </form>
      </Card>
    </main>
  );
}
