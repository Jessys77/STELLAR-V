# 📁 Estructura del proyecto ESTELLAR

```
ESTELLAR/
│
├── 📂 docs/                    # Documentación
│   ├── INDEX.md               # Índice de documentación
│   ├── QUICK_REFERENCE.md     # Comandos rápidos
│   ├── PROJECT_STATUS.md      # Estado completo
│   ├── SOLUTION_FINAL.md      # Solución de conexión
│   ├── MIGRATION_SUMMARY.md   # Resumen migración
│   ├── MIGRATION_STATUS.md    # Estado migración detallado
│   ├── FIX_CONNECTION.md      # Troubleshooting
│   ├── DIAGNOSE.md            # Diagnóstico
│   ├── EXECUTION_GUIDE.md     # Guía de ejecución
│   └── CHAT_IA_IMPROVEMENTS.md # Cambios de IA
│
├── 📂 scripts/                # Scripts de ejecución
│   ├── README.md              # Instrucciones
│   ├── START_ESTELLAR.bat     # Inicio automático
│   ├── START.ps1              # Inicio PowerShell
│   ├── START_DEV.bat          # Info de inicio
│   └── TEST_CONNECTION.bat    # Test de conexión
│
├── 📂 src/                    # Frontend (React)
│   ├── 📂 components/         # Componentes React
│   │   ├── cardex/            # CardexView
│   │   ├── guards/            # AuthGuard, RoleGuard
│   │   ├── layout/            # Header, Sidebar, Footer, Chat
│   │   ├── migration/         # MigrationWizard
│   │   ├── shared/            # Componentes comunes
│   │   ├── teacher/           # TeacherMultiCareer
│   │   └── ui/                # shadcn UI primitives
│   │
│   ├── 📂 data/               # Datos mock
│   │   └── mock/              # Datos de demostración
│   │
│   ├── 📂 hooks/              # React hooks
│   ├── 📂 pages/              # Páginas por rol
│   │   ├── estudiante/
│   │   ├── profesor/
│   │   ├── computacion/
│   │   ├── aspirante/
│   │   └── auth/
│   │
│   ├── 📂 store/              # Zustand state
│   ├── 📂 styles/             # CSS global
│   ├── 📂 types/              # TypeScript types
│   ├── 📂 utils/              # Utilidades
│   ├── 📂 lib/                # Librerías (api.ts)
│   ├── App.tsx
│   └── main.tsx
│
├── 📂 server/                 # Backend (Express)
│   ├── 📂 src/
│   │   ├── 📂 routes/         # Rutas API
│   │   │   ├── chat.ts
│   │   │   ├── migration.ts
│   │   │   └── academic.ts
│   │   │
│   │   ├── 📂 ai/             # Servicios IA
│   │   │   └── service.ts     # Groq integration
│   │   │
│   │   ├── 📂 data/           # Datos mock
│   │   │   └── mock.ts
│   │   │
│   │   ├── 📂 middleware/     # Express middleware
│   │   │   └── errorHandler.ts
│   │   │
│   │   ├── 📂 utils/          # Utilidades
│   │   │   └── roles.ts
│   │   │
│   │   └── index.ts           # Entry point
│   │
│   ├── .env                   # Variables de entorno
│   ├── .env.example           # Template de .env
│   ├── tsconfig.json
│   └── package.json
│
├── 📂 public/                 # Archivos estáticos
│
├── 📂 node_modules/           # Dependencias frontend (git ignore)
├── 📂 server/node_modules/    # Dependencias backend (git ignore)
├── 📂 dist/                   # Build frontend (git ignore)
├── 📂 server/dist/            # Build backend (git ignore)
│
├── 📄 .env                    # Env variables (git ignore)
├── 📄 .env.example            # Template de env
├── 📄 .gitignore              # Git ignore rules
├── 📄 .eslintrc.js            # ESLint config
├── 📄 eslint.config.js
│
├── 📄 package.json            # Frontend dependencies
├── 📄 package-lock.json       # Frontend lock file
│
├── 📄 tsconfig.json           # TypeScript config
├── 📄 tsconfig.app.json       # App TS config
├── 📄 tsconfig.node.json      # Node TS config
│
├── 📄 vite.config.ts          # Vite config
├── 📄 tailwind.config.js      # TailwindCSS config
├── 📄 components.json         # shadcn config
│
├── 📄 index.html              # HTML entry point
├── 📄 README.md               # Documentación principal
│
└── 📄 .git/                   # Git repository
```

## 📋 Leyenda

| Símbolo | Significado |
|---------|-----------|
| 📂 | Carpeta |
| 📄 | Archivo |
| (git ignore) | No se sube a GitHub |

## 🎯 Cómo navegar

### Para desarrolladores
- Cambios de UI: `src/components/`
- Lógica: `src/pages/` o `src/store/`
- Rutas API: `server/src/routes/`

### Para operaciones
- Iniciar proyecto: Ver `scripts/`
- Entender estado: Ver `docs/`
- Troubleshooting: `docs/FIX_CONNECTION.md`

### Para documentación
- Rápida: `README.md`
- Detallada: `docs/INDEX.md`

## 🧹 Limpieza

Los siguientes no se suben a GitHub (en `.gitignore`):
- `node_modules/` — Se regenera con `npm install`
- `dist/` — Se regenera con `npm run build`
- `.env` — No subir claves

---

**Última actualización:** 2026-05-18

