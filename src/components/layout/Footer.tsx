import { Circle } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border px-4 py-3 text-xs text-muted-foreground md:px-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <span>ESTELLAR v0.1.0</span>
        <span className="flex items-center gap-2">
          <Circle className="h-2 w-2 fill-green-500 text-green-500" aria-hidden />
          <span>Sistema operativo</span>
        </span>
        <nav className="flex gap-4" aria-label="Enlaces de soporte">
          <a href="#" className="hover:text-foreground focus-visible:underline">
            Soporte
          </a>
          <a href="#" className="hover:text-foreground focus-visible:underline">
            Documentación
          </a>
          <a href="#" className="hover:text-foreground focus-visible:underline">
            Privacidad
          </a>
        </nav>
      </div>
    </footer>
  );
}
