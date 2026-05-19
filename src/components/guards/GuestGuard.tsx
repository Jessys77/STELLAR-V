import { Navigate, Outlet } from "react-router-dom";
import { roleBasePath } from "@/data/mock/navigation";
import { useAuthStore } from "@/store/useAuthStore";

/** Solo accesible sin sesión; si ya hay login, va al dashboard del rol */
export function GuestGuard() {
  const { isAuthenticated, user } = useAuthStore();

  if (isAuthenticated && user) {
    return <Navigate to={roleBasePath[user.role]} replace />;
  }

  return <Outlet />;
}
