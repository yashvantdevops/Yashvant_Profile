#!/bin/bash
# Quick Start Script for Yashvant Solanki Portfolio
# This script helps you get started quickly

echo "🚀 Yashvant Solanki - DevOps Portfolio"
echo "======================================"
echo ""

# Check if Docker is available
if command -v docker &> /dev/null; then
    echo "✅ Docker found!"
    echo ""
    echo "Quick deployment options:"
    echo "1. Run with Docker Compose (recommended)"
    echo "   Command: docker-compose up --build"
    echo ""
    echo "2. Run with Docker directly"
    echo "   Command: docker build -t portfolio . && docker run -p 80:80 portfolio"
    echo ""
fi

# Check if Python is available
if command -v python3 &> /dev/null; then
    echo "✅ Python3 found!"
    echo ""
    echo "Quick local server option:"
    echo "   Command: python3 -m http.server 8000 --directory src"
    echo "   Then visit: http://localhost:8000"
    echo ""
fi

# Direct file access
echo "📂 Direct file access:"
echo "   Just open 'src/index.html' in your web browser"
echo ""

echo "📖 Documentation:"
echo "   - README.md (Comprehensive guide)"
echo "   - BUILD_SUMMARY.md (Features overview)"
echo "   - config.js (Configuration)"
echo ""

echo "✨ Your portfolio is ready to deploy!"
echo ""
echo "Need help? Check the README.md file!"
