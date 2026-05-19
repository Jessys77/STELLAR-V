# ESTELLAR

Gestor escolar con IA integrada — frontend autónomo, minimalista y responsive.

## Stack

- React 18 + TypeScript + Vite
- React Router DOM
- Tailwind CSS 4 (modo claro/oscuro automático vía `prefers-color-scheme` + toggle)
- shadcn/ui (componentes copiables en `src/components/ui`)
- lucide-react · framer-motion · @tremor/react · Zustand

## Estructura

```
ESTELLAR/
├── server/                  # API Express + IA (Groq/OpenAI)
│   └── src/
│       ├── ai/service.ts
│       ├── routes/
│       ├── middleware/
│       └── index.ts
├── public/
├── src/
│   ├── components/
│   │   ├── cardex/          # CardexView
│   │   ├── guards/          # RoleGuard
│   │   ├── layout/          # AppLayout, Header, Sidebar, Footer, AIChatWidget
│   │   ├── migration/       # MigrationWizard (5 pasos)
│   │   ├── shared/          # AiBadge, PageHeader
│   │   ├── teacher/         # TeacherMultiCareer
│   │   └── ui/              # shadcn-style primitives
│   ├── data/mock/           # Datos de prueba
│   ├── hooks/               # useTheme, useAiContext
│   ├── pages/
│   │   ├── estudiante/
│   │   ├── profesor/
│   │   ├── computacion/
│   │   └── aspirante/
│   ├── store/               # Zustand (tema, rol, IA, carrera)
│   ├── styles/globals.css
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
├── tailwind.config.js
├── components.json
└── package.json
```

## Rutas por perfil

| Perfil | Base | Vistas destacadas |
|--------|------|-------------------|
| Estudiante | `/estudiante` | Cardex, calificaciones, horario |
| Profesor | `/profesor` | Materias/grupos, agenda, reportes |
| IT | `/computacion` | Migración (wizard), usuarios, logs |
| Aspirante | `/aspirante` | Documentos, estado, simulador |

Cada usuario accede solo a su perfil tras iniciar sesión.

## Login (simulado)

Ruta: `/login`. La sesión se guarda en `localStorage` (Zustand persist).

| Rol | Correo | Contraseña |
|-----|--------|------------|
| Estudiante | `estudiante@estellar.edu` | `estudiante123` |
| Profesor | `profesor@estellar.edu` | `profesor123` |
| IT | `it@estellar.edu` | `it123` |
| Aspirante | `aspirante@estellar.edu` | `aspirante123` |

En la pantalla de login puedes autocompletar con los botones de cuenta de prueba.

## Ejecutar

**Frontend**

```bash
npm install
npm run dev
```

**API** (otra terminal)

```bash
cd server
cp .env.example .env   # añade GROQ_API_KEY u OPENAI_API_KEY
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173). Vite hace proxy de `/api` → `http://localhost:3001`.

```bash
npm run build          # frontend producción
npm run build:server   # compilar API
```

## API (`server/`) — MVP demo

| Método | Ruta | Body / respuesta |
|--------|------|------------------|
| GET | `/api/health` | `{ status, ai: groq \| mock }` |
| POST | `/api/chat` | `{ prompt, role, currentPath }` → `{ response, timestamp }` |
| POST | `/api/migration/analyze` | `{ oldSchema, targetTables }` → JSON con `sqlScript`, `mapping`, `unmappedFields` |
| GET | `/api/academic/cardex/:studentId` | Cardex mock (`usr-est`) |
| GET | `/api/academic/teacher/:id` | Docente mock (`usr-prof`) |

**Frontend `.env`:** copia `.env.example` → `.env` con `VITE_API_URL=http://localhost:3001`.

Sin `GROQ_API_KEY` en `server/.env`, la IA devuelve fallback o mock de migración.

**Test curl:**
```bash
curl -X POST http://localhost:3001/api/chat -H "Content-Type: application/json" -d "{\"prompt\":\"¿Cómo va mi avance?\",\"role\":\"student\",\"currentPath\":\"/estudiante/cardex\"}"
```

## Integración pendiente

- JWT en rutas protegidas
- Base de datos real (cardex, migración, usuarios)
- Streaming SSE en chat

## Diseño

- Paleta neutra `#FAFAFA` / `#0F0F0F`
- Acentos por rol: Estudiante `#3B82F6`, Profesor `#10B981`, IT `#F59E0B`, Aspirante `#8B5CF6`
- Elementos IA marcados con ✨ (`AiBadge`) y tooltip de contexto

## Licencia

Por definir.
