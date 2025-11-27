@echo off
REM Quick Start Script for Yashvant Solanki Portfolio (Windows)

echo.
echo 🚀 Yashvant Solanki - DevOps Portfolio
echo ======================================
echo.

REM Check if Docker is available
where docker >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo ✅ Docker found!
    echo.
    echo Quick deployment options:
    echo 1. Run with Docker Compose (recommended^)
    echo    Command: docker-compose up --build
    echo.
    echo 2. Run with Docker directly
    echo    Command: docker build -t portfolio . ^&^& docker run -p 80:80 portfolio
    echo.
) else (
    echo ⚠️  Docker not found. Install Docker Desktop for Windows.
)

REM Check if Python is available
where python >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo ✅ Python found!
    echo.
    echo Quick local server option:
    echo    Command: python -m http.server 8000 --directory src
    echo    Then visit: http://localhost:8000
    echo.
)

echo 📂 Direct file access:
echo    Double-click 'src\index.html' to open in your browser
echo.

echo 📖 Documentation:
echo    - README.md (Comprehensive guide^)
echo    - BUILD_SUMMARY.md (Features overview^)
echo    - config.js (Configuration^)
echo.

echo ✨ Your portfolio is ready to deploy!
echo.
echo Need help? Check the README.md file!
echo.

pause
