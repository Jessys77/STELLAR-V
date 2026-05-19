#!/usr/bin/env pwsh
# Script para iniciar ESTELLAR de forma robusta

Write-Host ""
Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║        🚀 ESTELLAR - Iniciando Sistema Completo           ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Matar procesos previos si existen
Write-Host "🧹 Limpiando procesos previos..." -ForegroundColor Yellow
$processes = Get-Process -Name "node" -ErrorAction SilentlyContinue
if ($processes) {
    $processes | Stop-Process -Force -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 2
}

Write-Host "✅ Limpio" -ForegroundColor Green
Write-Host ""

# Verificar que estamos en la carpeta correcta
if (-not (Test-Path "package.json")) {
    Write-Host "❌ Error: Debe ejecutar este script desde la raíz de ESTELLAR" -ForegroundColor Red
    Write-Host "Uso: cd C:\Users\edelz\PycharmProjects\ESTELLAR" -ForegroundColor Yellow
    Read-Host "Presiona Enter para salir"
    exit 1
}

Write-Host "📦 Iniciando servidores..." -ForegroundColor Cyan
Write-Host ""

# Terminal 1: Frontend
Write-Host "🎨 Terminal 1 - Frontend (Vite dev server)" -ForegroundColor Magenta
Write-Host "   Comando: npm run dev" -ForegroundColor Gray
Write-Host "   Esperado: 'VITE vX.X.X ready in XXXms'" -ForegroundColor Gray
Write-Host "   URL: http://localhost:5173" -ForegroundColor Gray
Write-Host ""

$frontendProcess = Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev" -PassThru
Write-Host "✅ Iniciado (PID: $($frontendProcess.Id))" -ForegroundColor Green
Write-Host ""

# Esperar un poco
Start-Sleep -Seconds 3

# Terminal 2: Backend
Write-Host "🔧 Terminal 2 - Backend (Express + Groq)" -ForegroundColor Magenta
Write-Host "   Comando: npm run dev --prefix server" -ForegroundColor Gray
Write-Host "   Esperado: '✅ API corriendo en puerto 3001'" -ForegroundColor Gray
Write-Host "   URL: http://localhost:3001/api/health" -ForegroundColor Gray
Write-Host ""

$backendProcess = Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev --prefix server" -PassThru
Write-Host "✅ Iniciado (PID: $($backendProcess.Id))" -ForegroundColor Green
Write-Host ""

Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║  ✅ Ambos servidores están iniciando...                   ║" -ForegroundColor Green
Write-Host "║                                                            ║" -ForegroundColor Green
Write-Host "║  Espera 5-10 segundos a que ambos carguen.                ║" -ForegroundColor Green
Write-Host "║  Luego abre en navegador:                                  ║" -ForegroundColor Green
Write-Host "║                                                            ║" -ForegroundColor Green
Write-Host "║  🌐 http://localhost:5173                                  ║" -ForegroundColor Green
Write-Host "║                                                            ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Green

Write-Host ""
Write-Host "Credenciales de prueba:" -ForegroundColor Cyan
Write-Host "  Estudiante: estudiante@estellar.edu / estudiante123" -ForegroundColor Gray
Write-Host "  Profesor:   profesor@estellar.edu / profesor123" -ForegroundColor Gray
Write-Host "  IT:         it@estellar.edu / it123" -ForegroundColor Gray
Write-Host ""

# Mantener el script abierto
Write-Host "⏳ Presiona Ctrl+C para cerrar ambos servidores" -ForegroundColor Yellow
Write-Host ""

try {
    while ($true) {
        Start-Sleep -Seconds 10

        # Verificar si los procesos siguen vivos
        if (-not (Get-Process -Id $frontendProcess.Id -ErrorAction SilentlyContinue)) {
            Write-Host "⚠️  Frontend se cerró inesperadamente" -ForegroundColor Red
            break
        }

        if (-not (Get-Process -Id $backendProcess.Id -ErrorAction SilentlyContinue)) {
            Write-Host "⚠️  Backend se cerró inesperadamente" -ForegroundColor Red
            break
        }
    }
}
catch {
    # Ctrl+C fue presionado
    Write-Host ""
    Write-Host "🛑 Cerrando servidores..." -ForegroundColor Yellow
}

# Limpiar procesos al salir
@($frontendProcess, $backendProcess) | ForEach-Object {
    if ($_ -and (Get-Process -Id $_.Id -ErrorAction SilentlyContinue)) {
        Stop-Process -Id $_.Id -Force -ErrorAction SilentlyContinue
    }
}

Write-Host "✅ Servidores cerrados" -ForegroundColor Green
Write-Host ""

