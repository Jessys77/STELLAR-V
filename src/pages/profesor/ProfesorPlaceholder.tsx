import { PlaceholderPage } from "@/pages/estudiante/PlaceholderPage";

export function ProfesorPlaceholder({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return <PlaceholderPage title={title} description={description} />;
}
