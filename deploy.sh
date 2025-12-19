#!/bin/bash
echo "🚀 Deploying Smart Voyage to Vercel..."
echo ""

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "📦 Installing Vercel CLI..."
    npm install -g vercel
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
echo "🔐 Please login to Vercel (if not already logged in):"
echo "   Run: vercel login"
echo ""
echo "📤 Then deploy with:"
echo "   vercel --prod"
echo ""
echo "Or run this script again after logging in."
