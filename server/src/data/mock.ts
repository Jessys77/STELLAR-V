export interface MigrationAnalysisMock {
  sqlScript: string;
  mapping: {
    oldColumn: string;
    newTable: string;
    newColumn: string;
    confidence: number;
  }[];
  unmappedFields: string[];
}

export const mockMigrationAnalysis: MigrationAnalysisMock = {
  sqlScript: `CREATE TABLE students (
  enrollment_id VARCHAR(20) PRIMARY KEY,
  full_name VARCHAR(200) NOT NULL
);
INSERT INTO students (enrollment_id, full_name)
SELECT matricula, nombre_completo FROM legacy.alumnos;`,
  mapping: [
    { oldColumn: "alumnos.matricula", newTable: "students", newColumn: "enrollment_id", confidence: 0.98 },
    { oldColumn: "alumnos.nombre_completo", newTable: "students", newColumn: "full_name", confidence: 0.95 },
    { oldColumn: "califs.nota_final", newTable: "grades", newColumn: "final_score", confidence: 0.91 },
    { oldColumn: "grupos.periodo", newTable: "sections", newColumn: "term", confidence: 0.72 },
  ],
  unmappedFields: ["legacy.grupos.turno_extra", "legacy.alumnos.foto_blob"],
};

export const cardexByStudentId: Record<string, unknown> = {
  "usr-est": {
    studentId: "usr-est",
    name: "María González",
    creditsEarned: 168,
    creditsTotal: 260,
    gpa: 8.7,
    status: "activo",
    semesters: [
      {
        number: 1,
        subjects: [
          { code: "MAT101", name: "Cálculo I", grade: 9, status: "aprobada", credits: 8 },
          { code: "FIS101", name: "Física I", grade: 8.5, status: "aprobada", credits: 8 },
          { code: "PRO101", name: "Programación I", grade: 10, status: "aprobada", credits: 6 },
        ],
      },
      {
        number: 2,
        subjects: [
          { code: "MAT102", name: "Cálculo II", grade: 7.5, status: "aprobada", credits: 8 },
          { code: "EST201", name: "Estructuras de Datos", grade: 9, status: "aprobada", credits: 6 },
        ],
      },
      {
        number: 3,
        subjects: [
          { code: "BD301", name: "Bases de Datos", grade: 8.8, status: "aprobada", credits: 6 },
          { code: "SO301", name: "Sistemas Operativos", status: "cursando", credits: 6 },
          { code: "RED301", name: "Redes I", status: "cursando", credits: 6 },
        ],
      },
      {
        number: 4,
        subjects: [
          { code: "IA401", name: "Inteligencia Artificial", status: "pendiente", credits: 6 },
          { code: "PRO401", name: "Proyecto Integrador", status: "pendiente", credits: 8 },
        ],
      },
    ],
  },
};

export const teacherById: Record<string, unknown> = {
  "usr-prof": {
    teacherId: "usr-prof",
    name: "Dr. Carlos Mendoza",
    assignments: [
      {
        career: "Ingeniería en Sistemas",
        subject: "Bases de Datos",
        semester: "2026-1",
        group: "3A",
        studentsCount: 32,
        gradeCompletionPercent: 78,
      },
      {
        career: "Ingeniería en Sistemas",
        subject: "Estructuras de Datos",
        semester: "2026-1",
        group: "5B",
        studentsCount: 28,
        gradeCompletionPercent: 65,
      },
      {
        career: "Ingeniería Industrial",
        subject: "Estadística Aplicada",
        semester: "2026-1",
        group: "2C",
        studentsCount: 35,
        gradeCompletionPercent: 82,
      },
    ],
  },
};
