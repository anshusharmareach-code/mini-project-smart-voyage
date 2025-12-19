#!/bin/bash

echo "🚀 Deploying Smart Voyage to Firebase Hosting..."
echo ""

# Check if Firebase CLI is installed
if ! command -v firebase &> /dev/null; then
    echo "❌ Firebase CLI not found. Installing..."
    npm install -g firebase-tools
fi

# Build the project
echo "📦 Building project..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed! Please fix errors and try again."
    exit 1
fi

echo ""
echo "✅ Build successful!"
echo ""
echo "🔐 Please login to Firebase (if not already logged in):"
echo "   Run: firebase login"
echo ""
echo "📤 Then deploy with:"
echo "   firebase deploy --only hosting"
echo ""
echo "Or run this script again after logging in."

