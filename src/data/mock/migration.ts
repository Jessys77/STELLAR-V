import type { FieldMapping, MigrationStep } from "@/types";

export const migrationSteps: MigrationStep[] = [
  { id: 1, title: "Origen", description: "Seleccionar base de datos y tablas de origen" },
  { id: 2, title: "Mapeo", description: "Asignar campos origen → destino con asistencia IA" },
  { id: 3, title: "Preview SQL", description: "Revisar scripts generados antes de ejecutar" },
  { id: 4, title: "Validación", description: "Verificar integridad y reglas de negocio" },
  { id: 5, title: "Ejecución", description: "Migrar datos con opción de rollback" },
];

export const mockFieldMappings: FieldMapping[] = [
  { source: "alumnos.matricula", target: "students.enrollment_id", confidence: 0.98, aiMapped: true },
  { source: "alumnos.nombre_completo", target: "students.full_name", confidence: 0.95, aiMapped: true },
  { source: "califs.nota_final", target: "grades.final_score", confidence: 0.91, aiMapped: true },
  { source: "materias.clave", target: "courses.code", confidence: 0.88 },
  { source: "grupos.periodo", target: "sections.term", confidence: 0.72, aiMapped: true },
];

export const mockMigrationStatus = [
  { etapa: "Extracción", registros: 12450 },
  { etapa: "Transformación", registros: 12380 },
  { etapa: "Carga", registros: 12200 },
  { etapa: "Pendiente", registros: 250 },
];

export const mockSqlPreview = `-- Preview generado por IA (no ejecutar en producción)
INSERT INTO students (enrollment_id, full_name)
SELECT matricula, nombre_completo FROM legacy.alumnos
WHERE matricula IS NOT NULL;

-- TODO: Conectar con API de migración real`;
