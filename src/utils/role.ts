import type { UserRole } from "@/types";

export const roleAccentClass: Record<UserRole, string> = {
  estudiante: "text-role-estudiante bg-role-estudiante/10 border-role-estudiante/30",
  profesor: "text-role-profesor bg-role-profesor/10 border-role-profesor/30",
  computacion: "text-role-computacion bg-role-computacion/10 border-role-computacion/30",
  aspirante: "text-role-aspirante bg-role-aspirante/10 border-role-aspirante/30",
};

export const roleColorHex: Record<UserRole, string> = {
  estudiante: "#3B82F6",
  profesor: "#10B981",
  computacion: "#F59E0B",
  aspirante: "#8B5CF6",
};

export function roleFromPath(pathname: string): UserRole | null {
  if (pathname.startsWith("/estudiante")) return "estudiante";
  if (pathname.startsWith("/profesor")) return "profesor";
  if (pathname.startsWith("/computacion")) return "computacion";
  if (pathname.startsWith("/aspirante")) return "aspirante";
  return null;
}
