import {
  Bell,
  LogOut,
  Menu,
  Moon,
  Sparkles,
  Sun,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { roleLabels } from "@/data/mock/navigation";
import { useAppStore } from "@/store/useAppStore";
import { useAuthStore } from "@/store/useAuthStore";
import { roleAccentClass } from "@/utils/role";

export function Header() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const {
    activeRole,
    setTheme,
    resolvedTheme,
    setSidebarMobileOpen,
    toggleAiPanel,
  } = useAppStore();

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  if (!user) return null;

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex h-14 items-center gap-3 border-b border-border bg-card/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-card/80 md:h-16 md:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        onClick={() => setSidebarMobileOpen(true)}
        aria-label="Abrir menú de navegación"
      >
        <Menu className="h-5 w-5" />
      </Button>

      <div className="flex items-center gap-2">
        <div
          className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground"
          aria-hidden
        >
          E
        </div>
        <span className="hidden font-semibold tracking-tight sm:inline">
          ESTELLAR
        </span>
      </div>

      <div className="ml-auto flex items-center gap-2 md:gap-3">
        <Badge
          variant="outline"
          className={`hidden sm:inline-flex ${roleAccentClass[activeRole]}`}
        >
          {roleLabels[activeRole]}
        </Badge>

        <Button
          variant="ghost"
          size="icon"
          onClick={toggleAiPanel}
          aria-label="Abrir asistente IA"
          className="text-amber-500"
        >
          <Sparkles className="h-5 w-5" />
        </Button>

        <Button variant="ghost" size="icon" aria-label="Notificaciones (3 sin leer)">
          <Bell className="h-5 w-5" />
          <span className="sr-only">3 notificaciones</span>
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          aria-label={resolvedTheme === "dark" ? "Activar modo claro" : "Activar modo oscuro"}
        >
          {resolvedTheme === "dark" ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </Button>

        <div className="hidden items-center gap-2 sm:flex">
          <div className="text-right text-xs leading-tight">
            <p className="font-medium">{user.name}</p>
            <p className="text-muted-foreground">{user.email}</p>
          </div>
          <Avatar>
            <AvatarFallback aria-label={user.name}>
              {user.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)}
            </AvatarFallback>
          </Avatar>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleLogout}
          aria-label="Cerrar sesión"
        >
          <LogOut className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
}
