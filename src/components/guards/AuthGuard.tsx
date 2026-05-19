import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "@/store/useAuthStore";
import { roleBasePath } from "@/data/mock/navigation";

/** Redirige a /login si no hay sesión activa */
export function AuthGuard() {
  const { isAuthenticated, user } = useAuthStore();
  const location = useLocation();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return <Outlet />;
}

/** Redirige al home del rol si la ruta no corresponde al usuario */
export function RoleRouteGuard({ allowed }: { allowed: import("@/types").UserRole }) {
  const { user } = useAuthStore();

  if (user && user.role !== allowed) {
    return <Navigate to={roleBasePath[user.role]} replace />;
  }

  return <Outlet />;
}
