# 🚀 Guía de Ejecución - ESTELLAR

## El problema anterior
Cuando intentabas usar el chat de IA, veías:
```
❌ No pude conectar con el servidor. 
   Verifica que `npm run dev` esté activo en `server/` (puerto 3001)
```

## La solución: DOS terminales abiertas

El proyecto necesita **DOS procesos corriendo simultáneamente**:

### Opción 1: Automática (Windows)
Simplemente ejecuta en la raíz del proyecto:
```bash
START_ESTELLAR.bat
```

Se abrirán dos terminales automáticamente.

---

### Opción 2: Manual (Recomendado para control)

**Terminal 1 — Frontend (Vite Dev Server)**
```bash
npm run dev
```
Accede en: [http://localhost:5173](http://localhost:5173)

**Terminal 2 — Backend (Express API)**
```bash
npm run dev --prefix server
```
Accede en: [http://localhost:3001](http://localhost:3001)

---

## Verificar que todo está bien

### 1. Frontend arrancó
```
  VITE v6.4.2  ready in 234 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### 2. Backend arrancó
```
✅ API corriendo en puerto 3001
   CORS → http://localhost:5173
   IA   → Groq activo
```

### 3. Test de conexión
En el navegador, abre: [http://localhost:3001/api/health](http://localhost:3001/api/health)

Deberías ver:
```json
{
  "status": "ok",
  "env": "development",
  "ai": "groq"
}
```

---

## Flujo de desarrollo

1. **Frontend → Vite** (puerto 5173)
   - Recibe tus solicitudes en el navegador
   - Hace proxy de `/api` → backend

2. **Vite proxy** (automático)
   - Redirecciona `http://localhost:5173/api/*` 
   - A `http://localhost:3001/api/*`

3. **Backend → Express** (puerto 3001)
   - Procesa `/api/chat`, `/api/migration`, etc.
   - Conecta con Groq para IA

---

## Si algo no funciona

### "No pude conectar con el servidor"
- ✅ Verifica que ambas terminales estén corriendo
- ✅ Comprueba que ves los mensajes de "✅ API corriendo"
- ✅ Reinicia ambas terminales

### "GROQ timeout"
- Es normal si la red es lenta
- Espera 10-15 segundos y reintentas

### Puerto 3001 ya en uso
```bash
# En Windows PowerShell:
Get-NetTCPConnection -LocalPort 3001 | Stop-Process

# O simplemente cambia el puerto en server/.env
# PORT=3002
```

---

## Estado de configuración ✅

- ✅ Frontend configurado para usar proxy automático
- ✅ Backend configurado para CORS correcto
- ✅ Variables de entorno correctas
- ✅ Groq API key configurada
- ✅ Scripts de inicio creados

Simplemente **abre dos terminales y ejecuta**:
```bash
Terminal 1: npm run dev
Terminal 2: npm run dev --prefix server
```

¡Listo! 🎉

