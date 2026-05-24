@echo off
REM QR Master Bot - Start Script for Windows
REM This script helps you start the bot easily

echo.
echo ========================================
echo    QR Master Bot - Startup Script
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js 18+ from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo [OK] Node.js detected: 
node -v
echo.

REM Check if .env file exists
if not exist .env (
    echo [WARNING] .env file not found!
    echo.
    echo Creating .env from .env.example...
    copy .env.example .env >nul
    echo [OK] .env file created
    echo.
    echo [IMPORTANT] Please edit .env file and add your BOT_TOKEN
    echo   1. Open .env file in a text editor
    echo   2. Replace 'your_bot_token_here' with your actual bot token
    echo   3. Replace 'your_telegram_id' with your Telegram user ID
    echo   4. Save the file and run this script again
    echo.
    pause
    exit /b 1
)

REM Check if BOT_TOKEN is configured
findstr /C:"your_bot_token_here" .env >nul
if %ERRORLEVEL% EQU 0 (
    echo [ERROR] BOT_TOKEN not configured!
    echo.
    echo Please edit .env file and add your bot token from @BotFather
    echo.
    pause
    exit /b 1
)

echo [OK] Configuration file found
echo.

REM Check if node_modules exists
if not exist node_modules (
    echo Installing dependencies...
    call npm install
    echo.
)

echo [OK] Dependencies installed
echo.

REM Ask user which mode to run
echo Select mode:
echo 1) Production (npm start)
echo 2) Development with auto-reload (npm run dev)
echo.
set /p choice="Enter choice [1-2]: "

echo.
echo Starting QR Master Bot...
echo.

if "%choice%"=="1" (
    npm start
) else if "%choice%"=="2" (
    npm run dev
) else (
    echo Invalid choice. Starting in production mode...
    npm start
)

pause
