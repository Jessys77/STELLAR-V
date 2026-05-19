import { create } from "zustand";
import { persist } from "zustand/middleware";
import { findAccount } from "@/data/mock/accounts";
import type { UserProfile } from "@/types";

interface AuthState {
  isAuthenticated: boolean;
  user: UserProfile | null;
  login: (email: string, password: string) => { ok: true } | { ok: false; error: string };
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,

      login: (email, password) => {
        if (!email.trim() || !password) {
          return { ok: false, error: "Ingresa correo y contraseña." };
        }

        const profile = findAccount(email, password);
        if (!profile) {
          return { ok: false, error: "Credenciales incorrectas. Revisa el correo o la contraseña." };
        }

        set({ isAuthenticated: true, user: profile });
        return { ok: true };
      },

      logout: () => {
        set({ isAuthenticated: false, user: null });
      },
    }),
    {
      name: "estellar-auth",
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
      }),
    },
  ),
);
