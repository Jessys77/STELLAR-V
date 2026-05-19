# 🔍 Diagnóstico de Conexión - ESTELLAR

## Checklist rápido

### 1. ¿El Backend está corriendo?
Abre en el navegador:
```
http://localhost:3001/api/health
```

**Debería ver:**
```json
{
  "status": "ok",
  "env": "development",
  "ai": "groq"
}
```

**Si ves error:**
- El backend NO está corriendo
- Abre Terminal 2 y ejecuta: `npm run dev --prefix server`
- Espera a ver el mensaje: `✅ API corriendo en puerto 3001`

---

### 2. ¿El Frontend está corriendo?
Abre en el navegador:
```
http://localhost:5173
```

**Debería cargar ESTELLAR**

**Si ves error:**
- El frontend NO está corriendo
- Abre Terminal 1 y ejecuta: `npm run dev`
- Espera a ver el mensaje de Vite

---

### 3. ¿El proxy está funcionando?
Con AMBAS terminales corriendo, abre en navegador:
```
http://localhost:5173/api/health
```

**Debería ver lo mismo que en http://localhost:3001/api/health**

**Si ves error de conexión:**
- El proxy NO está funcionando
- Problema: El backend no está accesible desde Vite
- Solución: Ve a Terminal 2 y verifica el mensaje de CORS

---

### 4. Revisa los mensajes en las terminales

**Terminal 1 (Frontend) - Busca:**
```
  VITE v6.4.2  ready in XXX ms
  ➜  Local:   http://localhost:5173/
```

**Terminal 2 (Backend) - Busca:**
```
✅ API corriendo en puerto 3001
   CORS → http://localhost:5173
   IA   → Groq activo
```

Si falta alguno de estos mensajes, **el proceso no arrancó correctamente**.

---

## Pasos de solución por error

### Error: "Puerto 3001 ya en uso"
```
Error: listen EADDRINUSE: address already in use :::3001
```

**Solución:**
```bash
# En PowerShell (Como Administrador):
Get-NetTCPConnection -LocalPort 3001 | Stop-Process -Force
```

Luego reinicia Terminal 2.

---

### Error: "Cannot find module 'express'"
```
Error: Cannot find module 'express'
```

**Solución:**
```bash
# En Terminal 2, en carpeta server/:
npm install
```

Luego ejecuta: `npm run dev --prefix server`

---

### Error: "GROQ timeout"
```
Timeout error connecting to Groq API
```

**Esto es normal** si:
- La red es lenta
- Groq está respondiendo lentamente
- Es la primera llamada a Groq

**Solución:** Espera 10-15 segundos e intenta de nuevo.

---

## Test de conexión manual

Si sigues teniendo problemas, abre la **Consola del Navegador** (F12) y ejecuta:

```javascript
// Test 1: Verificar que el proxy de Vite funciona
fetch('/api/health')
  .then(res => res.json())
  .then(data => console.log('✅ Proxy OK:', data))
  .catch(err => console.error('❌ Proxy FAIL:', err));

// Test 2: Verificar conexión directa al backend
fetch('http://localhost:3001/api/health')
  .then(res => res.json())
  .then(data => console.log('✅ Backend directo OK:', data))
  .catch(err => console.error('❌ Backend directo FAIL:', err));

// Test 3: Verificar chat (reemplaza con tu userId real)
fetch('/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    prompt: 'Hola',
    role: 'student',
    currentPath: '/estudiante',
    userId: 'usr-est'
  })
})
  .then(res => res.json())
  .then(data => console.log('✅ Chat OK:', data))
  .catch(err => console.error('❌ Chat FAIL:', err));
```

Copia esto en la consola (F12 > Console) y presiona Enter.

---

## Estado esperado ✅

Si todo está bien:
- [ ] Backend responde en http://localhost:3001/api/health
- [ ] Frontend carga en http://localhost:5173
- [ ] Proxy funciona: http://localhost:5173/api/health devuelve lo mismo
- [ ] Consola muestra `✅ Proxy OK` y `✅ Backend directo OK`
- [ ] Chat responde sin errores

¿Qué ves cuando corres estos tests?

