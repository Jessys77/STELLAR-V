import { Router } from "express";
import { z } from "zod";
import { buildChatSystemPrompt, callAI } from "../ai/service.js";
import { normalizeApiRole, roleLabelEs } from "../utils/roles.js";

const chatBodySchema = z.object({
  prompt: z.string().min(1).max(4000),
  role: z.enum(["student", "teacher", "it", "applicant", "estudiante", "profesor", "computacion", "aspirante"]),
  currentPath: z.string().min(1),
});

export const chatRouter = Router();

/** POST /api/chat */
chatRouter.post("/", async (req, res, next) => {
  try {
    const body = chatBodySchema.parse(req.body);
    const apiRole = normalizeApiRole(body.role);
    const roleLabel = roleLabelEs(apiRole);

    const systemPrompt = buildChatSystemPrompt(roleLabel, body.currentPath);
    const response = await callAI(
      [{ role: "user", content: body.prompt }],
      systemPrompt,
    );

    res.json({
      response,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    next(error);
  }
});
