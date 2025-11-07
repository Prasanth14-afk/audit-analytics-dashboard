@echo off
REM Audit Analytics Dashboard - Startup Script for Windows
REM This script starts both frontend and backend servers

echo Starting Audit Analytics Dashboard...
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo Node.js is not installed. Please install Node.js 18+ first.
    pause
    exit /b 1
)

REM Check if Python is installed
where python >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo Python 3 is not installed. Please install Python 3.10+ first.
    pause
    exit /b 1
)

echo Node.js version:
node --version
echo Python version:
python --version
echo.

REM Install dependencies if needed
if not exist "node_modules" (
    echo Installing frontend dependencies...
    call npm install
    echo.
)

if not exist "backend\venv" (
    echo Installing backend dependencies...
    cd backend
    pip install -r requirements.txt
    cd ..
    echo.
)

echo Starting backend server on port 8000...
start /B python -m uvicorn backend.main:app --reload --port 8000

REM Wait for backend to start
timeout /t 3 /nobreak >nul

echo Starting frontend server on port 3000...
echo.
echo ================================================
echo Audit Analytics Dashboard is starting...
echo ================================================
echo.
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:8000
echo API Docs: http://localhost:8000/docs
echo.
echo Press Ctrl+C to stop both servers
echo ================================================
echo.

npm run dev
