@echo off
title Originix Launcher
echo ========================================================
echo                 Starting Originix System                
echo ========================================================
echo.

set "SCRIPT_DIR=%~dp0"
if "%SCRIPT_DIR:~-1%"=="\" set "SCRIPT_DIR=%SCRIPT_DIR:~0,-1%"

if exist "%SCRIPT_DIR%\backend" (
    set "PROJECT_ROOT=%SCRIPT_DIR%"
) else if exist "%SCRIPT_DIR%\Originix\backend" (
    set "PROJECT_ROOT=%SCRIPT_DIR%\Originix"
) else (
    set "PROJECT_ROOT=%CD%"
)

echo [1/3] Starting Backend Server (FastAPI on Port 8000)...
start "Originix Backend (Port 8000)" cmd /k "cd /d "%PROJECT_ROOT%\backend" && python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload"

echo [2/3] Starting Frontend Server (Vite React on Port 3000)...
start "Originix Frontend (Port 3000)" cmd /k "cd /d "%PROJECT_ROOT%\frontend" && npm run dev"

echo [3/3] Waiting for servers to launch...
timeout /t 3 /nobreak >nul

echo Opening http://localhost:3000 in browser...
start http://localhost:3000

echo.
echo ========================================================
echo  Originix servers successfully launched!
echo  - Backend:  http://localhost:8000
echo  - Frontend: http://localhost:3000
echo ========================================================
