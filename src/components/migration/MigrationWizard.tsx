import { BarChart } from "@tremor/react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { AiBadge } from "@/components/shared/AiBadge";
import { PageHeader } from "@/components/shared/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  migrationSteps,
  mockFieldMappings,
  mockMigrationStatus,
  mockSqlPreview,
} from "@/data/mock/migration";
import { analyzeMigration, type MigrationAnalysis } from "@/lib/api";
import { cn } from "@/lib/utils";

const LEGACY_SCHEMA = `CREATE TABLE legacy.alumnos (
  matricula VARCHAR(20),
  nombre_completo VARCHAR(200),
  foto_blob BYTEA
);
CREATE TABLE legacy.califs (
  matricula VARCHAR(20),
  clave_materia VARCHAR(10),
  nota_final DECIMAL(4,2)
);`;

const TARGET_TABLES = ["students", "courses", "grades", "sections"];

export function MigrationWizard() {
  const [step, setStep] = useState(1);
  const [validated, setValidated] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState<MigrationAnalysis | null>(null);
  const [analyzeError, setAnalyzeError] = useState<string | null>(null);

  const next = () => setStep((s) => Math.min(5, s + 1));
  const prev = () => setStep((s) => Math.max(1, s - 1));

  const handleValidateWithAi = async () => {
    setAnalyzing(true);
    setAnalyzeError(null);
    try {
      const result = await analyzeMigration(LEGACY_SCHEMA, TARGET_TABLES);
      setAiResult(result);
      setValidated(true);
    } catch {
      setAnalyzeError("No se pudo conectar con /api/migration/analyze. ¿Está el server en el puerto 3001?");
    } finally {
      setAnalyzing(false);
    }
  };

  const sqlDisplay = aiResult?.sqlScript ?? mockSqlPreview;
  const mappings = aiResult?.mapping ?? mockFieldMappings.map((m) => ({
    oldColumn: m.source,
    newTable: m.target.split(".")[0] ?? m.target,
    newColumn: m.target.split(".")[1] ?? m.target,
    confidence: m.confidence,
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Migración de datos"
        description="Wizard de 5 pasos con preview SQL, mapeo visual y validación asistida por IA."
        aiAssisted
      />

      <nav aria-label="Progreso de migración">
        <ol className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          {migrationSteps.map((s) => (
            <li
              key={s.id}
              className={cn(
                "flex flex-1 items-center gap-2 rounded-lg border px-3 py-2 text-sm transition",
                step === s.id
                  ? "border-role-computacion bg-role-computacion/10 font-medium"
                  : step > s.id
                    ? "border-border bg-muted/40"
                    : "border-border text-muted-foreground",
              )}
            >
              <span
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs",
                  step >= s.id ? "bg-role-computacion text-white" : "bg-muted",
                )}
                aria-current={step === s.id ? "step" : undefined}
              >
                {s.id}
              </span>
              <span className="hidden md:inline">{s.title}</span>
            </li>
          ))}
        </ol>
      </nav>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.25 }}
        >
          {step === 1 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Origen de datos</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>Servidor: legacy-db.universidad.local</p>
                <p>Esquema: legacy_academico</p>
                <p>Tablas seleccionadas: alumnos, califs, materias, grupos</p>
              </CardContent>
            </Card>
          )}

          {step === 2 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Mapeo de campos</CardTitle>
              </CardHeader>
              <CardContent className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-sm">
                  <thead>
                    <tr className="border-b text-left text-xs text-muted-foreground">
                      <th className="py-2 pr-4">Origen</th>
                      <th className="py-2 pr-4">Destino</th>
                      <th className="py-2 pr-4">Confianza</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mappings.map((row) => (
                      <tr key={row.oldColumn} className="border-b border-border/60">
                        <td className="py-3 font-mono text-xs">{row.oldColumn}</td>
                        <td className="py-3 font-mono text-xs">
                          {row.newTable}.{row.newColumn}
                        </td>
                        <td className="py-3">
                          <Badge variant={row.confidence > 0.9 ? "success" : "warning"}>
                            {Math.round(row.confidence * 100)}%
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          )}

          {step === 3 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  Preview SQL
                  <AiBadge />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="max-h-64 overflow-auto rounded-lg bg-muted p-4 text-xs leading-relaxed">
                  {sqlDisplay}
                </pre>
              </CardContent>
            </Card>
          )}

          {step === 4 && (
            <div className="grid gap-4 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Validación IA</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <Button size="sm" onClick={handleValidateWithAi} disabled={analyzing}>
                    {analyzing ? (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                    ) : null}
                    {analyzing ? "Analizando..." : "Validar con IA"}
                  </Button>
                  {analyzeError && (
                    <p className="text-red-600 dark:text-red-400" role="alert">
                      {analyzeError}
                    </p>
                  )}
                  {validated && aiResult && (
                    <div className="space-y-2 text-green-700 dark:text-green-400">
                      <p>✓ Análisis completado — listo para ejecutar</p>
                      {aiResult.unmappedFields.length > 0 && (
                        <p className="text-muted-foreground">
                          Sin mapeo: {aiResult.unmappedFields.join(", ")}
                        </p>
                      )}
                      {aiResult._demo && (
                        <p className="text-xs text-muted-foreground">{aiResult._note}</p>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Estado de migración</CardTitle>
                </CardHeader>
                <CardContent className="h-48">
                  <BarChart
                    className="h-48"
                    data={mockMigrationStatus}
                    index="etapa"
                    categories={["registros"]}
                    colors={["amber"]}
                    yAxisWidth={56}
                  />
                </CardContent>
              </Card>
            </div>
          )}

          {step === 5 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Ejecución</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-3">
                <Button disabled={!validated}>Ejecutar migración</Button>
                <Button variant="outline">Rollback</Button>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-between gap-3">
        <Button variant="outline" onClick={prev} disabled={step === 1}>
          Anterior
        </Button>
        <Button onClick={next} disabled={step === 5}>
          {step === 5 ? "Finalizar" : "Siguiente"}
        </Button>
      </div>
    </div>
  );
}
