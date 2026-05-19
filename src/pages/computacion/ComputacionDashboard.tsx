import { BarChart } from "@tremor/react";
import { Link } from "react-router-dom";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockMigrationStatus } from "@/data/mock/migration";

export function ComputacionDashboard() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Panel de administración IT"
        description="Migración, usuarios, monitoreo y logs del sistema."
        actions={
          <Button asChild size="sm">
            <Link to="/computacion/migracion">Ir a migración</Link>
          </Button>
        }
      />
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Estado de migración reciente</CardTitle>
        </CardHeader>
        <CardContent className="h-52">
          <BarChart
            className="h-52"
            data={mockMigrationStatus}
            index="etapa"
            categories={["registros"]}
            colors={["amber"]}
            yAxisWidth={56}
          />
        </CardContent>
      </Card>
    </div>
  );
}
