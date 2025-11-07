// src/pages/PacienteForm.tsx
import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { EntityAPI, Paciente } from "@/services/entityApi";
import Card from "@/components/Card";
import Alert from "@/components/Alert";
import { Input } from "@/components/Input";

type Load = "idle" | "loading" | "success" | "error";

// Tipos locais (não dependem do entityApi)
type Sexo = "M" | "F";
type SN = "S" | "N";

const empty: Paciente = {
  nome: "",
  cpf: "",
  dataNascimento: "",
  sexo: "M",
  baixaVisao: "N",
  leitorTela: "N",
} as unknown as Paciente;

export default function PacienteForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const nav = useNavigate();

  const [data, setData] = useState<Paciente>(empty);
  const [state, setState] = useState<Load>("idle");
  const [err, setErr] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      if (!isEdit) return;
      try {
        setState("loading");
        const r = await EntityAPI.get(id!);
        setData(r);
        setState("success");
      } catch (e: any) {
        setErr(e?.message || "Falha ao carregar.");
        setState("error");
      }
    })();
  }, [id, isEdit]);

  function set<K extends keyof Paciente>(k: K, v: Paciente[K]) {
    setData((d) => ({ ...d, [k]: v }));
  }

  function validate(): string | null {
    if (!(data as any).nome?.trim()) return "Informe o nome.";
    if (!/^\d{11}$/.test((data as any).cpf ?? "")) return "CPF deve ter 11 dígitos.";
    if (!/^\d{4}-\d{2}-\d{2}$/.test((data as any).dataNascimento ?? ""))
      return "Data de nascimento inválida (yyyy-MM-dd).";
    if (!("M|F".includes((data as any).sexo))) return "Sexo inválido.";
    if (!("S|N".includes((data as any).baixaVisao))) return "Baixa visão inválida.";
    if (!("S|N".includes((data as any).leitorTela))) return "Leitor de tela inválido.";
    return null;
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setErr(null);
    setOk(null);

    const v = validate();
    if (v) {
      setErr(v);
      return;
    }

    try {
      setState("loading");
      if (isEdit) {
        await EntityAPI.update(id!, data);
        setOk("Paciente atualizado com sucesso.");
        setState("success");
      } else {
        await EntityAPI.create(data);
        setOk("Paciente criado com sucesso.");
        // volta para a lista; barra de busca reaparece
        nav("/pacientes");
        return;
      }
    } catch (e: any) {
      setErr(e?.message || "Falha ao salvar.");
      setState("error");
    }
  }

  return (
    <section className="space-y-6">
      <div className="flex items-center gap-3">
        <Link to="/pacientes" className="text-sm underline">&lt; Voltar</Link>
        <h1 className="text-2xl font-bold">
          {isEdit ? "Editar paciente" : "Novo paciente"}
        </h1>
      </div>

      {err && <Alert message={err} />}
      {ok && <Alert type="success" message={ok} />}

      <Card>
        <form onSubmit={onSubmit} className="grid gap-5 max-w-2xl">
          <Input
            label="Nome *"
            value={(data as any).nome || ""}
            onChange={(e) => set("nome" as any, e.target.value as any)}
            required
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              label="CPF *"
              hint="Informe 11 dígitos."
              value={(data as any).cpf || ""}
              onChange={(e) =>
                set("cpf" as any, e.target.value.replace(/\D/g, "") as any)
              }
              required
            />
            <Input
              label="Data de nascimento *"
              hint="yyyy-MM-dd"
              value={(data as any).dataNascimento || ""}
              onChange={(e) => set("dataNascimento" as any, e.target.value as any)}
              placeholder="1999-12-31"
              required
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <label className="block">
              <span className="block text-sm font-medium">Sexo *</span>
              <select
                value={(data as any).sexo as Sexo}
                onChange={(e) => set("sexo" as any, e.target.value as any)}
                className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2"
              >
                <option value="M">Masculino</option>
                <option value="F">Feminino</option>
              </select>
            </label>

            <label className="block">
              <span className="block text-sm font-medium">Baixa visão *</span>
              <select
                value={(data as any).baixaVisao as SN}
                onChange={(e) => set("baixaVisao" as any, e.target.value as any)}
                className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2"
              >
                <option value="N">Não</option>
                <option value="S">Sim</option>
              </select>
            </label>

            <label className="block">
              <span className="block text-sm font-medium">Leitor de tela *</span>
              <select
                value={(data as any).leitorTela as SN}
                onChange={(e) => set("leitorTela" as any, e.target.value as any)}
                className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2"
              >
                <option value="N">Não</option>
                <option value="S">Sim</option>
              </select>
            </label>
          </div>

          <div className="flex gap-3">
            <button
              disabled={state === "loading"}
              className="rounded-xl bg-black px-5 py-2 text-white hover:opacity-90 disabled:opacity-40"
              type="submit"
            >
              {isEdit ? "Salvar" : "Criar"}
            </button>
            <Link
              to="/pacientes"
              className="rounded-xl border px-5 py-2 hover:bg-zinc-50"
            >
              Cancelar
            </Link>
          </div>
        </form>
      </Card>
    </section>
  );
}
