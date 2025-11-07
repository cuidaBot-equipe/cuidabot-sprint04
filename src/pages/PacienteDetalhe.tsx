// src/pages/PacienteDetalhe.tsx
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { EntityAPI, type Paciente } from "@/services/entityApi";
import Alert from "@/components/Alert";
import Card from "@/components/Card";

type Load = "idle" | "loading" | "success" | "error";

/* ---------- helpers de UI ---------- */
function Pill({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
        "bg-sky-50 text-sky-900 ring-1 ring-slate-200",
        className,
      ].join(" ")}
    >
      {children}
    </span>
  );
}

const LABELS: Record<string, string> = {
  id: "ID",
  nome: "Nome",
  email: "E-mail",
  telefone: "Telefone",
  cpf: "CPF",
  dataNascimento: "Nascimento",
  sexo: "Sexo",
  baixaVisao: "Baixa visão",
  leitorTela: "Leitor de tela",
};

function formatCPF(v?: string | number) {
  const s = String(v ?? "").replace(/\D/g, "");
  if (s.length !== 11) return String(v ?? "");
  return s.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
}

function formatDateISOToBR(v?: string) {
  if (!v) return "—";
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
  if (!m) return v;
  return `${m[3]}/${m[2]}/${m[1]}`;
}

/* ---------- página ---------- */
export default function PacienteDetalhe() {
  const { id } = useParams<{ id: string }>();
  const nav = useNavigate();

  const [item, setItem] = useState<Paciente | null>(null);
  const [state, setState] = useState<Load>("idle");
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      setState("loading");
      try {
        const data = await EntityAPI.get(id!);
        setItem(data);
        setState("success");
      } catch (e: any) {
        setErr(e?.message ?? "Erro ao carregar.");
        setState("error");
      }
    })();
  }, [id]);

  if (state === "loading") {
    return (
      <section className="space-y-6">
        <div className="rounded-3xl bg-gradient-to-b from-sky-50 to-white p-6 ring-1 ring-slate-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="h-5 w-20 rounded-full bg-zinc-200 animate-pulse" />
          </div>
        </div>
        <div className="h-48 rounded-2xl border border-zinc-200 bg-zinc-50 animate-pulse" />
      </section>
    );
  }

  if (err) return <Alert message={err} />;
  if (!item) return <Alert message="Registro não encontrado." />;

  const sexo = item.sexo ? String(item.sexo) : "";
  const headerBadges = (
    <div className="flex flex-wrap items-center gap-2">
      <Pill>#{item.id}</Pill>
      {sexo && (
        <Pill className="bg-white text-zinc-700">
          sexo: <span className="ml-1 font-bold">{sexo}</span>
        </Pill>
      )}
    </div>
  );

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-b from-sky-50 to-white p-6 ring-1 ring-slate-200 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <Link
              to="/pacientes"
              className="rounded-full border px-3 py-1 text-sm hover:bg-white"
            >
              ← Voltar
            </Link>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Paciente #{item.id}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={`/pacientes/${item.id}/editar`}
              className="rounded-full border px-4 py-2 text-sm hover:bg-white"
            >
              Editar
            </Link>
            <button
              className="rounded-full border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
              onClick={async () => {
                if (!confirm("Excluir este paciente?")) return;
                try {
                  await EntityAPI.remove(id!);
                  nav("/pacientes");
                } catch (e: any) {
                  alert(e?.message ?? "Erro ao excluir.");
                }
              }}
            >
              Excluir
            </button>
          </div>
        </div>
      </div>

      {/* Card com dados */}
      <Card
        className="max-w-3xl"
        headerTitle={
          <div className="flex flex-col gap-1">
            <div className="text-lg font-semibold tracking-tight">{item.nome ?? "—"}</div>
            {headerBadges}
          </div>
        }
      >
        <dl className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
          {/* Nome sempre em destaque */}
          <div className="sm:col-span-2">
            <div className="text-xs uppercase tracking-wide text-zinc-500">
              {LABELS.nome}
            </div>
            <div className="text-sm">{item.nome ?? "—"}</div>
          </div>

          {/* CPF */}
          <div>
            <div className="text-xs uppercase tracking-wide text-zinc-500">
              {LABELS.cpf}
            </div>
            <div className="text-sm">{formatCPF(item.cpf)}</div>
          </div>

          {/* Nascimento */}
          <div>
            <div className="text-xs uppercase tracking-wide text-zinc-500">
              {LABELS.dataNascimento}
            </div>
            <div className="text-sm">{formatDateISOToBR(item.dataNascimento)}</div>
          </div>

          {/* E-mail */}
          <div>
            <div className="text-xs uppercase tracking-wide text-zinc-500">
              {LABELS.email}
            </div>
            <div className="text-sm break-words">{item.email ?? "—"}</div>
          </div>

          {/* Telefone */}
          <div>
            <div className="text-xs uppercase tracking-wide text-zinc-500">
              {LABELS.telefone}
            </div>
            <div className="text-sm break-words">{item.telefone ?? "—"}</div>
          </div>

          {/* Acessibilidade */}
          <div>
            <div className="text-xs uppercase tracking-wide text-zinc-500">
              {LABELS.baixaVisao}
            </div>
            <div className="text-sm">{String(item.baixaVisao ?? "—").toUpperCase()}</div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-wide text-zinc-500">
              {LABELS.leitorTela}
            </div>
            <div className="text-sm">{String(item.leitorTela ?? "—").toUpperCase()}</div>
          </div>
        </dl>
      </Card>
    </section>
  );
}
