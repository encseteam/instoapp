@echo off
echo Starting EUC Services Dashboard...
echo.
echo Choose server option:
echo 1. Python HTTP Server
echo 2. Node.js Serve
echo 3. Open directly in browser
echo.
set /p choice=Enter your choice (1-3): 2

if "%choice%"=="1" (
    echo Starting Python HTTP Server on port 8000...
    python -m http.server 8000
) else if "%choice%"=="2" (
    echo Starting Node.js Serve on port 8000...
    echo Checking for Node.js...
    where node >nul 2>&1
    if %errorlevel% neq 0 (
        echo Node.js not found. Please install Node.js or use option 1 (Python)
        echo Download Node.js from: https://nodejs.org/
        pause
    ) else (
        echo Node.js found! Starting server...
        npx serve -s . -l 8000
    ) else if "%choice%"=="3" (
    echo Opening in default browser...
    start "" "index.html"
) else (
    echo Invalid choice. Please try again.
    pause
)
