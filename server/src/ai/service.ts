import Groq from "groq-sdk";

export type AiMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

const FALLBACK = "⚠️ Servicio de IA no disponible en este momento.";

export interface CallAIOptions {
  maxTokens?: number;
}

/**
 * Proxy seguro Groq — temperature 0.2 para respuestas estables en demo.
 * Sin GROQ_API_KEY devuelve fallback (no expone la clave al frontend).
 */
export async function callAI(
  messages: Array<{ role: string; content: string }>,
  systemContext?: string,
  options?: CallAIOptions,
): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY?.trim();
  if (!apiKey) {
    return FALLBACK;
  }

  try {
    const groq = new Groq({ apiKey });
    const chatMessages: AiMessage[] = [];

    if (systemContext) {
      chatMessages.push({ role: "system", content: systemContext });
    }

    for (const m of messages) {
      const role =
        m.role === "system" || m.role === "user" || m.role === "assistant"
          ? m.role
          : "user";
      chatMessages.push({ role, content: m.content });
    }

    const completion = await groq.chat.completions.create({
      model: process.env.GROQ_MODEL ?? "llama-3.3-70b-versatile",
      messages: chatMessages,
      temperature: 0.2,
      max_tokens: options?.maxTokens ?? 400,
    });

    const text = completion.choices[0]?.message?.content?.trim();
    return text && text.length > 0 ? text : FALLBACK;
  } catch (error) {
    console.error("[Groq]", error);
    return FALLBACK;
  }
}

export function buildChatSystemPrompt(role: string, currentPath: string, userContext?: string): string {
  return `Eres Stella, la asistente virtual inteligente de ESTELLAR. 
Tu rol es apoyar al usuario (que es ${role}) desde la vista: ${currentPath}.
Responde en 1-2 frases en español, texto plano sin markdown.
${userContext ? `\n${userContext}` : ""}
Si el usuario pregunta sobre su información académica, responde basándote en sus datos.
Si no tienes datos disponibles, sugiere revisar la sección correspondiente.
No inventes datos numéricos específicos que no tengas.
Habla en primera persona como Stella, ej: "Soy Stella, tu asistente..." o "Como Stella, te ayudo con...".`;
}

export function buildMigrationSystemPrompt(oldSchema: string, targetTables: string[]): string {
  return `Analiza este esquema SQL antiguo:
${oldSchema}

Tablas destino: ${targetTables.join(", ")}.

Genera SOLO un JSON válido (sin markdown) con claves:
- sqlScript (string): script CREATE/INSERT de ejemplo
- mapping (array): { oldColumn, newTable, newColumn, confidence } donde confidence es 0-1
- unmappedFields (array de strings)

No agregues texto fuera del JSON.`;
}
