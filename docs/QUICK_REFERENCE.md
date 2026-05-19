# 🎯 Referencia Rápida - ESTELLAR

## La fórmula mágica (Cópiala)

```bash
# Terminal 1
npm run dev

# Terminal 2 (en otra ventana)
npm run dev --prefix server
```

**Luego abre:** http://localhost:5173

---

## Los 3 archivos de ayuda

1. **FIX_CONNECTION.md** — Si el chat no funciona (conectividad)
2. **DIAGNOSE.md** — Tests manuales para verificar cada componente
3. **EXECUTION_GUIDE.md** — Guía completa con ejemplos

---

## Checklist antes de reportar un error

- [ ] Terminal 1 muestra: `VITE v6.4.2 ready`
- [ ] Terminal 2 muestra: `✅ API corriendo en puerto 3001`
- [ ] Abres http://localhost:5173 en navegador
- [ ] Inician sesión con: `estudiante@estellar.edu` / `estudiante123`
- [ ] Ves el botón ✨ de IA abajo a la derecha
- [ ] Pregunta: "¿Cuántos créditos me faltan?"

Si todo eso está hecho y aún falla, el error es específico.

---

## Comandos útiles

```bash
# Frontend dev
npm run dev

# Backend dev
npm run dev --prefix server

# Build frontend
npm run build

# Build backend
npm run build --prefix server

# Test backend directamente
curl http://localhost:3001/api/health

# Ver logs del backend (Terminal 2 en la que está corriendo)
# Aparecen automáticamente
```

---

## Estructura del proyecto

```
ESTELLAR/
├── src/                    # Frontend (React + TypeScript)
│   ├── components/         # UI, guardias, layouts
│   ├── pages/              # Páginas por rol
│   ├── store/              # Zustand (estado)
│   └── lib/api.ts          # Cliente HTTP → /api
│
├── server/                 # Backend (Express + TypeScript)
│   ├── src/
│   │   ├── routes/         # /api/chat, /api/migration, etc
│   │   ├── ai/service.ts   # Groq IA
│   │   └── index.ts        # Express server
│   └── .env                # GROQ_API_KEY (tu clave)
│
└── .env                    # VITE_API_URL (vacío = usa proxy)
```

---

## Roles de prueba

| Rol | Email | Contraseña |
|-----|-------|-----------|
| Estudiante | `estudiante@estellar.edu` | `estudiante123` |
| Profesor | `profesor@estellar.edu` | `profesor123` |
| IT/Cómputo | `it@estellar.edu` | `it123` |
| Aspirante | `aspirante@estellar.edu` | `aspirante123` |

---

## Endpoints de prueba

```bash
# Health check
GET http://localhost:3001/api/health

# Chat (con IA)
POST http://localhost:3001/api/chat
{
  "prompt": "¿Cuántos créditos me faltan?",
  "role": "student",
  "currentPath": "/estudiante",
  "userId": "usr-est"
}

# Cardex
GET http://localhost:3001/api/academic/cardex/usr-est

# Docente
GET http://localhost:3001/api/academic/teacher/usr-prof

# Migración (análisis de IA)
POST http://localhost:3001/api/migration/analyze
{
  "oldSchema": "CREATE TABLE alumnos...",
  "targetTables": ["students", "courses"]
}
```

---

## Atajos útiles

- **F12** en navegador → Consola para tests de fetch
- **Alt+Tab** para cambiar entre terminales
- **Ctrl+C** en terminal para detener proceso
- **npm install** si falta algún módulo

---

## Resumen: La clave está en DOS TERMINALES

Sin las dos terminales, no funciona. Con las dos, todo funciona.

```
Terminal 1: npm run dev
Terminal 2: npm run dev --prefix server
Resultado:  ✅ Funciona todo
```

