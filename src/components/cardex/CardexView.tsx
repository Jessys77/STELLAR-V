import { motion } from "framer-motion";
import { BarChart, DonutChart } from "@tremor/react";
import { Download, Filter, FileText } from "lucide-react";
import { useMemo, useState } from "react";
import { AiBadge } from "@/components/shared/AiBadge";
import { PageHeader } from "@/components/shared/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { mockCardex } from "@/data/mock/cardex";
import type { Course, CourseStatus } from "@/types";
const statusConfig: Record<
  CourseStatus,
  { label: string; icon: string; variant: "success" | "destructive" | "warning" | "secondary" }
> = {
  aprobada: { label: "Aprobada", icon: "✅", variant: "success" },
  reprobada: { label: "Reprobada", icon: "❌", variant: "destructive" },
  cursando: { label: "Cursando", icon: "🔄", variant: "warning" },
  pendiente: { label: "Pendiente", icon: "⏳", variant: "secondary" },
};

const creditChartValue = [
  {
    name: "Créditos",
    Completados: mockCardex.completedCredits,
    Pendientes: mockCardex.totalCredits - mockCardex.completedCredits,
  },
];

const gpaBySemester = mockCardex.semesters.map((s) => {
  const graded = s.courses.filter((c) => c.grade != null);
  const avg =
    graded.length > 0
      ? graded.reduce((acc, c) => acc + (c.grade ?? 0), 0) / graded.length
      : 0;
  return { semestre: `S${s.number}`, promedio: Number(avg.toFixed(1)) };
});

function CourseCard({ course }: { course: Course }) {
  const cfg = statusConfig[course.status];
  return (
    <motion.article
      layout
      whileHover={{ scale: 1.02 }}
      className="rounded-card border border-border bg-card p-4 shadow-card transition-shadow hover:shadow-card-hover"
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-muted-foreground">{course.code}</p>
          <h4 className="font-medium leading-snug">{course.name}</h4>
        </div>
        <div className="flex items-center gap-1">
          {course.aiSuggested && <AiBadge />}
          <Badge variant={cfg.variant}>
            {cfg.icon} {cfg.label}
          </Badge>
        </div>
      </div>
      <p className="text-sm text-muted-foreground">
        {course.credits} créditos
        {course.grade != null && ` · Calificación: ${course.grade}`}
      </p>
    </motion.article>
  );
}

export function CardexView() {
  const [filter, setFilter] = useState<CourseStatus | "all">("all");
  const progressPct = Math.round(
    (mockCardex.completedCredits / mockCardex.totalCredits) * 100,
  );

  const filteredSemesters = useMemo(
    () =>
      mockCardex.semesters.map((sem) => ({
        ...sem,
        courses:
          filter === "all"
            ? sem.courses
            : sem.courses.filter((c) => c.status === filter),
      })),
    [filter],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Cardex académico"
        description="Retícula interactiva por semestres con progreso de créditos e historial filtrable."
        aiAssisted
        actions={
          <>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4" />
              Filtrar
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4" />
              Exportar PDF
            </Button>
          </>
        }
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              Progreso de créditos
              <AiBadge />
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-3xl font-semibold">{progressPct}%</p>
                <p className="text-sm text-muted-foreground">
                  {mockCardex.completedCredits} / {mockCardex.totalCredits} créditos
                </p>
              </div>
              <p className="text-sm">
                Promedio general: <strong>{mockCardex.gpa}</strong>
              </p>
            </div>
            <Progress value={progressPct} aria-label={`Progreso ${progressPct}%`} />
            <div className="h-48">
              <BarChart
                className="h-48"
                data={creditChartValue}
                index="name"
                categories={["Completados", "Pendientes"]}
                colors={["blue", "slate"]}
                yAxisWidth={48}
                showLegend
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Distribución</CardTitle>
          </CardHeader>
          <CardContent>
            <DonutChart
              className="h-40"
              data={[
                { name: "Completados", value: mockCardex.completedCredits },
                { name: "Pendientes", value: mockCardex.totalCredits - mockCardex.completedCredits },
              ]}
              category="value"
              index="name"
              colors={["blue", "gray"]}
              showLabel
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Plan de regularización (IA)</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Se sugiere reinscribir Álgebra Lineal en el próximo ciclo y adelantar Proyecto
            Integrador.
          </p>
          <Button size="sm">
            <FileText className="h-4 w-4" />
            Ver plan completo
          </Button>
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por estado">
        {(["all", "aprobada", "reprobada", "cursando", "pendiente"] as const).map((key) => (
          <Button
            key={key}
            size="sm"
            variant={filter === key ? "default" : "outline"}
            onClick={() => setFilter(key)}
          >
            {key === "all" ? "Todos" : statusConfig[key].label}
          </Button>
        ))}
      </div>

      <div className="space-y-8">
        {filteredSemesters.map((semester) => (
          <section key={semester.number} aria-labelledby={`sem-${semester.number}`}>
            <h3 id={`sem-${semester.number}`} className="mb-4 text-lg font-semibold">
              {semester.label}
            </h3>
            {semester.courses.length === 0 ? (
              <p className="text-sm text-muted-foreground">Sin materias para este filtro.</p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {semester.courses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            )}
          </section>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Promedio por semestre</CardTitle>
        </CardHeader>
        <CardContent className="h-56">
          <BarChart
            className="h-56"
            data={gpaBySemester}
            index="semestre"
            categories={["promedio"]}
            colors={["emerald"]}
            yAxisWidth={40}
            maxValue={10}
          />
        </CardContent>
      </Card>
    </div>
  );
}
