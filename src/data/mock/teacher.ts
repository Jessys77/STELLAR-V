import type { Career, TeacherGroup } from "@/types";

export const mockCareers: Career[] = [
  { id: "career-isc", name: "Ingeniería en Sistemas", color: "#3B82F6" },
  { id: "career-ind", name: "Ingeniería Industrial", color: "#10B981" },
  { id: "career-adm", name: "Administración", color: "#F59E0B" },
];

export const mockTeacherGroups: TeacherGroup[] = [
  { id: "g1", careerId: "career-isc", subject: "Bases de Datos", group: "3A", semester: "2026-1", students: 32, avgGrade: 8.4 },
  { id: "g2", careerId: "career-isc", subject: "Estructuras de Datos", group: "5B", semester: "2026-1", students: 28, avgGrade: 7.9 },
  { id: "g3", careerId: "career-ind", subject: "Estadística Aplicada", group: "2C", semester: "2026-1", students: 35, avgGrade: 8.1 },
  { id: "g4", careerId: "career-adm", subject: "Finanzas Corporativas", group: "4A", semester: "2026-1", students: 30, avgGrade: 8.6 },
];

export const mockGroupPerformance = [
  { grupo: "3A BD", promedio: 8.4 },
  { grupo: "5B ED", promedio: 7.9 },
  { grupo: "2C Est", promedio: 8.1 },
  { grupo: "4A Fin", promedio: 8.6 },
];
