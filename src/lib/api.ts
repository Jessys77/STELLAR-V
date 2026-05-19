import type { UserRole } from "@/types";

// En desarrollo, conecta directamente al backend
// En producción, usa la URL configurada o ruta relativa
const API_BASE = import.meta.env.VITE_API_URL || 
  (import.meta.env.DEV ? "http://localhost:3001" : "");
const AI_MODE = import.meta.env.VITE_AI_MODE ?? "cloud";

// Reintentar con backoff exponencial
async function fetchWithRetry(
  url: string,
  options: RequestInit & { retries?: number } = {}
): Promise<Response> {
  const { retries = 3, ...fetchOptions } = options;
  
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const res = await fetch(url, { ...fetchOptions, signal: AbortSignal.timeout(10000) });
      if (res.ok) return res;
      if (attempt < retries - 1) {
        const delay = Math.pow(2, attempt) * 500; // 500ms, 1s, 2s
        await new Promise(r => setTimeout(r, delay));
      }
    } catch (err) {
      if (attempt === retries - 1) throw err;
      const delay = Math.pow(2, attempt) * 500;
      await new Promise(r => setTimeout(r, delay));
    }
  }
  throw new Error("Max retries exceeded");
}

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
  userId?: string,
): Promise<string> {
  if (AI_MODE !== "cloud" && !API_BASE) {
    return "Modo local: configura VITE_API_URL para usar la API.";
  }

  const res = await fetchWithRetry(`${API_BASE}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      prompt,
      role: toApiRole(role),
      currentPath,
      userId,
    }),
    retries: 3,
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
  const res = await fetchWithRetry(`${API_BASE}/api/migration/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ oldSchema, targetTables }),
    retries: 3,
  });

  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { message?: string };
    throw new Error(err.message ?? `Error ${res.status}`);
  }

  return res.json() as Promise<MigrationAnalysis>;
}

export async function fetchCardex(studentId: string) {
  const res = await fetchWithRetry(`${API_BASE}/api/academic/cardex/${studentId}`, {
    retries: 2,
  });
  if (!res.ok) throw new Error("No se pudo cargar el cardex");
  return res.json();
}

export async function fetchTeacher(id: string) {
  const res = await fetchWithRetry(`${API_BASE}/api/academic/teacher/${id}`, {
    retries: 2,
  });
  if (!res.ok) throw new Error("No se pudo cargar el perfil docente");
  return res.json();
}
