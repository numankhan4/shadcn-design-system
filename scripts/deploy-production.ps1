# Deployment Script for C4 Design System - Production Environment
# This script deploys all apps to the production environment

param(
    [Parameter(Position=0)]
    [ValidateSet('all', 'tokens', 'icons', 'reactui', 'demo')]
    [string]$App = 'all',
    
    [switch]$Build,
    [switch]$NoPull,
    [switch]$Confirm
)

$ErrorActionPreference = "Stop"

$COMPOSE_FILES = "docker-compose.yml", "docker-compose.prod.yml"

Write-Host "========================================" -ForegroundColor Red
Write-Host "C4 Design System - Deploy to PRODUCTION" -ForegroundColor Red
Write-Host "========================================" -ForegroundColor Red
Write-Host ""

# Production safety check
if (-not $Confirm) {
    Write-Host "⚠️  WARNING: You are about to deploy to PRODUCTION!" -ForegroundColor Yellow
    Write-Host ""
    $confirmation = Read-Host "Type 'DEPLOY' to confirm"
    if ($confirmation -ne 'DEPLOY') {
        Write-Host "Deployment cancelled." -ForegroundColor Yellow
        exit 0
    }
}

# Load environment variables
if (Test-Path ".env.production") {
    Write-Host "Loading .env.production configuration..." -ForegroundColor Yellow
    Get-Content .env.production | ForEach-Object {
        if ($_ -match '^([^#][^=]+)=(.*)$') {
            [System.Environment]::SetEnvironmentVariable($matches[1], $matches[2], "Process")
        }
    }
}

# Pull latest code
if (-not $NoPull) {
    Write-Host "Pulling latest code from master branch..." -ForegroundColor Yellow
    git pull origin master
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
        docker-compose -f $COMPOSE_FILES[0] -f $COMPOSE_FILES[1] up -d c4-tokens-prod
        Write-Host "✅ C4 Tokens deployed to: https://c4-tokens.i2cinc.com" -ForegroundColor Green
    }
    'icons' {
        Write-Host "Deploying C4 Icons..." -ForegroundColor Green
        docker-compose -f $COMPOSE_FILES[0] -f $COMPOSE_FILES[1] up -d c4-icons-prod
        Write-Host "✅ C4 Icons deployed to: https://c4-icons.i2cinc.com" -ForegroundColor Green
    }
    'reactui' {
        Write-Host "Deploying C4 React UI..." -ForegroundColor Green
        docker-compose -f $COMPOSE_FILES[0] -f $COMPOSE_FILES[1] up -d c4-reactui-prod
        Write-Host "✅ C4 React UI deployed to: https://c4-reactui.i2cinc.com" -ForegroundColor Green
    }
    'demo' {
        Write-Host "Deploying C4 Demo App..." -ForegroundColor Green
        docker-compose -f $COMPOSE_FILES[0] -f $COMPOSE_FILES[1] up -d c4-demo-prod
        Write-Host "✅ C4 Demo deployed to: https://c4-demo.i2cinc.com" -ForegroundColor Green
    }
    'all' {
        Write-Host "Deploying ALL apps..." -ForegroundColor Green
        docker-compose -f $COMPOSE_FILES[0] -f $COMPOSE_FILES[1] up -d c4-tokens-prod c4-icons-prod c4-reactui-prod c4-demo-prod
        Write-Host ""
        Write-Host "✅ All apps deployed successfully!" -ForegroundColor Green
        Write-Host ""
        Write-Host "URLs:" -ForegroundColor Cyan
        Write-Host "  • C4 Tokens:   https://c4-tokens.i2cinc.com" -ForegroundColor White
        Write-Host "  • C4 Icons:    https://c4-icons.i2cinc.com" -ForegroundColor White
        Write-Host "  • C4 React UI: https://c4-reactui.i2cinc.com" -ForegroundColor White
        Write-Host "  • C4 Demo:     https://c4-demo.i2cinc.com" -ForegroundColor White
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Red
Write-Host "Deployment to PRODUCTION complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Red
