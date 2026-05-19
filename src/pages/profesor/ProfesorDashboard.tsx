import { BarChart } from "@tremor/react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockGroupPerformance } from "@/data/mock/teacher";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function ProfesorDashboard() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard docente"
        description="Vista multi-contexto: carreras, grupos y agenda unificada."
        actions={
          <Button asChild size="sm">
            <Link to="/profesor/materias">Ver materias</Link>
          </Button>
        }
      />
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Rendimiento por grupo (vista rápida)</CardTitle>
        </CardHeader>
        <CardContent className="h-56">
          <BarChart
            className="h-56"
            data={mockGroupPerformance}
            index="grupo"
            categories={["promedio"]}
            colors={["emerald"]}
            yAxisWidth={48}
            maxValue={10}
          />
        </CardContent>
      </Card>
    </div>
  );
}
