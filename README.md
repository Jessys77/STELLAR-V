# ESTELLAR — Gestor Escolar con IA

Plataforma educativa con soporte multirol, chat de IA integrado y análisis de migración de datos.

## 🚀 Inicio rápido

```bash
# Opción 1: Script automático
.\scripts\START_ESTELLAR.bat

# Opción 2: Manual
npm run dev              # Terminal 1
npm run dev --prefix server  # Terminal 2
```

Luego abre: [http://localhost:5173](http://localhost:5173)

## 📋 Documentación

| Documento | Contenido |
|-----------|----------|
| **[QUICK_REFERENCE.md](./docs/QUICK_REFERENCE.md)** | Comandos y endpoints rápidos |
| **[PROJECT_STATUS.md](./docs/PROJECT_STATUS.md)** | Estado completo del proyecto |
| **[SOLUTION_FINAL.md](./docs/SOLUTION_FINAL.md)** | Solución de conexión frontend-backend |
| **[MIGRATION_SUMMARY.md](./docs/MIGRATION_SUMMARY.md)** | Estado de la migración de datos |
| **[FIX_CONNECTION.md](./docs/FIX_CONNECTION.md)** | Troubleshooting de conexión |

Ver todas: [`/docs`](./docs/)

## 🔑 Credenciales de prueba

| Rol | Email | Contraseña |
|-----|-------|-----------|
| Estudiante | `estudiante@estellar.edu` | `estudiante123` |
| Profesor | `profesor@estellar.edu` | `profesor123` |
| IT | `it@estellar.edu` | `it123` |
| Aspirante | `aspirante@estellar.edu` | `aspirante123` |

## ✨ Características principales

✅ **Chat de IA** — Responde con datos reales del usuario  
✅ **Gestión de roles** — 4 perfiles con rutas protegidas  
✅ **Cardex** — Seguimiento académico completo  
✅ **Migración de datos** — Análisis con IA (ejecución en desarrollo)  
✅ **Dark mode** — Tema claro/oscuro automático  
✅ **Responsive** — Funciona en móvil/tablet/desktop

## 🛠️ Stack técnico

**Frontend:** React 18 + TypeScript + Vite + TailwindCSS  
**Backend:** Express + Groq IA + Zod  
**Estado:** Zustand | **Router:** React Router v7

## 📊 Estado del proyecto

**12/15 características = 80% funcional (MVP)**

- ✅ Chat IA operacional
- ✅ Autenticación simulada
- ✅ Rutas por rol protegidas
- ❌ Base de datos (solo mock)
- ❌ JWT real (solo localStorage)
- ❌ Migración ejecutable

## 🚀 Próximas mejoras

1. BD real (PostgreSQL/MySQL)
2. JWT para autenticación
3. Ejecución de migración
4. Completar pantallas placeholder

## 📞 Soporte

- **Conexión:** Ver [docs/SOLUTION_FINAL.md](./docs/SOLUTION_FINAL.md)
- **Troubleshooting:** Ver [docs/FIX_CONNECTION.md](./docs/FIX_CONNECTION.md)
- **Estado completo:** Ver [docs/PROJECT_STATUS.md](./docs/PROJECT_STATUS.md)

---

**Versión:** 0.1.0 | **Estado:** MVP Funcional | **Última actualización:** 2026-05-18
