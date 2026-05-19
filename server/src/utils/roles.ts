/** Mapeo roles frontend (es) ↔ API (en) */
export type ApiRole = "student" | "teacher" | "it" | "applicant";

const toApi: Record<string, ApiRole> = {
  estudiante: "student",
  student: "student",
  profesor: "teacher",
  teacher: "teacher",
  computacion: "it",
  it: "it",
  aspirante: "applicant",
  applicant: "applicant",
};

export function normalizeApiRole(role: string): ApiRole {
  const key = role.toLowerCase();
  const mapped = toApi[key];
  if (!mapped) {
    throw new Error(`Rol no válido: ${role}`);
  }
  return mapped;
}

export function roleLabelEs(role: ApiRole): string {
  const labels: Record<ApiRole, string> = {
    student: "estudiante",
    teacher: "profesor",
    it: "cómputo / IT",
    applicant: "aspirante",
  };
  return labels[role];
}
