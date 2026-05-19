import type { AspiranteDocument } from "@/types";

export const mockDocuments: AspiranteDocument[] = [
  { id: "d1", name: "Acta de nacimiento", required: true, uploaded: true },
  { id: "d2", name: "Certificado de bachillerato", required: true, uploaded: true, aiVerified: true },
  { id: "d3", name: "CURP", required: true, uploaded: false },
  { id: "d4", name: "Comprobante de domicilio", required: true, uploaded: false },
  { id: "d5", name: "Fotografía oficial", required: false, uploaded: true },
];

export const mockApplicationStatus = {
  folio: "ASP-2026-00421",
  status: "En revisión",
  progress: 62,
  program: "Ingeniería en Sistemas Computacionales",
  examDate: "2026-06-15",
};
