import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 space-y-12">
      {/* HERO */}
      <section className="rounded-3xl bg-gradient-to-b from-sky-50 to-white p-8 md:p-12 ring-1 ring-slate-200 shadow-sm">
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-sm font-semibold text-sky-900 ring-1 ring-slate-200">
            🩺 Foco no paciente
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-sm font-semibold text-sky-900 ring-1 ring-slate-200">
            ♿ Inclusão digital
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
          CuidaBot — Assistente digital do Hospital das Clínicas
        </h1>

        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-700">
          Orientação clara para consultas, exames e dúvidas. Uma experiência simples,
          acessível e segura para quem precisa de autonomia no uso de serviços de saúde.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/sobre"
            className="inline-flex items-center justify-center rounded-2xl bg-sky-900 px-6 py-3 font-semibold text-white shadow hover:bg-sky-800"
          >
            Conhecer a solução →
          </Link>
          <Link
            to="/contato"
            className="inline-flex items-center justify-center rounded-2xl bg-white px-6 py-3 font-semibold text-sky-900 ring-1 ring-slate-200 hover:bg-slate-50"
          >
            Falar com a equipe
          </Link>
        </div>
      </section>

      {/* 3 “pílulas” de destaque */}
      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-sky-900">100%</h3>
          <p className="mt-2 text-slate-700">Sem dependência de frameworks externos</p>
        </div>
        <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-sky-900">A11y</h3>
          <p className="mt-2 text-slate-700">Alto contraste, fonte legível e leitura por voz</p>
        </div>
        <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-sky-900">SPA</h3>
          <p className="mt-2 text-slate-700">Navegação fluida (React + Vite + TypeScript)</p>
        </div>
      </section>

      {/* O QUE ENTREGA */}
      <section>
        <header className="mb-4">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
            O que o CuidaBot entrega
          </h2>
          <p className="mt-2 max-w-3xl text-slate-700">
            Experiência clara, inclusiva e confiável — do agendamento às dúvidas do dia a dia.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          <article className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-sky-900">Navegação guiada</h3>
            <p className="mt-2 text-slate-700">
              Fluxos passo a passo, linguagem clara e ícones objetivos para reduzir atrito.
            </p>
          </article>
          <article className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-sky-900">Agendamentos descomplicados</h3>
            <p className="mt-2 text-slate-700">
              Orientação prática para consultas e exames, com checkagens e lembretes pós-alta.
            </p>
          </article>
          <article className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-sky-900">Confiança e foco</h3>
            <p className="mt-2 text-slate-700">
              Conteúdo direto, sem distrações — pensado para a jornada do paciente.
            </p>
          </article>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section>
        <header className="mb-4">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Como funciona</h2>
          <p className="mt-2 max-w-3xl text-slate-700">
            Passos curtos, feedbacks claros e suporte a leitura por voz — menos erros, mais autonomia.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-4">
          {[
            { t: "Passo 1", h: "Entenda o caminho", d: "O que fazer para marcar, consultar e acompanhar." },
            { t: "Passo 2", h: "Siga as etapas", d: "Passos curtos, confirmações e lembretes." },
            { t: "Passo 3", h: "Tire dúvidas", d: "FAQ objetivo e acessível, sempre à mão." },
            { t: "Passo 4", h: "Receba lembretes", d: "Boas práticas e orientações pós-atendimento." },
          ].map((c) => (
            <div key={c.h} className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 shadow-sm">
              <p className="text-xs font-semibold text-sky-900">{c.t}</p>
              <h3 className="mt-1 font-bold text-slate-900">{c.h}</h3>
              <p className="mt-2 text-slate-700">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PARA QUEM É */}
      <section>
        <header className="mb-4">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Para quem é</h2>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 shadow-sm">
            <h3 className="font-bold text-sky-900">Pacientes</h3>
            <p className="mt-2 text-slate-700">Precisam de orientação simples e inclusiva.</p>
          </div>
          <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 shadow-sm">
            <h3 className="font-bold text-sky-900">Acompanhantes</h3>
            <p className="mt-2 text-slate-700">Ajudam em agendamentos e lembretes.</p>
          </div>
          <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 shadow-sm">
            <h3 className="font-bold text-sky-900">Equipe clínica</h3>
            <p className="mt-2 text-slate-700">Busca reduzir ruídos na comunicação diária.</p>
          </div>
        </div>

        <figure className="mt-6 rounded-2xl bg-white p-6 ring-1 ring-slate-200 shadow-sm">
          <blockquote className="text-slate-800">
            “O CuidaBot reduz as incertezas do paciente e organiza a jornada de forma clara,
            especialmente para quem tem pouca familiaridade com tecnologia.”
          </blockquote>
          <figcaption className="mt-2 text-sm text-slate-500">
            — Equipe de Desenvolvimento • Projeto acadêmico com rigor de produto
          </figcaption>
        </figure>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900">Dúvidas frequentes</h3>
            <p className="mt-2 text-slate-700">
              Como agendar? Onde acompanho? Preciso de preparo? Acesse respostas rápidas e objetivas.
            </p>
            <Link
              to="/faq"
              className="mt-4 inline-flex items-center justify-center rounded-2xl bg-white px-4 py-2 font-semibold text-sky-900 ring-1 ring-slate-200 hover:bg-slate-50"
            >
              Abrir FAQ
            </Link>
          </div>

          <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900">Conheça os integrantes</h3>
            <p className="mt-2 text-slate-700">
              Veja quem criou o projeto, funções e contatos profissionais.
            </p>
            <Link
              to="/integrantes"
              className="mt-4 inline-flex items-center justify-center rounded-2xl bg-sky-900 px-4 py-2 font-semibold text-white shadow hover:bg-sky-800"
            >
              Ver time
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
