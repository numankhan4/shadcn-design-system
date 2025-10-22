# Deployment Script for C4 Design System - Development Environment
# This script deploys all apps to the dev environment

param(
    [Parameter(Position=0)]
    [ValidateSet('all', 'tokens', 'icons', 'reactui', 'demo')]
    [string]$App = 'all',
    
    [switch]$Build,
    [switch]$NoPull
)

$ErrorActionPreference = "Stop"

$ENV_NAME = "dev"
$COMPOSE_FILES = "docker-compose.yml", "docker-compose.dev.yml"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "C4 Design System - Deploy to DEV" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Load environment variables
if (Test-Path ".env.dev") {
    Write-Host "Loading .env.dev configuration..." -ForegroundColor Yellow
    Get-Content .env.dev | ForEach-Object {
        if ($_ -match '^([^#][^=]+)=(.*)$') {
            [System.Environment]::SetEnvironmentVariable($matches[1], $matches[2], "Process")
        }
    }
}

# Pull latest code
if (-not $NoPull) {
    Write-Host "Pulling latest code from dev branch..." -ForegroundColor Yellow
    git pull origin dev
}

# Build if requested
if ($Build) {
    Write-Host "Building Docker images..." -ForegroundColor Yellow
    docker-compose -f $COMPOSE_FILES[0] -f $COMPOSE_FILES[1] build --parallel
}

# Deploy based on app selection
switch ($App) {
    'tokens' {
        Write-Host "Deploying C4 Tokens..." -ForegroundColor Green
        docker-compose -f $COMPOSE_FILES[0] -f $COMPOSE_FILES[1] up -d c4-tokens-dev
        Write-Host "✅ C4 Tokens deployed to: https://c4-tokens-dev.mycardplace.com" -ForegroundColor Green
    }
    'icons' {
        Write-Host "Deploying C4 Icons..." -ForegroundColor Green
        docker-compose -f $COMPOSE_FILES[0] -f $COMPOSE_FILES[1] up -d c4-icons-dev
        Write-Host "✅ C4 Icons deployed to: https://c4-icons-dev.mycardplace.com" -ForegroundColor Green
    }
    'reactui' {
        Write-Host "Deploying C4 React UI..." -ForegroundColor Green
        docker-compose -f $COMPOSE_FILES[0] -f $COMPOSE_FILES[1] up -d c4-reactui-dev
        Write-Host "✅ C4 React UI deployed to: https://c4-reactui-dev.mycardplace.com" -ForegroundColor Green
    }
    'demo' {
        Write-Host "Deploying C4 Demo App..." -ForegroundColor Green
        docker-compose -f $COMPOSE_FILES[0] -f $COMPOSE_FILES[1] up -d c4-demo-dev
        Write-Host "✅ C4 Demo deployed to: https://c4-demo-dev.mycardplace.com" -ForegroundColor Green
    }
    'all' {
        Write-Host "Deploying ALL apps..." -ForegroundColor Green
        docker-compose -f $COMPOSE_FILES[0] -f $COMPOSE_FILES[1] up -d c4-tokens-dev c4-icons-dev c4-reactui-dev c4-demo-dev
        Write-Host ""
        Write-Host "✅ All apps deployed successfully!" -ForegroundColor Green
        Write-Host ""
        Write-Host "URLs:" -ForegroundColor Cyan
        Write-Host "  • C4 Tokens:   https://c4-tokens-dev.mycardplace.com" -ForegroundColor White
        Write-Host "  • C4 Icons:    https://c4-icons-dev.mycardplace.com" -ForegroundColor White
        Write-Host "  • C4 React UI: https://c4-reactui-dev.mycardplace.com" -ForegroundColor White
        Write-Host "  • C4 Demo:     https://c4-demo-dev.mycardplace.com" -ForegroundColor White
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Deployment to DEV complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
