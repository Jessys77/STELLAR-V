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

Cambia de perfil desde el selector del header; el sidebar se adapta automáticamente.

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

```bash
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) (redirige a login si no hay sesión).

```bash
npm run build    # producción
npm run preview  # vista previa del build
```

## Integración API (TODO)

Busca comentarios `TODO:` en el código para conectar:

- Autenticación y `RoleGuard`
- Cardex, calificaciones y trámites (estudiante)
- Captura de calificaciones (profesor)
- Migración SQL y rollback (IT)
- Chat IA con streaming SSE

## Diseño

- Paleta neutra `#FAFAFA` / `#0F0F0F`
- Acentos por rol: Estudiante `#3B82F6`, Profesor `#10B981`, IT `#F59E0B`, Aspirante `#8B5CF6`
- Elementos IA marcados con ✨ (`AiBadge`) y tooltip de contexto

## Licencia

Por definir.
