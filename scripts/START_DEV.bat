@echo off
cd /d "%~dp0"
echo === Iniciando ESTELLAR ===
echo.
echo Terminal 1: npm run dev (Frontend en http://localhost:5173)
echo Terminal 2: npm run dev --prefix server (Backend en http://localhost:3001)
echo.
echo Para probar, abre en dos terminales:
echo   Terminal 1: npm run dev
echo   Terminal 2: npm run dev --prefix server
echo.
pause

