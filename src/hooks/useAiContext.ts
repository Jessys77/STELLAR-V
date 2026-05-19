import { useMemo } from "react";
import { useLocation } from "react-router-dom";

/** Contexto dinámico para el widget IA según la ruta activa */
export function useAiContext() {
  const { pathname } = useLocation();

  return useMemo(() => {
    if (pathname.includes("cardex")) {
      return {
        title: "Cardex académico",
        hint: "Puedo ayudarte con tu plan de regularización, créditos faltantes y exportación.",
      };
    }
    if (pathname.includes("migracion")) {
      return {
        title: "Migración de datos",
        hint: "Valido mapeos de campos, genero SQL y detecto inconsistencias antes de ejecutar.",
      };
    }
    if (pathname.includes("profesor")) {
      return {
        title: "Panel docente",
        hint: "Consulta rendimiento por grupo, agenda y captura de calificaciones.",
      };
    }
    if (pathname.includes("aspirante")) {
      return {
        title: "Inscripción",
        hint: "Reviso documentos, simulo requisitos y explico el estado de tu solicitud.",
      };
    }
    return {
      title: "Asistente ESTELLAR",
      hint: "Pregúntame sobre trámites, horarios o cualquier sección visible.",
    };
  }, [pathname]);
}
