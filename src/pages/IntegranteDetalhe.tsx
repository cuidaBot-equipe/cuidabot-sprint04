import { Link, useParams } from "react-router-dom";
import Card from "@/components/Card";
import { TEAM } from "@/data/team";

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-sky-900 ring-1 ring-slate-200">
      {children}
    </span>
  );
}

export default function IntegranteDetalhe() {
  const { id } = useParams();
  const member = TEAM.find((m) => String(m.id) === String(id));

  if (!member) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10 space-y-6">
        <Card title="Integrante não encontrado" subtitle="Verifique o link e tente novamente.">
          <Link
            to="/integrantes"
            className="mt-3 inline-flex items-center rounded-lg border px-4 py-2 text-sm hover:bg-zinc-50"
          >
            ← Voltar para Integrantes
          </Link>
        </Card>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 space-y-10">
      <section className="rounded-3xl bg-gradient-to-b from-sky-50 to-white p-6 md:p-8 ring-1 ring-slate-200 shadow-sm">
        <div className="mb-3 flex items-center gap-2 text-sm">
          <Link to="/integrantes" className="text-sky-900 hover:underline">
            ← Voltar
          </Link>
          <span className="text-zinc-400">/</span>
          <span className="text-zinc-600">Perfil</span>
        </div>

        <div className="mb-3 flex flex-wrap items-center gap-2">
          <Badge>👤 Integrante</Badge>
          <Badge>🎯 CuidaBot</Badge>
        </div>

        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center">
          {member.foto ? (
            <img
              src={member.foto}
              alt={member.nome}
              className="h-28 w-28 rounded-2xl border object-cover"
              loading="lazy"
            />
          ) : (
            <div className="h-28 w-28 rounded-2xl border grid place-content-center text-sm text-gray-500">
              sem foto
            </div>
          )}

          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              {member.nome}
            </h1>
            <p className="text-sm font-medium text-sky-900/90">RM: {member.rm}</p>
            {member.bio && (
              <p className="max-w-3xl text-slate-700">{member.bio}</p>
            )}

            <div className="pt-2 flex flex-wrap gap-2">
              {member.gh && (
                <a
                  href={member.gh}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-lg border px-3 py-1.5 text-sm hover:bg-zinc-50"
                >
                  GitHub
                </a>
              )}
              {member.li && (
                <a
                  href={member.li}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-lg border px-3 py-1.5 text-sm hover:bg-zinc-50"
                >
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <Card title="Sobre" subtitle="Responsabilidades no projeto">
          <p className="text-sm text-slate-700">
            Este integrante participa ativamente da solução CuidaBot, colaborando com
            planejamento, implementação e melhorias contínuas seguindo boas práticas
            de usabilidade e acessibilidade.
          </p>
        </Card>

        <Card title="Contato" subtitle="Canais profissionais">
          <ul className="text-sm space-y-2">
            {member.gh && (
              <li>
                <a className="text-sky-900 hover:underline" href={member.gh} target="_blank" rel="noreferrer">
                  GitHub — {member.nome}
                </a>
              </li>
            )}
            {member.li && (
              <li>
                <a className="text-sky-900 hover:underline" href={member.li} target="_blank" rel="noreferrer">
                  LinkedIn — {member.nome}
                </a>
              </li>
            )}
            {!member.gh && !member.li && <li className="text-zinc-500">Sem links cadastrados.</li>}
          </ul>
        </Card>
      </section>
    </main>
  );
}
