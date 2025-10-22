# Deployment Script for C4 Design System - Staging Environment
# This script deploys all apps to the staging environment

param(
    [Parameter(Position=0)]
    [ValidateSet('all', 'tokens', 'icons', 'reactui', 'demo')]
    [string]$App = 'all',
    
    [switch]$Build,
    [switch]$NoPull
)

$ErrorActionPreference = "Stop"

$COMPOSE_FILES = "docker-compose.yml", "docker-compose.staging.yml"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "C4 Design System - Deploy to STAGING" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Load environment variables
if (Test-Path ".env.staging") {
    Write-Host "Loading .env.staging configuration..." -ForegroundColor Yellow
    Get-Content .env.staging | ForEach-Object {
        if ($_ -match '^([^#][^=]+)=(.*)$') {
            [System.Environment]::SetEnvironmentVariable($matches[1], $matches[2], "Process")
        }
    }
}

# Pull latest code
if (-not $NoPull) {
    Write-Host "Pulling latest code from staging branch..." -ForegroundColor Yellow
    git pull origin staging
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
        docker-compose -f $COMPOSE_FILES[0] -f $COMPOSE_FILES[1] up -d c4-tokens-staging
        Write-Host "✅ C4 Tokens deployed to: https://c4-tokens-stg.mycardplace.com" -ForegroundColor Green
    }
    'icons' {
        Write-Host "Deploying C4 Icons..." -ForegroundColor Green
        docker-compose -f $COMPOSE_FILES[0] -f $COMPOSE_FILES[1] up -d c4-icons-staging
        Write-Host "✅ C4 Icons deployed to: https://c4-icons-stg.mycardplace.com" -ForegroundColor Green
    }
    'reactui' {
        Write-Host "Deploying C4 React UI..." -ForegroundColor Green
        docker-compose -f $COMPOSE_FILES[0] -f $COMPOSE_FILES[1] up -d c4-reactui-staging
        Write-Host "✅ C4 React UI deployed to: https://c4-reactui-stg.mycardplace.com" -ForegroundColor Green
    }
    'demo' {
        Write-Host "Deploying C4 Demo App..." -ForegroundColor Green
        docker-compose -f $COMPOSE_FILES[0] -f $COMPOSE_FILES[1] up -d c4-demo-staging
        Write-Host "✅ C4 Demo deployed to: https://c4-demo-stg.mycardplace.com" -ForegroundColor Green
    }
    'all' {
        Write-Host "Deploying ALL apps..." -ForegroundColor Green
        docker-compose -f $COMPOSE_FILES[0] -f $COMPOSE_FILES[1] up -d c4-tokens-staging c4-icons-staging c4-reactui-staging c4-demo-staging
        Write-Host ""
        Write-Host "✅ All apps deployed successfully!" -ForegroundColor Green
        Write-Host ""
        Write-Host "URLs:" -ForegroundColor Cyan
        Write-Host "  • C4 Tokens:   https://c4-tokens-stg.mycardplace.com" -ForegroundColor White
        Write-Host "  • C4 Icons:    https://c4-icons-stg.mycardplace.com" -ForegroundColor White
        Write-Host "  • C4 React UI: https://c4-reactui-stg.mycardplace.com" -ForegroundColor White
        Write-Host "  • C4 Demo:     https://c4-demo-stg.mycardplace.com" -ForegroundColor White
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Deployment to STAGING complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
