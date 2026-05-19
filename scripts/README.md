# 🚀 Scripts de ejecución

Elige el script según tu necesidad.

## Scripts disponibles

### `START_ESTELLAR.bat` (Windows Recomendado)
- Abre 2 terminales automáticamente
- Inicia frontend (Terminal 1)
- Inicia backend (Terminal 2)
- Más simple, no requiere PowerShell

**Uso:**
```bash
.\scripts\START_ESTELLAR.bat
```

### `START.ps1` (Windows PowerShell)
- Más robusto que .bat
- Limpia procesos previos
- Verifica que estés en la carpeta correcta
- Requiere PowerShell

**Uso:**
```bash
.\scripts\START.ps1
```

### `START_DEV.bat` (Windows - Info)
- Solo muestra instrucciones
- No inicia nada automáticamente
- Útil para referencia

### `TEST_CONNECTION.bat` (Windows)
- Verifica que todo esté conectado
- Testa frontend, backend, y proxy
- Úsalo si algo no funciona

**Uso:**
```bash
.\scripts\TEST_CONNECTION.bat
```

---

## ¿Cuál usar?

| Situación | Script |
|-----------|--------|
| Primera vez | `START_ESTELLAR.bat` |
| PowerShell disponible | `START.ps1` |
| Verificar conexión | `TEST_CONNECTION.bat` |
| Referencia | `START_DEV.bat` |

---

## Si los scripts fallan

Ejecuta manualmente:
```bash
# Terminal 1
npm run dev

# Terminal 2
npm run dev --prefix server
```

Luego abre: http://localhost:5173

---

**Última actualización:** 2026-05-18

