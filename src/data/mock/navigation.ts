import type { NavItem, UserRole } from "@/types";

const estudianteNav: NavItem[] = [
  { label: "Dashboard", href: "/estudiante", icon: "LayoutDashboard" },
  { label: "Cardex", href: "/estudiante/cardex", icon: "GraduationCap" },
  { label: "Calificaciones", href: "/estudiante/calificaciones", icon: "Award" },
  { label: "Horario", href: "/estudiante/horario", icon: "Calendar" },
  { label: "Trámites", href: "/estudiante/tramites", icon: "FileText" },
  { label: "Recursos", href: "/estudiante/recursos", icon: "BookOpen" },
];

const profesorNav: NavItem[] = [
  { label: "Dashboard", href: "/profesor", icon: "LayoutDashboard" },
  { label: "Materias y grupos", href: "/profesor/materias", icon: "Users" },
  { label: "Calificaciones", href: "/profesor/calificaciones", icon: "ClipboardList" },
  { label: "Agenda", href: "/profesor/agenda", icon: "CalendarDays" },
  { label: "Reportes", href: "/profesor/reportes", icon: "BarChart3" },
];

const computacionNav: NavItem[] = [
  { label: "Panel", href: "/computacion", icon: "LayoutDashboard" },
  { label: "Migración", href: "/computacion/migracion", icon: "Database" },
  { label: "Usuarios", href: "/computacion/usuarios", icon: "UserCog" },
  { label: "Monitoreo BD", href: "/computacion/monitoreo", icon: "Activity" },
  { label: "Logs", href: "/computacion/logs", icon: "ScrollText" },
];

const aspiranteNav: NavItem[] = [
  { label: "Inicio", href: "/aspirante", icon: "LayoutDashboard" },
  { label: "Documentos", href: "/aspirante/documentos", icon: "FolderCheck" },
  { label: "Estado", href: "/aspirante/estado", icon: "Clock" },
  { label: "Simulador", href: "/aspirante/simulador", icon: "Calculator" },
];

export const navigationByRole: Record<UserRole, NavItem[]> = {
  estudiante: estudianteNav,
  profesor: profesorNav,
  computacion: computacionNav,
  aspirante: aspiranteNav,
};

export const roleLabels: Record<UserRole, string> = {
  estudiante: "Estudiante",
  profesor: "Profesor",
  computacion: "Cómputo / IT",
  aspirante: "Aspirante",
};

export const roleBasePath: Record<UserRole, string> = {
  estudiante: "/estudiante",
  profesor: "/profesor",
  computacion: "/computacion",
  aspirante: "/aspirante",
};
