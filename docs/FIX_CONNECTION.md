# ⚠️ Solución: El error de conexión

## El problema exacto
Cuando escribes algo en el chat, ves:
```
❌ No pude conectar con el servidor. 
   Verifica que `npm run dev` esté activo en `server/` (puerto 3001)
```

## La razón
El **backend NO está corriendo** en puerto 3001, o **Vite no puede alcanzarlo**.

---

## ✅ Pasos para resolver (3 minutos)

### Paso 1: Cierra todo
Si tienes terminales corriendo, ciérralas todas.

### Paso 2: Abre 2 terminales nuevas

**Terminal 1 (La izquierda):**
```bash
cd C:\Users\edelz\PycharmProjects\ESTELLAR
npm run dev
```

Espera a ver:
```
  VITE v6.4.2  ready in 234 ms
  ➜  Local:   http://localhost:5173/
```

**Terminal 2 (La derecha):**
```bash
cd C:\Users\edelz\PycharmProjects\ESTELLAR
npm run dev --prefix server
```

Espera a ver:
```
✅ API corriendo en puerto 3001
   CORS → http://localhost:5173
   IA   → Groq activo
```

### Paso 3: Verifica la conexión

En el navegador abre:
```
http://localhost:3001/api/health
```

Deberías ver JSON como:
```json
{
  "status": "ok",
  "env": "development",
  "ai": "groq"
}
```

Si ves esto, **está OK**.

### Paso 4: Prueba el app

1. Abre [http://localhost:5173](http://localhost:5173)
2. Inicia sesión
3. Abre el chat (botón ✨ abajo a la derecha)
4. Pregunta: "¿Cuántos créditos me faltan?"

---

## ⚡ Script automático

Si todo esto es muy manual, ejecuta esto en PowerShell en la raíz del proyecto:

```powershell
# Script para limpiar y reiniciar
Get-NetTCPConnection -LocalPort 3001, 5173 -ErrorAction SilentlyContinue | Stop-Process -ErrorAction SilentlyContinue
Start-Sleep 2
cmd /c START_ESTELLAR.bat
```

Esto:
1. Mata cualquier proceso anterior en los puertos
2. Abre dos terminales nuevas automáticamente
3. Inicia frontend y backend

---

## Si eso no funciona

### Opción 1: Cambiar el puerto del backend

Si algo está usando el puerto 3001, puedes cambiar a otro:

**En `server/.env`:**
```env
PORT=3002
```

**Luego en `vite.config.ts` línea 19:**
```typescript
target: "http://localhost:3002",  // Cambiar de 3001 a 3002
```

### Opción 2: Ver los errores exactos

En **Terminal 2** (backend), mira los errores rojo que aparezcan cuando hagas una petición del chat.

Copia esos errores aquí y te ayudo a resolver.

---

## Estado final esperado

Cuando todo está bien:

| Componente | Status |
|-----------|--------|
| Terminal 1 (Frontend) | ✅ `VITE ready` |
| Terminal 2 (Backend) | ✅ `API corriendo en puerto 3001` |
| http://localhost:3001/api/health | ✅ Responde JSON |
| Chat de IA | ✅ Responde preguntas |

Ejecuta: `npm run dev` + `npm run dev --prefix server`

Y la conexión funcionará.

