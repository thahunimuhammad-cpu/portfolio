#!/usr/bin/env bash
# Quick Start Script for Portfolio

echo "🚀 Alex Chen Portfolio - Quick Start"
echo "===================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "✅ Node.js detected: $(node --version)"
echo ""

# Navigate to portfolio directory
cd "$(dirname "$0")" || exit

echo "📦 Installing dependencies..."
npm install

echo ""
echo "🔨 Building project..."
npm run build

echo ""
echo "✨ Build complete!"
echo ""
echo "To start the development server, run:"
echo "  npm run dev"
echo ""
echo "The site will be available at:"
echo "  http://localhost:3000"
echo ""
echo "📚 For customization, see CUSTOMIZATION_GUIDE.md"
