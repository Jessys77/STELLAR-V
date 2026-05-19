import { BarChart } from "@tremor/react";
import { motion, AnimatePresence } from "framer-motion";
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
import { cn } from "@/lib/utils";

export function MigrationWizard() {
  const [step, setStep] = useState(1);
  const [validated, setValidated] = useState(false);

  const next = () => setStep((s) => Math.min(5, s + 1));
  const prev = () => setStep((s) => Math.max(1, s - 1));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Migración de datos"
        description="Wizard de 5 pasos con preview SQL, mapeo visual y validación asistida por IA."
        aiAssisted
      />

      {/* Stepper */}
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
                {/* TODO: Conectar selector real de BD */}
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
                      <th className="py-2">IA</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockFieldMappings.map((row) => (
                      <tr key={row.source} className="border-b border-border/60">
                        <td className="py-3 font-mono text-xs">{row.source}</td>
                        <td className="py-3 font-mono text-xs">{row.target}</td>
                        <td className="py-3">
                          <Badge variant={row.confidence > 0.9 ? "success" : "warning"}>
                            {Math.round(row.confidence * 100)}%
                          </Badge>
                        </td>
                        <td className="py-3">{row.aiMapped ? <AiBadge /> : "—"}</td>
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
                  {mockSqlPreview}
                </pre>
              </CardContent>
            </Card>
          )}

          {step === 4 && (
            <div className="grid gap-4 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Validación</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <p>Registros válidos: 12,200</p>
                  <p>Advertencias: 180 (campos opcionales vacíos)</p>
                  <p>Errores críticos: 0</p>
                  <Button size="sm" onClick={() => setValidated(true)}>
                    Validar con IA
                  </Button>
                  {validated && (
                    <p className="text-green-600 dark:text-green-400">
                      ✓ Validación completada — listo para ejecutar
                    </p>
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
                {/* TODO: WebSocket para progreso en tiempo real */}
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
