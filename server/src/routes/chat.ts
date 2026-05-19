import { Router } from "express";
import { z } from "zod";
import { buildChatSystemPrompt, callAI } from "../ai/service.js";
import { normalizeApiRole, roleLabelEs } from "../utils/roles.js";
import { cardexByStudentId, teacherById } from "../data/mock.js";

const chatBodySchema = z.object({
  prompt: z.string().min(1).max(4000),
  role: z.enum(["student", "teacher", "it", "applicant", "estudiante", "profesor", "computacion", "aspirante"]),
  currentPath: z.string().min(1),
  userId: z.string().optional(),
});

export const chatRouter = Router();

/** POST /api/chat */
chatRouter.post("/", async (req, res, next) => {
  try {
    const body = chatBodySchema.parse(req.body);
    const apiRole = normalizeApiRole(body.role);
    const roleLabel = roleLabelEs(apiRole);

    // Obtén datos del usuario si es estudiante o profesor
    let userContext = "";
    if (apiRole === "student" && body.userId) {
      const cardex = cardexByStudentId[body.userId];
      if (cardex && typeof cardex === "object" && "creditsEarned" in cardex) {
        const cardexData = cardex as Record<string, unknown>;
        const creditosRestantes = (cardexData.creditsTotal as number) - (cardexData.creditsEarned as number);
        userContext = `
Datos del estudiante:
- Nombre: ${cardexData.name}
- Créditos completados: ${cardexData.creditsEarned}/${cardexData.creditsTotal}
- Créditos faltantes: ${creditosRestantes}
- Promedio: ${cardexData.gpa}
- Estado: ${cardexData.status}
`;
      }
    } else if (apiRole === "teacher" && body.userId) {
      const teacher = teacherById[body.userId];
      if (teacher && typeof teacher === "object" && "assignments" in teacher) {
        const teacherData = teacher as Record<string, unknown>;
        const assignments = teacherData.assignments as Array<Record<string, unknown>>;
        userContext = `
Datos del docente:
- Nombre: ${teacherData.name}
- Asignaturas a cargo: ${assignments.length}
`;
      }
    }

    const systemPrompt = buildChatSystemPrompt(roleLabel, body.currentPath, userContext);
    const response = await callAI(
      [{ role: "user", content: body.prompt }],
      systemPrompt,
    );

    res.json({
      response,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("[Chat Error]", error);
    next(error);
  }
});
