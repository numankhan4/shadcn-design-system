# Deployment Script for C4 Design System - QA Environment
# This script deploys all apps to the QA environment

param(
    [Parameter(Position=0)]
    [ValidateSet('all', 'tokens', 'icons', 'reactui', 'demo')]
    [string]$App = 'all',
    
    [switch]$Build,
    [switch]$NoPull
)

$ErrorActionPreference = "Stop"

$COMPOSE_FILES = "docker-compose.yml", "docker-compose.qa.yml"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "C4 Design System - Deploy to QA" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Load environment variables
if (Test-Path ".env.qa") {
    Write-Host "Loading .env.qa configuration..." -ForegroundColor Yellow
    Get-Content .env.qa | ForEach-Object {
        if ($_ -match '^([^#][^=]+)=(.*)$') {
            [System.Environment]::SetEnvironmentVariable($matches[1], $matches[2], "Process")
        }
    }
}

# Pull latest code
if (-not $NoPull) {
    Write-Host "Pulling latest code from qa branch..." -ForegroundColor Yellow
    git pull origin qa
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
        docker-compose -f $COMPOSE_FILES[0] -f $COMPOSE_FILES[1] up -d c4-tokens-qa
        Write-Host "✅ C4 Tokens deployed to: https://c4-tokens-qa.mycardplace.com" -ForegroundColor Green
    }
    'icons' {
        Write-Host "Deploying C4 Icons..." -ForegroundColor Green
        docker-compose -f $COMPOSE_FILES[0] -f $COMPOSE_FILES[1] up -d c4-icons-qa
        Write-Host "✅ C4 Icons deployed to: https://c4-icons-qa.mycardplace.com" -ForegroundColor Green
    }
    'reactui' {
        Write-Host "Deploying C4 React UI..." -ForegroundColor Green
        docker-compose -f $COMPOSE_FILES[0] -f $COMPOSE_FILES[1] up -d c4-reactui-qa
        Write-Host "✅ C4 React UI deployed to: https://c4-reactui-qa.mycardplace.com" -ForegroundColor Green
    }
    'demo' {
        Write-Host "Deploying C4 Demo App..." -ForegroundColor Green
        docker-compose -f $COMPOSE_FILES[0] -f $COMPOSE_FILES[1] up -d c4-demo-qa
        Write-Host "✅ C4 Demo deployed to: https://c4-demo-qa.mycardplace.com" -ForegroundColor Green
    }
    'all' {
        Write-Host "Deploying ALL apps..." -ForegroundColor Green
        docker-compose -f $COMPOSE_FILES[0] -f $COMPOSE_FILES[1] up -d c4-tokens-qa c4-icons-qa c4-reactui-qa c4-demo-qa
        Write-Host ""
        Write-Host "✅ All apps deployed successfully!" -ForegroundColor Green
        Write-Host ""
        Write-Host "URLs:" -ForegroundColor Cyan
        Write-Host "  • C4 Tokens:   https://c4-tokens-qa.mycardplace.com" -ForegroundColor White
        Write-Host "  • C4 Icons:    https://c4-icons-qa.mycardplace.com" -ForegroundColor White
        Write-Host "  • C4 React UI: https://c4-reactui-qa.mycardplace.com" -ForegroundColor White
        Write-Host "  • C4 Demo:     https://c4-demo-qa.mycardplace.com" -ForegroundColor White
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Deployment to QA complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
