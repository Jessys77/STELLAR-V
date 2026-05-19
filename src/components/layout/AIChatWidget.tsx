import { AnimatePresence, motion } from "framer-motion";
import { Paperclip, Send, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { AiBadge } from "@/components/shared/AiBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAiContext } from "@/hooks/useAiContext";
import { postChat } from "@/lib/api";
import { useAppStore } from "@/store/useAppStore";
import { useAuthStore } from "@/store/useAuthStore";
import { useLocation } from "react-router-dom";
import type { ChatMessage } from "@/types";
import { cn } from "@/lib/utils";

const quickPrompts = [
  "¿Cuántos créditos me faltan?",
  "Resumen de mi cardex",
  "Próximos trámites pendientes",
  "Explicar estado de migración",
];

export function AIChatWidget() {
  const { pathname } = useLocation();
  const { aiPanelOpen, setAiPanelOpen, chatMessages, addChatMessage, activeRole } = useAppStore();
  const { user } = useAuthStore();
  const { title, hint } = useAiContext();
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const text = input.trim();
    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
      timestamp: new Date(),
    };
    addChatMessage(userMsg);
    setInput("");
    setIsTyping(true);

    try {
      const replyText = await postChat(text, activeRole, pathname, user?.id);
      addChatMessage({
        id: crypto.randomUUID(),
        role: "assistant",
        content: replyText,
        timestamp: new Date(),
        aiGenerated: true,
      });
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : "Error desconocido";
      addChatMessage({
        id: crypto.randomUUID(),
        role: "assistant",
        content: `❌ No pude conectar con el servidor (${errorMsg}). 

Asegúrate de que AMBAS terminales estén corriendo:
1. Terminal 1: npm run dev
2. Terminal 2: npm run dev --prefix server

Ambas deben mostrar mensajes de "✅ ready" o "✅ API corriendo".

Si esto no funciona, abre: http://localhost:3001/api/health en el navegador.`,
        timestamp: new Date(),
        aiGenerated: true,
      });
    } finally {
      setIsTyping(false);
    }
  };

  const panel = (
    <div
      className="flex h-full flex-col border-l border-border bg-card shadow-card"
      role="dialog"
      aria-label="Asistente IA ESTELLAR"
      aria-hidden={!aiPanelOpen}
    >
      <div className="flex items-center justify-between border-b border-border p-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-amber-500" aria-hidden />
          <div>
            <h2 className="text-sm font-semibold">Asistente IA</h2>
            <p className="text-xs text-muted-foreground">{title}</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setAiPanelOpen(false)}
          aria-label="Cerrar asistente"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="border-b border-border bg-muted/40 px-4 py-2 text-xs text-muted-foreground">
        Contexto: {hint}
      </div>

      <div className="flex flex-wrap gap-2 border-b border-border p-3">
        {quickPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            className="rounded-full border border-border bg-background px-3 py-1 text-xs transition hover:scale-105 hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => setInput(prompt)}
          >
            {prompt}
          </button>
        ))}
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {chatMessages.length === 0 && (
          <p className="text-center text-sm text-muted-foreground">
            Pregunta algo sobre la vista actual. El contexto se ajusta automáticamente.
          </p>
        )}
        <AnimatePresence initial={false}>
          {chatMessages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={cn(
                "max-w-[90%] rounded-lg px-3 py-2 text-sm",
                msg.role === "user"
                  ? "ml-auto bg-primary text-primary-foreground"
                  : "bg-muted text-foreground",
              )}
            >
              <div className="flex items-start gap-1">
                {msg.aiGenerated && <AiBadge />}
                <p>{msg.content}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isTyping && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs text-muted-foreground"
            aria-live="polite"
          >
            Escribiendo...
          </motion.p>
        )}
      </div>

      <div className="border-t border-border p-3">
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
        >
          <Button type="button" variant="ghost" size="icon" aria-label="Adjuntar archivo">
            <Paperclip className="h-4 w-4" />
          </Button>
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Escribe tu consulta..."
            aria-label="Mensaje para el asistente"
          />
          <Button type="submit" size="icon" aria-label="Enviar mensaje">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );

  return (
    <>
      <div
        className={cn(
          "hidden shrink-0 overflow-hidden transition-[width] duration-300 lg:block",
          aiPanelOpen ? "w-96" : "w-0",
        )}
      >
        {panel}
      </div>

      <AnimatePresence>
        {aiPanelOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/40 lg:hidden"
              onClick={() => setAiPanelOpen(false)}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30 }}
              className="fixed inset-x-0 bottom-0 z-50 h-[70vh] lg:hidden"
            >
              {panel}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {!aiPanelOpen && (
        <Button
          className="fixed bottom-20 right-4 z-30 h-12 w-12 rounded-full shadow-lg lg:hidden"
          size="icon"
          onClick={() => setAiPanelOpen(true)}
          aria-label="Abrir asistente IA"
        >
          <Sparkles className="h-5 w-5" />
        </Button>
      )}
    </>
  );
}
