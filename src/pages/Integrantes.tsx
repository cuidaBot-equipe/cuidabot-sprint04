// src/pages/Integrantes.tsx
import { TEAM } from "@/data/team";
import Card from "@/components/Card";
import { Link } from "react-router-dom";

// Pílula simples (badge) – sem dependências
function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-sky-900 ring-1 ring-slate-200">
      {children}
    </span>
  );
}

export default function Integrantes() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 space-y-10">
      {/* Cabeçalho no estilo Sprint 3 */}
      <section className="rounded-3xl bg-gradient-to-b from-sky-50 to-white p-8 md:p-10 ring-1 ring-slate-200 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <Badge>👩‍💻 Time</Badge>
          <Badge>🎯 Foco em usabilidade</Badge>
          <Badge>✨ Entrega contínua</Badge>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Equipe CuidaBot
        </h1>

        <p className="mt-3 max-w-3xl text-slate-700">
          Time responsável pelo CuidaBot, com foco em acessibilidade, usabilidade e entrega
          contínua. Construímos interfaces claras e inclusivas, guiadas por dados e boas práticas
          de design.
        </p>
      </section>

      {/* Cards dos integrantes */}
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {TEAM.map((m) => (
          <Card
            key={m.id}
            className="h-full"
          >
            <div className="flex flex-col">
              {/* Foto */}
              <div className="mb-4">
                {m.foto ? (
                  <img
                    src={m.foto}
                    alt={m.nome}
                    className="h-44 w-full rounded-xl object-cover border"
                    loading="lazy"
                  />
                ) : (
                  <div className="h-44 w-full rounded-xl border grid place-content-center text-sm text-gray-500">
                    sem foto
                  </div>
                )}
              </div>

              {/* Conteúdo */}
              <div className="flex-1 space-y-2">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 leading-tight">
                    {m.nome}
                  </h3>
                  <p className="text-xs font-medium text-sky-900/90">RM: {m.rm}</p>
                </div>

                {m.bio && (
                  <p className="text-sm text-slate-700 line-clamp-3">
                    {m.bio}
                  </p>
                )}
              </div>

              {/* Ações */}
              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="flex gap-3 text-sm">
                  {m.gh && (
                    <a
                      className="rounded-lg border px-3 py-1 hover:bg-zinc-50"
                      href={m.gh}
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub
                    </a>
                  )}
                  {m.li && (
                    <a
                      className="rounded-lg border px-3 py-1 hover:bg-zinc-50"
                      href={m.li}
                      target="_blank"
                      rel="noreferrer"
                    >
                      LinkedIn
                    </a>
                  )}
                </div>

                <Link
                  to={`/integrantes/${m.id}`}
                  className="rounded-lg bg-sky-900 px-3 py-1 text-sm font-semibold text-white shadow hover:bg-sky-800"
                  aria-label={`Ver perfil de ${m.nome}`}
                >
                  Ver perfil
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </section>
    </main>
  );
}
