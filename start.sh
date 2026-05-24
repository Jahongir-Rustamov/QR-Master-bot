#!/bin/bash

# QR Master Bot - Start Script
# This script helps you start the bot easily

echo "🤖 QR Master Bot - Startup Script"
echo "=================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "Please install Node.js 18+ from https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "⚠️  Node.js version is too old (v$NODE_VERSION)"
    echo "Please upgrade to Node.js 18 or higher"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"
echo ""

# Check if .env file exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found!"
    echo ""
    echo "Creating .env from .env.example..."
    cp .env.example .env
    echo "✅ .env file created"
    echo ""
    echo "⚠️  IMPORTANT: Please edit .env file and add your BOT_TOKEN"
    echo "   1. Open .env file in a text editor"
    echo "   2. Replace 'your_bot_token_here' with your actual bot token"
    echo "   3. Replace 'your_telegram_id' with your Telegram user ID"
    echo "   4. Save the file and run this script again"
    echo ""
    exit 1
fi

# Check if BOT_TOKEN is set
if grep -q "your_bot_token_here" .env; then
    echo "❌ BOT_TOKEN not configured!"
    echo ""
    echo "Please edit .env file and add your bot token from @BotFather"
    echo ""
    exit 1
fi

echo "✅ Configuration file found"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

echo "✅ Dependencies installed"
echo ""

# Ask user which mode to run
echo "Select mode:"
echo "1) Production (npm start)"
echo "2) Development with auto-reload (npm run dev)"
echo ""
read -p "Enter choice [1-2]: " choice

echo ""
echo "🚀 Starting QR Master Bot..."
echo ""

case $choice in
    1)
        npm start
        ;;
    2)
        npm run dev
        ;;
    *)
        echo "Invalid choice. Starting in production mode..."
        npm start
        ;;
esac
