import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import { useAppStore } from "@/store/useAppStore";
import { useAuthStore } from "@/store/useAuthStore";
import type { UserRole } from "@/types";

interface RoleGuardProps {
  allowed: UserRole;
}

/** Sincroniza el rol activo del UI con la ruta y el usuario autenticado */
export function RoleGuard({ allowed }: RoleGuardProps) {
  const { setActiveRole } = useAppStore();
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    if (user?.role === allowed) {
      setActiveRole(allowed);
    }
  }, [allowed, user?.role, setActiveRole]);

  return <Outlet />;
}
