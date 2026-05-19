import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent } from "@/components/ui/card";

interface PlaceholderPageProps {
  title: string;
  description: string;
}

/** Vista placeholder — TODO: conectar API */
export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <div className="space-y-6">
      <PageHeader title={title} description={description} />
      <Card>
        <CardContent className="py-12 text-center text-sm text-muted-foreground">
          Contenido en desarrollo. Los datos mock se mostrarán al integrar el backend.
        </CardContent>
      </Card>
    </div>
  );
}
