@echo off
REM Script para probar la conexión entre Frontend y Backend
REM Ejecutar esto cuando ambas terminales estén corriendo

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║        Test de Conexión - ESTELLAR                         ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

echo [TEST 1] Verificando si el Backend responde en puerto 3001...
curl -s http://localhost:3001/api/health > nul
if %errorlevel% equ 0 (
    echo ✅ Backend OK en http://localhost:3001
    echo Respuesta:
    curl -s http://localhost:3001/api/health
    echo.
) else (
    echo ❌ Backend NO responde en http://localhost:3001
    echo.
    echo Solución:
    echo 1. Abre Terminal 2
    echo 2. Ejecuta: npm run dev --prefix server
    echo 3. Espera el mensaje: "✅ API corriendo en puerto 3001"
    echo.
    pause
    exit /b 1
)

echo.
echo [TEST 2] Verificando si el Frontend responde en puerto 5173...
curl -s http://localhost:5173 > nul
if %errorlevel% equ 0 (
    echo ✅ Frontend OK en http://localhost:5173
) else (
    echo ❌ Frontend NO responde en http://localhost:5173
    echo.
    echo Solución:
    echo 1. Abre Terminal 1
    echo 2. Ejecuta: npm run dev
    echo 3. Espera el mensaje de Vite: "ready in XXX ms"
    echo.
    pause
    exit /b 1
)

echo.
echo [TEST 3] Verificando proxy de Vite...
curl -s http://localhost:5173/api/health > nul
if %errorlevel% equ 0 (
    echo ✅ Proxy de Vite OK
    echo Respuesta desde proxy:
    curl -s http://localhost:5173/api/health
    echo.
) else (
    echo ❌ Proxy de Vite NO funciona
    echo.
    echo Esto significa que Vite no está redireccionando /api al backend
    echo Reinicia ambas terminales y vuelve a intentar
    echo.
    pause
    exit /b 1
)

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║             ✅ TODO ESTÁ CONECTADO                         ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo Ahora puedes:
echo 1. Abre http://localhost:5173 en el navegador
echo 2. Inicia sesión (estudiante@estellar.edu / estudiante123)
echo 3. Abre el chat de IA (botón ✨)
echo 4. Pregunta: "¿Cuántos créditos me faltan?"
echo.
pause

