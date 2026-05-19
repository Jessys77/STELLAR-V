import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { GraduationCap, Calendar, FileText, Award } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { mockCardex } from "@/data/mock/cardex";
import { AiBadge } from "@/components/shared/AiBadge";

const quickLinks = [
  { to: "/estudiante/cardex", label: "Cardex", icon: GraduationCap },
  { to: "/estudiante/calificaciones", label: "Calificaciones", icon: Award },
  { to: "/estudiante/horario", label: "Horario", icon: Calendar },
  { to: "/estudiante/tramites", label: "Trámites", icon: FileText },
];

export function EstudianteDashboard() {
  const pct = Math.round(
    (mockCardex.completedCredits / mockCardex.totalCredits) * 100,
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard estudiante"
        description="Resumen académico y accesos rápidos a tus secciones."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {quickLinks.map((item, i) => (
          <motion.div
            key={item.to}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <Link
              to={item.to}
              className="block rounded-card border border-border bg-card p-5 shadow-card transition hover:scale-[1.02] hover:shadow-card-hover focus-visible:ring-2 focus-visible:ring-ring"
            >
              <item.icon className="mb-3 h-6 w-6 text-role-estudiante" aria-hidden />
              <span className="font-medium">{item.label}</span>
            </Link>
          </motion.div>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            Avance de créditos
            <AiBadge />
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-2xl font-semibold">{pct}% completado</p>
          <Progress value={pct} aria-label={`Avance ${pct}%`} />
          <p className="text-sm text-muted-foreground">
            Promedio {mockCardex.gpa} · {mockCardex.completedCredits} créditos acumulados
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
