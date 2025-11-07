// src/services/entityApi.ts
import { api, warmup } from "./apiClient";

/** Identificador aceito pelo backend (número, string, uuid, etc.) */
export type Id = number | string;

/** Modelo base do Paciente (adicione campos extras conforme seu backend) */
export interface Paciente {
  id?: Id;            // troque se o campo-chave tiver outro nome no backend
  nome: string;
  email?: string;
  telefone?: string;
  cpf?: string;
  [k: string]: any;   // permite campos adicionais
}

/* ------------------------------------------------------------------ */
/* Config                                                             */
/* ------------------------------------------------------------------ */

const RAW_PATH = import.meta.env.VITE_API_ENTITY_PATH;

if (!RAW_PATH) {
  throw new Error(
    "VITE_API_ENTITY_PATH não definido. Configure no .env (ex.: /cuida-bot/pacientes)."
  );
}

/** Caminho final normalizado (sem barra no fim) */
export const PATH = `${RAW_PATH}`.replace(/\/+$/, "");

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */

function qs(params?: Record<string, unknown>) {
  if (!params) return "";
  const entries = Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== null && v !== "");
  if (!entries.length) return "";
  const s = new URLSearchParams();
  for (const [k, v] of entries) s.append(k, String(v));
  return `?${s.toString()}`;
}

function sanitize(data: Paciente): Paciente {
  const out: Paciente = { ...data };
  if (typeof out.nome === "string") out.nome = out.nome.trim();
  if (typeof out.email === "string") out.email = out.email.trim();
  if (typeof out.telefone === "string") out.telefone = out.telefone.trim();
  if (typeof out.cpf === "string") out.cpf = out.cpf.replace(/\D+/g, "");
  return out;
}

/* ------------------------------------------------------------------ */
/* API (CRUD)                                                         */
/* ------------------------------------------------------------------ */

export const EntityAPI = {
  /** Lista pacientes (aceita filtros) */
  async list(params?: Record<string, unknown>) {
    try {
      await warmup(); // acorda Render/Quarkus
      // timeout maior na primeira chamada da listagem
      return await api.get<Paciente[]>(`${PATH}${qs(params)}`, { timeoutMs: 20000 });
    } catch (e: any) {
      throw new Error(`Erro ao listar pacientes: ${e?.message ?? e}`);
    }
  },

  /** Busca um paciente por id */
  async get(id: Id) {
    try {
      return await api.get<Paciente>(`${PATH}/${id}`);
    } catch (e: any) {
      throw new Error(`Erro ao buscar paciente #${id}: ${e?.message ?? e}`);
    }
  },

  /** Cria um paciente (POST) */
  async create(data: Paciente) {
    try {
      return await api.post<Paciente>(PATH, sanitize(data));
    } catch (e: any) {
      throw new Error(`Erro ao criar paciente: ${e?.message ?? e}`);
    }
  },

  /** Atualiza um paciente (PUT) */
  async update(id: Id, data: Partial<Paciente>) {
    try {
      return await api.put<Paciente>(`${PATH}/${id}`, sanitize(data as Paciente));
    } catch (e: any) {
      throw new Error(`Erro ao atualizar paciente #${id}: ${e?.message ?? e}`);
    }
  },

  /** Exclui um paciente (DELETE) */
  async remove(id: Id) {
    try {
      return await api.del<void>(`${PATH}/${id}`);
    } catch (e: any) {
      throw new Error(`Erro ao excluir paciente #${id}: ${e?.message ?? e}`);
    }
  },

  /** Helper: cria se não tiver id; senão atualiza */
  async upsert(data: Paciente) {
    return data.id ? this.update(data.id, data) : this.create(data);
  },
};
