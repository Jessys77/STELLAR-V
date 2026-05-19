# 🎯 STELLAR - Versión con Datos Simulados

Este proyecto ahora funciona **100% con datos simulados** sin necesidad de una base de datos real.

## 🚀 Inicio Rápido

### 1️⃣ Preparación inicial

```bash
# En la raíz del proyecto
npm install

# En la carpeta server
npm install --prefix server
```

### 2️⃣ Configurar variables de entorno

```bash
# Opción 1: Copiar archivo de ejemplo
cp server/.env.example server/.env

# Opción 2: Crear manualmente
# Agregar solo lo necesario (GROQ_API_KEY es opcional):
echo PORT=3001 >> server/.env
echo NODE_ENV=development >> server/.env
```

### 3️⃣ Ejecutar servidor y cliente

**Terminal 1 - Frontend:**
```bash
npm run dev
```
→ Abrirá http://localhost:5173

**Terminal 2 - Server API:**
```bash
npm run dev:server
```
→ API en http://localhost:3001

### 4️⃣ Acceder al sistema

**Usuarios de prueba (datos simulados):**

| Rol | Email | Contraseña |
|-----|-------|-----------|
| Estudiante | `estudiante@estellar.edu` | `estudiante123` |
| Profesor | `profesor@estellar.edu` | `profesor123` |
| IT/Admin | `it@estellar.edu` | `it123` |
| Aspirante | `aspirante@estellar.edu` | `aspirante123` |

---

## 📊 Datos Disponibles

### Estudiante: `usr-est`
- **Nombre:** María González
- **Créditos:** 168/260
- **GPA:** 8.7
- **Estado:** Activo
- **Semestres:** 4 con materias en progreso

### Profesor: `usr-prof`
- **Nombre:** Dr. Carlos Mendoza
- **Asignaturas:** 3
- **Estudiantes:** ~95 total

### Análisis de Migración (Demo)
- **Tablas legacy:** `alumnos`, `califs`, `grupos`
- **Tablas destino:** `students`, `grades`, `sections`
- **Confianza:** 72-98%

---

## 🤖 IA (Groq) - Opcional

Si tienes una API key de Groq, obtdrás respuestas reales de IA:

1. Obtén una clave en [console.groq.com](https://console.groq.com)
2. Agregala a `server/.env`:
   ```
   GROQ_API_KEY=tu_clave_aqui
   ```
3. Reinicia el servidor

**Sin GROQ_API_KEY:** Solo recibiras mensaje de fallback, pero la app funciona normalmente.

---

## 📂 Estructura de Datos

```
server/src/data/mock.ts
├── cardexByStudentId    # Historial académico
├── teacherById          # Datos docentes
└── mockMigrationAnalysis# Análisis SQL demo
```

---

## 🧹 Cambios Realizados

Se eliminó completamente Prisma y PostgreSQL:
- ❌ `/prisma/` (carpeta)
- ❌ Todas las migraciones
- ❌ Dependencias: `@prisma/client`, `prisma`
- ❌ Scripts: `db:*`

Ver detalles en: `docs/CLEANUP_DATABASE.md`

---

## 🔌 Endpoints API

### Chat IA
```
POST /api/chat
Content-Type: application/json

{
  "prompt": "¿Cuántos créditos me faltan?",
  "role": "student",
  "currentPath": "/estudiante/dashboard",
  "userId": "usr-est"
}
```

### Academic Data
```
GET /api/academic/cardex/usr-est
GET /api/academic/teacher/usr-prof
```

### Migration Analysis
```
POST /api/migration/analyze
Content-Type: application/json

{
  "oldSchema": "CREATE TABLE alumnos...",
  "targetTables": ["students", "grades"]
}
```

---

## 🛠️ Troubleshooting

### Error: "VITE_API_URL no configurado"
→ Asegúrate que el servidor está corriendo en puerto 3001

### Error: "Cardex no encontrado"
→ Usa `usr-est` como `userId` (es el único disponible en mock)

### Error: "Prisma no encontrado"
→ Ejecuta: `npm install && npm install --prefix server`

---

## 📝 Licencia

Proyecto educativo - STELLA v1.0

