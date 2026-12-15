@echo off
setlocal
title HomeFlow - Local Preview
cd /d "%~dp0"

where npm >nul 2>nul
if errorlevel 1 (
  echo Node.js / npm was not found.
  echo Install Node.js from https://nodejs.org and run this file again.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo.
  echo Installing HomeFlow packages. This first run may take a minute...
  echo.
  call npm install --no-audit --no-fund
  if errorlevel 1 (
    echo.
    echo Package installation failed. Check your internet connection and try again.
    pause
    exit /b 1
  )
)

echo.
echo Starting HomeFlow at http://localhost:5173 ...
echo Your browser should open automatically. Press Ctrl+C here to stop the server.
echo.
call npm run dev -- --open
pause
endlocal
