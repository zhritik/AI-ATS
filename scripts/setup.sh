#!/bin/bash

# AI-ATS Development Setup Script
echo "🚀 Setting up AI-ATS development environment..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cd ..

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install
cd ..

# Install shared dependencies
echo "📦 Installing shared dependencies..."
cd shared
npm install
cd ..

# Create environment file if it doesn't exist
if [ ! -f backend/.env ]; then
    echo "📝 Creating environment file..."
    cp backend/env.example backend/.env
    echo "⚠️  Please update backend/.env with your OpenAI API key"
fi

# Create test setup file
echo "📝 Creating test setup files..."
mkdir -p frontend/src/test
cat > frontend/src/test/setup.ts << 'EOF'
import '@testing-library/jest-dom';
EOF

echo "✅ Development environment setup complete!"
echo ""
echo "Next steps:"
echo "1. Update backend/.env with your OpenAI API key"
echo "2. Run 'npm run dev' to start both frontend and backend"
echo "3. Open http://localhost:5173 in your browser"
echo ""
echo "Available commands:"
echo "- npm run dev          # Start development servers"
echo "- npm run build        # Build for production"
echo "- npm run test         # Run tests"
echo "- npm run lint         # Run linting"
echo ""
