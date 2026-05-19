import type { UserRole } from "@/types";

const API_BASE = import.meta.env.VITE_API_URL ?? "";
const AI_MODE = import.meta.env.VITE_AI_MODE ?? "cloud";

/** Mapea rol del frontend al contrato API */
export function toApiRole(role: UserRole): string {
  const map: Record<UserRole, string> = {
    estudiante: "student",
    profesor: "teacher",
    computacion: "it",
    aspirante: "applicant",
  };
  return map[role];
}

export interface ChatResponse {
  response: string;
  timestamp: string;
}

export interface MigrationAnalysis {
  sqlScript: string;
  mapping: {
    oldColumn: string;
    newTable: string;
    newColumn: string;
    confidence: number;
  }[];
  unmappedFields: string[];
  timestamp?: string;
  aiGenerated?: boolean;
  _demo?: boolean;
  _note?: string;
}

export async function postChat(
  prompt: string,
  role: UserRole,
  currentPath: string,
): Promise<string> {
  if (AI_MODE !== "cloud" && !API_BASE) {
    return "Modo local: configura VITE_API_URL para usar la API.";
  }

  const res = await fetch(`${API_BASE}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      prompt,
      role: toApiRole(role),
      currentPath,
    }),
  });

  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { message?: string };
    throw new Error(err.message ?? `Error ${res.status}`);
  }

  const data = (await res.json()) as ChatResponse;
  return data.response;
}

export async function analyzeMigration(
  oldSchema: string,
  targetTables: string[],
): Promise<MigrationAnalysis> {
  const res = await fetch(`${API_BASE}/api/migration/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ oldSchema, targetTables }),
  });

  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { message?: string };
    throw new Error(err.message ?? `Error ${res.status}`);
  }

  return res.json() as Promise<MigrationAnalysis>;
}

export async function fetchCardex(studentId: string) {
  const res = await fetch(`${API_BASE}/api/academic/cardex/${studentId}`);
  if (!res.ok) throw new Error("No se pudo cargar el cardex");
  return res.json();
}

export async function fetchTeacher(id: string) {
  const res = await fetch(`${API_BASE}/api/academic/teacher/${id}`);
  if (!res.ok) throw new Error("No se pudo cargar el perfil docente");
  return res.json();
}
