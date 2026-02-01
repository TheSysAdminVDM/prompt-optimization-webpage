#!/usr/bin/env pwsh
<#
.SYNOPSIS
    Docker management script for Prompt Optimization Webpage

.DESCRIPTION
    Provides convenient commands for managing Docker Compose services

.PARAMETER Command
    The command to execute: dev, prod, stop, restart, logs, ps, shell, build, clean

.EXAMPLE
    .\docker-start.ps1 dev          # Start development environment
    .\docker-start.ps1 prod         # Start production environment
    .\docker-start.ps1 stop         # Stop all services
    .\docker-start.ps1 logs backend # View backend logs
#>

param(
    [Parameter(Position = 0)]
    [ValidateSet('dev', 'dev-bg', 'prod', 'stop', 'down', 'restart', 'logs', 'ps', 'shell', 'build', 'clean')]
    [string]$Command = '',

    [Parameter(Position = 1)]
    [string]$Service = ''
)

$ErrorActionPreference = 'Stop'

function Write-Banner {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host "Prompt Optimizer - Docker Manager" -ForegroundColor Cyan
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host ""
}

function Show-Usage {
    Write-Host "Usage: .\docker-start.ps1 [command] [service]" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Commands:" -ForegroundColor Green
    Write-Host "  dev         Start development environment with hot reload"
    Write-Host "  dev-bg      Start development in background"
    Write-Host "  prod        Start production environment"
    Write-Host "  stop        Stop all services (keep volumes)"
    Write-Host "  down        Stop and remove containers (keep volumes)"
    Write-Host "  restart     Restart all services"
    Write-Host "  logs        View live logs (optionally specify service)"
    Write-Host "  ps          Show status of all services"
    Write-Host "  shell       Open shell in container (optionally specify service)"
    Write-Host "  build       Build production images"
    Write-Host "  clean       Remove all containers, images, and volumes"
    Write-Host ""
    Write-Host "Examples:" -ForegroundColor Green
    Write-Host "  .\docker-start.ps1 dev"              # Development mode
    Write-Host "  .\docker-start.ps1 logs backend"     # Backend logs
    Write-Host "  .\docker-start.ps1 shell frontend"   # Frontend shell
    Write-Host ""
}

function Check-Docker {
    try {
        $null = docker --version
        $null = docker-compose --version
    }
    catch {
        Write-Host "ERROR: Docker or Docker Compose not found!" -ForegroundColor Red
        Write-Host "Please install Docker Desktop for Windows from: https://www.docker.com/products/docker-desktop" -ForegroundColor Yellow
        exit 1
    }
}

function Invoke-Dev {
    Write-Host "Starting development environment..." -ForegroundColor Green
    docker-compose -f docker-compose.dev.yml up
}

function Invoke-DevBg {
    Write-Host "Starting development environment in background..." -ForegroundColor Green
    docker-compose -f docker-compose.dev.yml up -d

    Start-Sleep -Seconds 3

    Write-Host ""
    Write-Host "Services started!" -ForegroundColor Green
    Write-Host "Access the application at:" -ForegroundColor Yellow
    Write-Host "  Frontend: http://localhost:5173" -ForegroundColor Cyan
    Write-Host "  Backend:  http://localhost:3001" -ForegroundColor Cyan
    Write-Host "  Database: localhost:5432" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "View logs: docker-compose -f docker-compose.dev.yml logs -f" -ForegroundColor Yellow
}

function Invoke-Prod {
    Write-Host "Starting production environment..." -ForegroundColor Green
    Write-Host "Building images..." -ForegroundColor Yellow
    docker-compose build

    Write-Host "Starting services..." -ForegroundColor Yellow
    docker-compose up -d

    Start-Sleep -Seconds 3

    Write-Host ""
    Write-Host "Production services started!" -ForegroundColor Green
    Write-Host ""
    docker-compose ps
    Write-Host ""
    Write-Host "Access the application at:" -ForegroundColor Yellow
    Write-Host "  Frontend: http://localhost" -ForegroundColor Cyan
    Write-Host "  Backend:  http://localhost:3001" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "View logs: docker-compose logs -f" -ForegroundColor Yellow
}

function Invoke-Stop {
    Write-Host "Stopping all services..." -ForegroundColor Yellow
    docker-compose stop
    Write-Host "Services stopped (volumes preserved)." -ForegroundColor Green
}

function Invoke-Down {
    Write-Host "Stopping and removing containers..." -ForegroundColor Yellow
    docker-compose down
    Write-Host "Containers removed (volumes preserved)." -ForegroundColor Green
}

function Invoke-Restart {
    Write-Host "Restarting services..." -ForegroundColor Yellow
    docker-compose restart
    Write-Host "Services restarted." -ForegroundColor Green
}

function Invoke-Logs {
    if ($Service -eq '') {
        Write-Host "Showing logs from all services..." -ForegroundColor Yellow
        docker-compose logs -f
    }
    else {
        Write-Host "Showing logs from $Service..." -ForegroundColor Yellow
        docker-compose logs -f $Service
    }
}

function Invoke-Ps {
    Write-Host "Service status:" -ForegroundColor Yellow
    Write-Host ""
    docker-compose ps
}

function Invoke-Shell {
    $targetService = if ($Service -eq '') { 'backend' } else { $Service }
    Write-Host "Opening shell in $targetService container..." -ForegroundColor Yellow
    docker-compose exec $targetService sh
}

function Invoke-Build {
    Write-Host "Building production images..." -ForegroundColor Green
    docker-compose build --progress=plain
    Write-Host "Build complete!" -ForegroundColor Green
}

function Invoke-Clean {
    Write-Host "WARNING: This will remove all containers, images, and volumes!" -ForegroundColor Red
    $response = Read-Host "Are you sure? (yes/no)"

    if ($response -eq 'yes') {
        Write-Host "Removing all containers..." -ForegroundColor Yellow
        docker-compose down -v
        Write-Host "Cleaned up!" -ForegroundColor Green
    }
    else {
        Write-Host "Operation cancelled." -ForegroundColor Yellow
    }
}

# Main execution
Write-Banner
Check-Docker

if ($Command -eq '') {
    Show-Usage
    exit 0
}

switch ($Command) {
    'dev'      { Invoke-Dev }
    'dev-bg'   { Invoke-DevBg }
    'prod'     { Invoke-Prod }
    'stop'     { Invoke-Stop }
    'down'     { Invoke-Down }
    'restart'  { Invoke-Restart }
    'logs'     { Invoke-Logs }
    'ps'       { Invoke-Ps }
    'shell'    { Invoke-Shell }
    'build'    { Invoke-Build }
    'clean'    { Invoke-Clean }
    default    { Show-Usage; exit 1 }
}
