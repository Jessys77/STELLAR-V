import type { CardexSummary } from "@/types";

export const mockCardex: CardexSummary = {
  totalCredits: 260,
  completedCredits: 168,
  gpa: 8.7,
  semesters: [
    {
      number: 1,
      label: "1er Semestre",
      courses: [
        { id: "c1", code: "MAT101", name: "Cálculo I", credits: 8, semester: 1, grade: 9, status: "aprobada" },
        { id: "c2", code: "FIS101", name: "Física I", credits: 8, semester: 1, grade: 8.5, status: "aprobada" },
        { id: "c3", code: "PRO101", name: "Programación I", credits: 6, semester: 1, grade: 10, status: "aprobada" },
      ],
    },
    {
      number: 2,
      label: "2do Semestre",
      courses: [
        { id: "c4", code: "MAT102", name: "Cálculo II", credits: 8, semester: 2, grade: 7.5, status: "aprobada" },
        { id: "c5", code: "EST201", name: "Estructuras de Datos", credits: 6, semester: 2, grade: 9, status: "aprobada" },
        { id: "c6", code: "ING201", name: "Inglés Técnico", credits: 4, semester: 2, grade: 8, status: "aprobada" },
      ],
    },
    {
      number: 3,
      label: "3er Semestre",
      courses: [
        { id: "c7", code: "BD301", name: "Bases de Datos", credits: 6, semester: 3, grade: 8.8, status: "aprobada" },
        { id: "c8", code: "SO301", name: "Sistemas Operativos", credits: 6, semester: 3, status: "cursando" },
        { id: "c9", code: "RED301", name: "Redes I", credits: 6, semester: 3, status: "cursando" },
      ],
    },
    {
      number: 4,
      label: "4to Semestre",
      courses: [
        { id: "c10", code: "IA401", name: "Inteligencia Artificial", credits: 6, semester: 4, status: "pendiente", aiSuggested: true },
        { id: "c11", code: "SEG401", name: "Seguridad Informática", credits: 6, semester: 4, status: "pendiente" },
        { id: "c12", code: "PRO401", name: "Proyecto Integrador", credits: 8, semester: 4, status: "pendiente", aiSuggested: true },
      ],
    },
    {
      number: 5,
      label: "5to Semestre (regularización)",
      courses: [
        { id: "c13", code: "MAT201", name: "Álgebra Lineal", credits: 6, semester: 5, grade: 5, status: "reprobada" },
      ],
    },
  ],
};
