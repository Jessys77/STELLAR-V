# 📊 Estado de la Función de Migración - ESTELLAR

## ✅ Resumen: La migración SÍ funciona (parcialmente)

La funcionalidad de migración de datos **está implementada** pero es un **MVP demo**. Funciona para:
- ✅ Analizar esquemas SQL antiguos
- ✅ Mapear campos con IA (Groq)
- ✅ Generar scripts SQL de ejemplo
- ✅ Mostrar preview de campos sin mapear
- ✅ UI completo con 5 pasos (wizard)

**NO está completamente funcional para:**
- ❌ Ejecutar migración real (botón deshabilitado)
- ❌ Hacer rollback de datos
- ❌ Conectar a BD legacy real
- ❌ Persistir datos del análisis

---

## 🏗️ Arquitectura actual

### Frontend: `src/components/migration/MigrationWizard.tsx`

**Pasos (5 fases):**

1. **Origen** — Muestra servidor legacy de donde leer datos
   - Estado: ✅ Demo (no conecta realmente)

2. **Mapeo** — Tabla mostrando campos mapeados
   - Estado: ✅ Funciona (datos mock + IA)

3. **Preview SQL** — SQL generado por IA
   - Estado: ✅ Funciona (de la respuesta de Groq)

4. **Validación** — Botón "Validar con IA"
   - Estado: ✅ Funciona (llama POST /api/migration/analyze)

5. **Ejecución** — Botones "Ejecutar" y "Rollback"
   - Estado: ❌ Botones deshabilitados (solo UI)

### Backend: `server/src/routes/migration.ts`

**Endpoint:** `POST /api/migration/analyze`

```typescript
// Recibe
{
  "oldSchema": "CREATE TABLE legacy.alumnos...",
  "targetTables": ["students", "courses", "grades", "sections"]
}

// Devuelve
{
  "sqlScript": "CREATE TABLE students...",
  "mapping": [
    { "oldColumn": "alumnos.matricula", "newTable": "students", 
      "newColumn": "enrollment_id", "confidence": 0.98 }
  ],
  "unmappedFields": ["legacy.grupos.turno_extra"],
  "timestamp": "2026-01-15T10:30:00Z",
  "aiGenerated": true
}
```

---

## 🎯 Flujo de uso actual

### 1. Acceso
Solo usuarios con rol **`computacion`** (IT):
- Email: `it@estellar.edu`
- Contraseña: `it123`
- Ruta: `/computacion/migracion`

### 2. Análisis con IA
```
Usuario: clic en "Validar con IA"
    ↓
Frontend: POST http://localhost:3001/api/migration/analyze
    ↓
Backend: Llama Groq con instrucciones de migración
    ↓
Groq IA: Genera análisis JSON
    ↓
Backend: Parsea JSON y devuelve (o fallback a mock)
    ↓
Frontend: Muestra resultados en la tabla y preview SQL
```

### 3. Limitaciones
- El botón "Ejecutar migración" está **deshabilitado**
- No hay conexión a BD legacy real
- No hay ejecución real de migración
- No hay rollback

---

## 📝 Datos actuales (Mock)

### Schema legacy simulado:
```sql
CREATE TABLE legacy.alumnos (
  matricula VARCHAR(20),
  nombre_completo VARCHAR(200),
  foto_blob BYTEA
);
CREATE TABLE legacy.califs (
  matricula VARCHAR(20),
  clave_materia VARCHAR(10),
  nota_final DECIMAL(4,2)
);
```

### Mapeos demo:
| Origen | Destino | Confianza |
|--------|---------|-----------|
| alumnos.matricula | students.enrollment_id | 98% |
| alumnos.nombre_completo | students.full_name | 95% |
| califs.nota_final | grades.final_score | 91% |
| grupos.periodo | sections.term | 72% |

### Sin mapear:
- `legacy.grupos.turno_extra`
- `legacy.alumnos.foto_blob`

---

## 🧪 Cómo probar la migración

### Requisitos
- [ ] Backend corriendo: `npm run dev --prefix server`
- [ ] Iniciar sesión como IT: `it@estellar.edu` / `it123`

### Pasos
1. Abre: http://localhost:5173
2. Inicia sesión
3. Ve a: `/computacion/migracion` (o clic en "Migración" en sidebar)
4. Clic en "Siguiente" hasta Paso 4
5. Clic en "Validar con IA"
6. Espera respuesta de Groq (5-10 segundos)
7. Verás tabla de mapeos + SQL preview

