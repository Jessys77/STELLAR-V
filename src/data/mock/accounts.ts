import type { UserProfile, UserRole } from "@/types";

export interface MockAccount {
  email: string;
  password: string;
  profile: UserProfile;
}

/** Cuentas de demostración — TODO: reemplazar por API de autenticación */
export const mockAccounts: MockAccount[] = [
  {
    email: "estudiante@estellar.edu",
    password: "estudiante123",
    profile: {
      id: "usr-est",
      name: "María González",
      email: "estudiante@estellar.edu",
      role: "estudiante",
      matricula: "2021030456",
    },
  },
  {
    email: "profesor@estellar.edu",
    password: "profesor123",
    profile: {
      id: "usr-prof",
      name: "Dr. Carlos Mendoza",
      email: "profesor@estellar.edu",
      role: "profesor",
    },
  },
  {
    email: "it@estellar.edu",
    password: "it123",
    profile: {
      id: "usr-it",
      name: "Ana Ruiz",
      email: "it@estellar.edu",
      role: "computacion",
    },
  },
  {
    email: "aspirante@estellar.edu",
    password: "aspirante123",
    profile: {
      id: "usr-asp",
      name: "Luis Herrera",
      email: "aspirante@estellar.edu",
      role: "aspirante",
    },
  },
];

export const demoCredentials: { role: UserRole; email: string; password: string }[] =
  mockAccounts.map((a) => ({
    role: a.profile.role,
    email: a.email,
    password: a.password,
  }));

export function findAccount(email: string, password: string): UserProfile | null {
  const normalized = email.trim().toLowerCase();
  const account = mockAccounts.find(
    (a) => a.email === normalized && a.password === password,
  );
  return account?.profile ?? null;
}
