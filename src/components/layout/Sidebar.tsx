import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Activity,
  BarChart3,
  BookOpen,
  Calculator,
  Calendar,
  CalendarDays,
  ClipboardList,
  Clock,
  Database,
  FileText,
  FolderCheck,
  GraduationCap,
  LayoutDashboard,
  ScrollText,
  UserCog,
  Users,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { navigationByRole, roleBasePath } from "@/data/mock/navigation";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import { roleColorHex } from "@/utils/role";

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  GraduationCap,
  Award,
  Calendar,
  FileText,
  BookOpen,
  Users,
  ClipboardList,
  CalendarDays,
  BarChart3,
  Database,
  UserCog,
  Activity,
  ScrollText,
  FolderCheck,
  Clock,
  Calculator,
};

export function Sidebar() {
  const {
    activeRole,
    sidebarCollapsed,
    sidebarMobileOpen,
    setSidebarMobileOpen,
    toggleSidebar,
  } = useAppStore();

  const navItems = navigationByRole[activeRole];
  const accent = roleColorHex[activeRole];

  const sidebarContent = (
    <motion.aside
      layout
      className={cn(
        "flex h-full flex-col border-r border-border bg-card",
        sidebarCollapsed ? "w-[72px]" : "w-64",
      )}
      aria-label="Navegación principal"
    >
      <div className="flex items-center justify-between p-3 md:hidden">
        <span className="text-sm font-semibold">Menú</span>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setSidebarMobileOpen(false)}
          aria-label="Cerrar menú"
        >
          <X className="h-5 w-5" />
        </Button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {navItems.map((item) => {
          const Icon = iconMap[item.icon] ?? LayoutDashboard;
          return (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === roleBasePath[activeRole]}
              onClick={() => setSidebarMobileOpen(false)}
              className={({ isActive }) =>
                cn(
                  "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                  sidebarCollapsed && "justify-center px-2",
                )
              }
              style={({ isActive }) =>
                isActive ? { borderLeft: `3px solid ${accent}` } : undefined
              }
            >
              <Icon className="h-5 w-5 shrink-0" aria-hidden />
              {!sidebarCollapsed && <span>{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      <div className="hidden border-t border-border p-3 md:block">
        <Button
          variant="ghost"
          size="sm"
          className="w-full"
          onClick={toggleSidebar}
          aria-label={sidebarCollapsed ? "Expandir barra lateral" : "Colapsar barra lateral"}
        >
          {sidebarCollapsed ? "→" : "← Colapsar"}
        </Button>
      </div>
    </motion.aside>
  );

  return (
    <>
      {/* Desktop */}
      <div className="hidden md:fixed md:inset-y-0 md:left-0 md:top-16 md:z-30 md:block">
        {sidebarContent}
      </div>

      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/40 md:hidden"
              onClick={() => setSidebarMobileOpen(false)}
              aria-hidden
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="fixed inset-y-0 left-0 z-50 w-64 md:hidden"
            >
              {sidebarContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
