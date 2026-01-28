@echo off
title Sean Penny Portfolio
echo Opening Sean Penny Portfolio...

REM Get the current directory
set "CURRENT_DIR=%~dp0"
set "HTML_FILE=%CURRENT_DIR%index.html"

REM Check if file exists
if not exist "%HTML_FILE%" (
    echo ERROR: index.html not found!
    pause
    exit /b 1
)

REM Open with multiple fallback methods
start "" "%HTML_FILE%" 2>nul || start "" "msedge" "%HTML_FILE%" 2>nul || start "" "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" "%HTML_FILE%"

echo Portfolio launched successfully!
timeout /t 2 /nobreak >nul
