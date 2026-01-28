@echo off
title Sean Penny Portfolio Launcher
echo ========================================
echo    SEAN PENNY PORTFOLIO LAUNCHER
echo ========================================
echo.

REM Get the current directory
set "PORTFOLIO_DIR=%~dp0"
set "HTML_FILE=%PORTFOLIO_DIR%index.html"

echo Checking portfolio files...
if not exist "%HTML_FILE%" (
    echo ERROR: index.html not found!
    echo Please make sure you're running this from the correct folder.
    pause
    exit /b 1
)

echo Portfolio files found ✓
echo.

REM Try multiple methods to ensure it opens
echo Opening portfolio in Microsoft Edge...

REM Method 1: Try Edge directly
start "" "msedge" "%HTML_FILE%" 2>nul
if %errorlevel% equ 0 (
    echo Portfolio opened in Microsoft Edge ✓
    goto :success
)

REM Method 2: Try with full Edge path
start "" "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" "%HTML_FILE%" 2>nul
if %errorlevel% equ 0 (
    echo Portfolio opened in Microsoft Edge ✓
    goto :success
)

REM Method 3: Try with alternative Edge path
start "" "C:\Program Files\Microsoft\Edge\Application\msedge.exe" "%HTML_FILE%" 2>nul
if %errorlevel% equ 0 (
    echo Portfolio opened in Microsoft Edge ✓
    goto :success
)

REM Method 4: Use Windows default browser (fallback)
start "" "%HTML_FILE%"
echo Portfolio opened in default browser ✓

:success
echo.
echo ========================================
echo    PORTFOLIO SUCCESSFULLY LAUNCHED!
echo ========================================
echo.
echo Your portfolio is now running!
echo Close this window when done.
echo.
pause

