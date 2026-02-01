@echo off
REM Docker startup script for Windows
REM Run from project root directory

setlocal enabledelayedexpansion

echo.
echo ========================================
echo Prompt Optimizer - Docker Launcher
echo ========================================
echo.

if "%1"=="" (
    echo Usage: docker-start.bat [dev^|prod^|stop^|restart^|logs^|ps^|shell]
    echo.
    echo Commands:
    echo   dev         - Start development environment with hot reload
    echo   prod        - Start production environment
    echo   stop        - Stop all services
    echo   restart     - Restart all services
    echo   logs        - View live logs from all services
    echo   ps          - Show status of all services
    echo   shell       - Open shell in backend container
    echo.
    exit /b 1
)

if "%1"=="dev" (
    echo Starting development environment...
    docker-compose -f docker-compose.dev.yml up
    exit /b 0
)

if "%1"=="dev-bg" (
    echo Starting development environment in background...
    docker-compose -f docker-compose.dev.yml up -d
    echo.
    echo Services started. Access:
    echo   Frontend: http://localhost:5173
    echo   Backend:  http://localhost:3001
    echo   Database: localhost:5432
    echo.
    echo Run 'docker-compose -f docker-compose.dev.yml logs -f' to see logs
    exit /b 0
)

if "%1"=="prod" (
    echo Starting production environment...
    docker-compose build
    docker-compose up -d
    echo.
    docker-compose ps
    echo.
    echo Services started. Access:
    echo   Frontend: http://localhost
    echo   Backend:  http://localhost:3001
    echo.
    echo Run 'docker-compose logs -f' to see logs
    exit /b 0
)

if "%1"=="stop" (
    echo Stopping all services...
    docker-compose down
    echo Services stopped.
    exit /b 0
)

if "%1"=="restart" (
    echo Restarting all services...
    docker-compose restart
    echo Services restarted.
    exit /b 0
)

if "%1"=="logs" (
    if "%2"=="" (
        docker-compose logs -f
    ) else (
        docker-compose logs -f %2
    )
    exit /b 0
)

if "%1"=="ps" (
    docker-compose ps
    exit /b 0
)

if "%1"=="shell" (
    if "%2"=="" (
        echo Opening backend shell...
        docker-compose exec backend sh
    ) else (
        docker-compose exec %2 sh
    )
    exit /b 0
)

echo Unknown command: %1
exit /b 1
