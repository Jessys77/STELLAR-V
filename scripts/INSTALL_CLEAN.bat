@echo off
REM Script para limpiar e instalar dependencias del proyecto STELLAR

echo ========================================
echo 🧹 Limpiar instancias previas...
echo ========================================

if exist "./node_modules" (
    echo Eliminando node_modules de raíz...
    rmdir /s /q node_modules
)

if exist "./server/node_modules" (
    echo Eliminando node_modules de server...
    rmdir /s /q server\node_modules
)

echo.
echo ========================================
echo 📦 Instalando dependencias...
echo ========================================

echo.
echo → Instalando dependencias de raíz...
call npm install

echo.
echo → Instalando dependencias de servidor...
call npm install --prefix server

echo.
echo ========================================
echo ✅ Instalación completada!
echo ========================================
echo.
echo Próximos pasos:
echo.
echo 1. Crear .env en /server (copiar de .env.example)
echo    ^> copy server\.env.example server\.env
echo.
echo 2. Iniciar desarrollo:
echo    → Terminal 1: npm run dev
echo    → Terminal 2: npm run dev:server
echo.
pause

