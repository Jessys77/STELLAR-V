import { Sparkles } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface AiBadgeProps {
  className?: string;
  label?: string;
}

/** Indicador transparente de contenido generado por IA */
export function AiBadge({
  className = "",
  label = "Generado por IA • Ver contexto",
}: AiBadgeProps) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            className={`inline-flex items-center gap-0.5 rounded-md p-0.5 text-amber-500 transition-transform hover:scale-110 focus-visible:ring-2 focus-visible:ring-ring ${className}`}
            aria-label={label}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            <span className="sr-only">{label}</span>
          </button>
        </TooltipTrigger>
        <TooltipContent>{label}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
