import { Router } from "express";
import { z } from "zod";
import { buildMigrationSystemPrompt, callAI } from "../ai/service.js";
import { mockMigrationAnalysis, type MigrationAnalysisMock } from "../data/mock.js";

const analyzeBodySchema = z.object({
  oldSchema: z.string().min(1).max(12000),
  targetTables: z.array(z.string().min(1)).min(1),
});

export const migrationRouter = Router();

function parseMigrationJson(raw: string): MigrationAnalysisMock | null {
  try {
    const cleaned = raw.replace(/^```json\s*/i, "").replace(/```\s*$/i, "").trim();
    const parsed = JSON.parse(cleaned) as MigrationAnalysisMock;
    if (parsed.sqlScript && Array.isArray(parsed.mapping) && Array.isArray(parsed.unmappedFields)) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

/** POST /api/migration/analyze */
migrationRouter.post("/analyze", async (req, res, next) => {
  try {
    const body = analyzeBodySchema.parse(req.body);
    const systemPrompt = buildMigrationSystemPrompt(body.oldSchema, body.targetTables);

    const raw = await callAI(
      [{ role: "user", content: "Genera el JSON de migración según las instrucciones del sistema." }],
      systemPrompt,
      { maxTokens: 1200 },
    );

    const structured = parseMigrationJson(raw);
    const result = structured ?? {
      ...mockMigrationAnalysis,
      _demo: true,
      _note: raw.startsWith("⚠️") ? raw : "Respuesta IA no parseable; usando mock de demo.",
    };

    res.json({
      ...result,
      timestamp: new Date().toISOString(),
      aiGenerated: true,
    });
  } catch (error) {
    next(error);
  }
});
