@echo off
REM AI-ATS Development Setup Script for Windows
echo 🚀 Setting up AI-ATS development environment...

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    pause
    exit /b 1
)

echo ✅ Node.js version: 
node --version

REM Install root dependencies
echo 📦 Installing root dependencies...
call npm install

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
cd frontend
call npm install
cd ..

REM Install backend dependencies
echo 📦 Installing backend dependencies...
cd backend
call npm install
cd ..

REM Install shared dependencies
echo 📦 Installing shared dependencies...
cd shared
call npm install
cd ..

REM Create environment file if it doesn't exist
if not exist backend\.env (
    echo 📝 Creating environment file...
    copy backend\env.example backend\.env
    echo ⚠️  Please update backend\.env with your OpenAI API key
)

REM Create test setup file
echo 📝 Creating test setup files...
if not exist frontend\src\test mkdir frontend\src\test
echo import '@testing-library/jest-dom'; > frontend\src\test\setup.ts

echo ✅ Development environment setup complete!
echo.
echo Next steps:
echo 1. Update backend\.env with your OpenAI API key
echo 2. Run 'npm run dev' to start both frontend and backend
echo 3. Open http://localhost:5173 in your browser
echo.
echo Available commands:
echo - npm run dev          # Start development servers
echo - npm run build        # Build for production
echo - npm run test         # Run tests
echo - npm run lint         # Run linting
echo.
pause
