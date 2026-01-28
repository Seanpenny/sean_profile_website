@echo off
echo Starting Sean Penny Portfolio Server for Microsoft Edge...
echo.
echo Server will be available at: http://localhost:8080
echo Opening in Microsoft Edge browser...
echo Press Ctrl+C to stop the server
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Node.js is not installed. Please install Node.js first.
    echo Download from: https://nodejs.org/
    echo.
    echo Opening portfolio directly in Edge instead...
    start msedge "%~dp0index.html"
    pause
    exit /b 1
)

REM Install serve if not already installed
if not exist "node_modules\serve" (
    echo Installing serve package...
    npm install serve
)

REM Start the server and open in Edge
start msedge "http://localhost:8080"
npx serve . -p 8080 -s

pause
