// src/pages/Pacientes.tsx
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Card from "@/components/Card";
import Alert from "@/components/Alert";
import { EntityAPI, type Paciente } from "@/services/entityApi";

type Load = "idle" | "loading" | "success" | "error";

/* ---------- UI helpers ---------- */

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
  // espera "YYYY-MM-DD"
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
  if (!m) return v;
  return `${m[3]}/${m[2]}/${m[1]}`;
}

/** Define quais colunas exibir a partir dos dados retornados */
function pickColumns(rows: any[]) {
  const keys = new Set<string>();
  for (const r of rows ?? []) Object.keys(r || {}).forEach((k) => keys.add(k));
  const cols = Array.from(keys);

  // prioridade de exibição
  const priority = [
    "id",
    "nome",
    "cpf",
    "dataNascimento",
    "sexo",
    "email",
    "telefone",
    "baixaVisao",
    "leitorTela",
  ];

  return [
    ...priority.filter((p) => cols.includes(p)),
    ...cols.filter((c) => !priority.includes(c)),
  ];
}

/* ---------- Page ---------- */

export default function Pacientes() {
  const [rows, setRows] = useState<Paciente[]>([]);
  const [state, setState] = useState<Load>("idle");
  const [err, setErr] = useState<string | null>(null);
  const [q, setQ] = useState("");

  const cols = useMemo(() => pickColumns(rows), [rows]);

  async function load() {
    try {
      setState("loading");
      setErr(null);
      const list = await EntityAPI.list();
      setRows(list);
      setState("success");
    } catch (e: any) {
      setErr(e?.message || "Falha ao carregar.");
      setState("error");
    }
  }

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    if (!q.trim()) return rows;
    const needle = q.toLowerCase();
    return rows.filter(
      (r) =>
        String(r.nome ?? "").toLowerCase().includes(needle) ||
        String(r.cpf ?? "").toLowerCase().includes(needle)
    );
  }, [rows, q]);

  return (
    <section className="space-y-6">
      {/* Cabeçalho */}
      <div className="rounded-3xl bg-gradient-to-b from-sky-50 to-white p-6 ring-1 ring-slate-200 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Pacientes
            </h1>
            <p className="mt-1 text-sm text-zinc-600">
              Busque por nome ou CPF e gerencie os registros.
            </p>
          </div>

          <div className="flex w-full max-w-xl items-center gap-3 md:w-auto">
            <div className="relative flex-1">
              <span className="pointer-events-none absolute inset-y-0 left-3 grid place-content-center text-zinc-400">
                🔎
              </span>
              <input
                className="w-full rounded-full border border-zinc-300 bg-white pl-9 pr-4 py-2 text-sm outline-none ring-0 transition focus:border-sky-400"
                placeholder="Buscar por nome ou CPF..."
                value={q}
                onChange={(e) => setQ(e.target.value)}
                aria-label="Buscar por nome ou CPF"
              />
            </div>
            <Link
              to="/pacientes/novo"
              className="shrink-0 rounded-full bg-sky-900 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-sky-800"
            >
              + Novo paciente
            </Link>
          </div>
        </div>
      </div>

      {/* Erro */}
      {state === "error" && (
        <Alert message={`Erro ao listar pacientes: ${err ?? ""}`} />
      )}

      {/* Loading skeleton */}
      {state === "loading" && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-40 animate-pulse rounded-2xl border border-zinc-200 bg-zinc-50"
            />
          ))}
        </div>
      )}

      {/* Vazio */}
      {state === "success" && filtered.length === 0 && (
        <Card
          title="Nenhum registro encontrado"
          subtitle="Tente ajustar a busca."
        />
      )}

      {/* Lista */}
      {state === "success" && filtered.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => {
            // Escolhemos mostrar primeiro campos mais relevantes
            const showFields = cols.filter((c) =>
              ["cpf", "dataNascimento", "email", "telefone", "baixaVisao", "leitorTela"].includes(c)
            );

            return (
              <Card
                key={p.id}
                className="relative hover:shadow-md transition-shadow"
                headerTitle={
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold tracking-tight">
                        {p.nome ?? "—"}
                      </h3>
                      <Pill>#{p.id}</Pill>
                      {p.sexo && (
                        <Pill className="bg-white text-zinc-700">
                          sexo: <span className="ml-1 font-bold">{p.sexo}</span>
                        </Pill>
                      )}
                    </div>
                  </div>
                }
                actions={
                  <div className="flex gap-2">
                    <Link
                      to={`/pacientes/${p.id}`}
                      className="rounded-lg border px-3 py-1 text-sm hover:bg-zinc-50"
                    >
                      Ver detalhes
                    </Link>
                    <Link
                      to={`/pacientes/${p.id}/editar`}
                      className="rounded-lg border px-3 py-1 text-sm hover:bg-zinc-50"
                    >
                      Editar
                    </Link>
                  </div>
                }
              >
                <dl className="space-y-1 text-sm">
                  {showFields.map((c) => {
                    let value: any = (p as any)?.[c];

                    if (c === "cpf") value = formatCPF(value);
                    if (c === "dataNascimento") value = formatDateISOToBR(value);
                    if (c === "baixaVisao" || c === "leitorTela") {
                      value = String(value ?? "").toUpperCase() || "—";
                    }

                    return (
                      <div key={c} className="grid grid-cols-5 gap-2">
                        <dt className="col-span-2 text-zinc-500">
                          {LABELS[c] ?? c}:
                        </dt>
                        <dd className="col-span-3 break-words">
                          {String(value ?? "—")}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </Card>
            );
          })}
        </div>
      )}
    </section>
  );
}
