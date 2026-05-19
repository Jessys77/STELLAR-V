@echo off
REM Script para iniciar ESTELLAR en desarrollo
REM Debe ejecutarse desde la raíz del proyecto

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║           ESTELLAR — Iniciando en desarrollo             ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo Este script abrirá dos terminales: Frontend y Backend
echo.
echo Frontend: http://localhost:5173
echo Backend:  http://localhost:3001
echo.

REM Abre Terminal 1: Frontend
echo Abriendo Terminal 1 - Frontend...
start "ESTELLAR Frontend" cmd /k "npm run dev"

REM Espera un poco
timeout /t 2 /nobreak

REM Abre Terminal 2: Backend
echo Abriendo Terminal 2 - Backend...
start "ESTELLAR Backend" cmd /k "npm run dev --prefix server"

echo.
echo Ambas terminales están corriendo.
echo Espera 5-10 segundos a que carguen completamente.
echo.
pause