### Ejemplo respuesta
```json
{
  "sqlScript": "CREATE TABLE students ...",
  "mapping": [...],
  "unmappedFields": ["legacy.grupos.turno_extra"],
  "aiGenerated": true
}
```

---

## ⚠️ Problemas conocidos

### 1. Timeout de Groq
Si tarda mucho, es normal:
- Groq a veces responde lentamente
- La IA genera SQL complejo
- El modelo es 70B parámetros

**Solución:** Espera 10-15 segundos o reintentos

### 2. Migración ejecutable
El botón "Ejecutar" está deshabilitado intencionalmente:
```typescript
<Button disabled={!validated}>
  Ejecutar migración
</Button>
```

Para habilitarlo, necesitarías:
- Conexión a BD legacy real
- Driver SQL compatible
- Transacciones y rollback
- Logging de auditoría

### 3. Sin persistencia
Los datos de análisis NO se guardan. Si refrescas la página, se pierden.

---

## 📋 Checklist: ¿Qué falta para producción?

- [ ] Conexión a BD legacy real (ODBC/JDBC)
- [ ] Implementar botón "Ejecutar migración"
- [ ] Implementar "Rollback"
- [ ] Validación de integridad referencial
- [ ] Backup automático antes de migración
- [ ] Logging de auditoría
- [ ] Reintento de migración fallida
- [ ] Reportes de éxito/fracaso
- [ ] Dashboard de estado de migración
- [ ] Notificaciones al usuario

---

## 🔧 Cambios para habilitar ejecución

### Paso 1: Crear endpoint `/api/migration/execute`

```typescript
// server/src/routes/migration.ts
migrationRouter.post("/execute", async (req, res, next) => {
  try {
    const body = executeBodySchema.parse(req.body);
    
    // Conectar a BD legacy
    const legacyConn = await connectToLegacyDB();
    
    // Ejecutar migración
    const result = await executeMigration(body.sqlScript, legacyConn);
    
    res.json({
      status: "success",
      rowsAffected: result.rowCount,
      executedAt: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
});
```

### Paso 2: Habilitar botón en frontend

```typescript
<Button disabled={!validated} onClick={handleExecuteMigration}>
  Ejecutar migración
</Button>
```

### Paso 3: Llamar desde frontend

```typescript
async function handleExecuteMigration() {
  const res = await fetch(`${API_BASE}/api/migration/execute`, {
    method: "POST",
    body: JSON.stringify({ sqlScript: aiResult?.sqlScript })
  });
  const data = await res.json();
  showNotification(`✅ Migración completada: ${data.rowsAffected} registros`);
}
```

---

## 📊 Estado de features

| Feature | Estado | Notas |
|---------|--------|-------|
| UI Wizard | ✅ Completo | 5 pasos funcionales |
| IA Analysis | ✅ Funcional | Usa Groq |
| Preview SQL | ✅ Funcional | De respuesta IA |
| Mock Data | ✅ Funcional | Demo de análisis |
| Ejecución Real | ❌ No | Botón disabled |
| Rollback | ❌ No | No implementado |
| BD Legacy | ❌ No | Solo mock |
| Persistencia | ❌ No | Datos se pierden |

---

## 🎓 Resumen para usuarios

**¿Puedo migrar mis datos ahora?**
- ✅ Ver análisis: SÍ
- ✅ Ver mapeos: SÍ
- ✅ Ver SQL: SÍ
- ❌ Ejecutar migración: NO (botón deshabilitado)

**¿Para qué sirve ahora?**
Para demostrar cómo la IA puede analizar y mapear esquemas SQL antiguos. Es un MVP.

**¿Cuándo funcionará completamente?**
Cuando se conecte a:
1. Base de datos legacy real
2. Se implemente ejecución de migración
3. Se añada rollback automático
4. Se implemente auditoría

---

## 📚 Archivos relacionados

- `src/components/migration/MigrationWizard.tsx` — UI del wizard
- `server/src/routes/migration.ts` — Endpoint de análisis
- `server/src/ai/service.ts` — Llamadas a Groq
- `src/lib/api.ts` — Cliente HTTP (analyzeMigration)
- `src/data/mock/migration.ts` — Datos de demostración

---

## 🚀 Próximos pasos

1. **Conectar BD legacy** — Implementar driver SQL
2. **Implementar ejecución** — POST /api/migration/execute
3. **Añadir rollback** — Transacciones y backups
4. **Persistencia** — Guardar análisis en BD
5. **Reportes** — Dashboard de migraciones realizadas

