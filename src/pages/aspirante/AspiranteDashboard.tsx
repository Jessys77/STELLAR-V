import { motion } from "framer-motion";
import { PageHeader } from "@/components/shared/PageHeader";
import { AiBadge } from "@/components/shared/AiBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { mockApplicationStatus, mockDocuments } from "@/data/mock/aspirante";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function AspiranteDashboard() {
  const uploaded = mockDocuments.filter((d) => d.uploaded).length;
  const required = mockDocuments.filter((d) => d.required).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Inscripción — aspirante"
        description="Checklist de documentos, estado de solicitud y simulador de requisitos."
        aiAssisted
      />

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Estado de solicitud</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm">
              Folio: <strong>{mockApplicationStatus.folio}</strong>
            </p>
            <p className="text-sm text-muted-foreground">{mockApplicationStatus.status}</p>
            <Progress value={mockApplicationStatus.progress} aria-label="Progreso solicitud" />
            <Button asChild size="sm" variant="outline">
              <Link to="/aspirante/estado">Ver detalle</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              Documentos
              <AiBadge />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">
              {uploaded}/{mockDocuments.length}
            </p>
            <p className="text-sm text-muted-foreground">
              {required} documentos obligatorios
            </p>
            <Button asChild size="sm" className="mt-3">
              <Link to="/aspirante/documentos">Gestionar documentos</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="rounded-card border border-dashed border-role-aspirante/40 bg-role-aspirante/5 p-6 text-sm"
      >
        <p>
          <strong>Simulador IA:</strong> según tu perfil, cumples 4 de 6 requisitos para{" "}
          {mockApplicationStatus.program}.
        </p>
        <Button asChild size="sm" variant="outline" className="mt-3">
          <Link to="/aspirante/simulador">Abrir simulador</Link>
        </Button>
      </motion.div>
    </div>
  );
}
