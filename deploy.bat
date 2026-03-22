@echo off
REM PropVest Frontend Deployment Script for Windows
REM This script automates the deployment process

setlocal enabledelayedexpansion

REM Configuration
set PROJECT_NAME=propvest
set IMAGE_TAG=%1
if "!IMAGE_TAG!"=="" set IMAGE_TAG=latest

echo.
echo ======================================
echo PropVest Frontend Deployment Script
echo ======================================
echo.

REM Check if Docker is installed
docker --version >nul 2>&1
if errorlevel 1 (
    echo Error: Docker is not installed
    exit /b 1
)
echo [OK] Docker is installed

REM Check if docker-compose is installed
docker-compose --version >nul 2>&1
if errorlevel 1 (
    echo Error: Docker Compose is not installed
    exit /b 1
)
echo [OK] Docker Compose is installed

REM Build Docker image
echo.
echo Building Docker image...
docker build -t !PROJECT_NAME!-frontend:!IMAGE_TAG! .
if errorlevel 1 (
    echo Error: Failed to build Docker image
    exit /b 1
)
echo [OK] Docker image built: !PROJECT_NAME!-frontend:!IMAGE_TAG!

REM Stop running containers
echo.
echo Stopping running containers...
docker-compose down
echo [OK] Containers stopped

REM Start containers
echo.
echo Starting containers...
docker-compose up -d
if errorlevel 1 (
    echo Error: Failed to start containers
    exit /b 1
)
echo [OK] Containers started

REM Wait for application to be ready
echo.
echo Waiting for application to start...
timeout /t 10 /nobreak

REM Health check
echo.
echo Checking application health...
curl -f http://localhost/health >nul 2>&1
if errorlevel 1 (
    echo Warning: Application health check failed
    docker-compose logs
) else (
    echo [OK] Application is healthy
)

echo.
echo ======================================
echo Deployment Successful!
echo ======================================
echo Application URL: http://localhost
echo Health Check: http://localhost/health
echo.
echo Commands:
echo   View logs: docker-compose logs -f
echo   Stop: docker-compose down
echo   Restart: docker-compose restart
echo.
pause
