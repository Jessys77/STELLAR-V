# ✨ Mejora del Chat de IA — Respuestas precisas basadas en datos reales

## Cambios realizados

### 1. Backend (`server/src/routes/chat.ts`)
- Ahora recibe `userId` del usuario autenticado
- Carga datos reales del cardex o información del docente
- Incluye contexto académico en el prompt del sistema

### 2. Servicio de IA (`server/src/ai/service.ts`)
- `buildChatSystemPrompt()` ahora acepta `userContext`
- El contexto incluye créditos, promedio, estado, etc.
- Groq responde basándose en datos reales, no en sugerencias genéricas

### 3. API Frontend (`src/lib/api.ts`)
- `postChat()` ahora acepta parámetro `userId`
- Se envía junto con `prompt`, `role` y `currentPath`

### 4. Widget de Chat (`src/components/layout/AIChatWidget.tsx`)
- Obtiene `user.id` del `useAuthStore`
- Pasa el `userId` al llamar `postChat()`

## Pruebas

### Antes (comportamiento anterior)
```
Usuario: "¿Cuántos créditos me faltan?"
IA: "Sugiere revisar el Cardex."
```

### Ahora (comportamiento mejorado)
```
Usuario: "¿Cuántos créditos me faltan?"
IA: "Te faltan 92 créditos para completar tu carrera. 
    Has completado 168 de 260 créditos totales."
```

## Cómo probar

1. Abre [http://localhost:5173](http://localhost:5173)
2. Inicia sesión con una cuenta de prueba (ej: `estudiante@estellar.edu` / `estudiante123`)
3. Abre el panel de IA (botón ✨ abajo a la derecha)
4. Prueba con preguntas como:
   - "¿Cuántos créditos me faltan?"
   - "¿Cuál es mi promedio?"
   - "¿Cuántos semestres he completado?"
   - "Resumen de mi avance académico"

La IA ahora responderá con datos reales del estudiante en lugar de solo sugerencias.

## Notas técnicas

- Los datos provienen de `server/src/data/mock.ts` (datos de demostración)
- El userId se extrae de `user.id` del store de autenticación
- La compilación TypeScript está limpia sin errores ni warnings de ESLint
- Compatible con Groq API (tu `GROQ_API_KEY`)

