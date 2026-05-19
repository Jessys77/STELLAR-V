import { PageHeader } from "@/components/shared/PageHeader";
import { AiBadge } from "@/components/shared/AiBadge";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { mockDocuments } from "@/data/mock/aspirante";

export function AspiranteDocumentos() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Checklist de documentos"
        description="Sube y valida cada documento requerido para tu inscripción."
      />
      <ul className="space-y-3">
        {mockDocuments.map((doc) => (
          <li key={doc.id}>
            <Card>
              <CardContent className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div>
                  <p className="font-medium">{doc.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {doc.required ? "Obligatorio" : "Opcional"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {doc.aiVerified && <AiBadge label="Verificado por IA • Ver contexto" />}
                  <Badge variant={doc.uploaded ? "success" : "warning"}>
                    {doc.uploaded ? "Subido" : "Pendiente"}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
