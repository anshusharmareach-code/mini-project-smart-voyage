#!/bin/bash

# Start Smart Voyage Backend Server

echo "🚀 Starting Smart Voyage Backend..."
echo ""

cd backend

# Check if .env exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found!"
    echo "📝 Creating .env from .env.example..."
    cp .env.example .env
    echo ""
    echo "⚠️  Please add your API keys to backend/.env file"
    echo "   At minimum, add your OPENAI_API_KEY for AI itineraries"
    echo ""
    read -p "Press enter to continue anyway (will use mock data)..."
fi

echo "🔧 Starting server on http://localhost:3001"
echo ""

npm start

