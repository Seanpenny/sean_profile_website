@echo off
echo Opening Sean Penny Portfolio in Microsoft Edge...
echo.

REM Open the portfolio directly in Edge browser
start msedge "%~dp0index.html"

echo Portfolio opened in Microsoft Edge!
echo Note: Some features may work better with a local server.
echo Run 'start-edge.bat' for full server functionality.
echo.
pause
