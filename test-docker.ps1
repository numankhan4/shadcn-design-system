# 🧪 Docker Testing Script
# Quick commands to test Docker setup

Write-Host "🐳 C4 Design System - Docker Test Script" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""

function Test-DockerSetup {
    Write-Host "📋 Checking Prerequisites..." -ForegroundColor Yellow
    
    # Check Docker
    try {
        $dockerVersion = docker --version
        Write-Host "✅ Docker installed: $dockerVersion" -ForegroundColor Green
    } catch {
        Write-Host "❌ Docker not found! Please install Docker Desktop." -ForegroundColor Red
        return
    }
    
    # Check Docker Compose
    try {
        $composeVersion = docker-compose --version
        Write-Host "✅ Docker Compose installed: $composeVersion" -ForegroundColor Green
    } catch {
        Write-Host "❌ Docker Compose not found!" -ForegroundColor Red
        return
    }
    
    Write-Host ""
    Write-Host "🏗️ Building Development Images..." -ForegroundColor Yellow
    docker-compose build all-dev
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Build failed!" -ForegroundColor Red
        return
    }
    
    Write-Host ""
    Write-Host "✅ Build successful!" -ForegroundColor Green
    Write-Host ""
    Write-Host "🚀 Starting Services..." -ForegroundColor Yellow
    Write-Host "   This will take 60-90 seconds for all services to start..." -ForegroundColor Gray
    Write-Host ""
    
    # Start in background
    docker-compose up -d all-dev
    
    Write-Host ""
    Write-Host "⏳ Waiting for services to be healthy..." -ForegroundColor Yellow
    Start-Sleep -Seconds 60
    
    Write-Host ""
    Write-Host "📊 Service Status:" -ForegroundColor Yellow
    docker ps --format "table {{.Names}}`t{{.Status}}`t{{.Ports}}"
    
    Write-Host ""
    Write-Host "🔍 Health Check Results:" -ForegroundColor Yellow
    
    # Check Demo
    try {
        $demoResponse = Invoke-WebRequest -Uri "http://localhost:3000" -TimeoutSec 5 -UseBasicParsing
        Write-Host "✅ Demo App (http://localhost:3000) - Running" -ForegroundColor Green
    } catch {
        Write-Host "⚠️  Demo App (http://localhost:3000) - Not ready yet" -ForegroundColor Yellow
    }
    
    # Check Storybook
    try {
        $storybookResponse = Invoke-WebRequest -Uri "http://localhost:6006" -TimeoutSec 5 -UseBasicParsing
        Write-Host "✅ Storybook (http://localhost:6006) - Running" -ForegroundColor Green
    } catch {
        Write-Host "⚠️  Storybook (http://localhost:6006) - Not ready yet" -ForegroundColor Yellow
    }
    
    # Check Icon Explorer
    try {
        $iconsResponse = Invoke-WebRequest -Uri "http://localhost:5500" -TimeoutSec 5 -UseBasicParsing
        Write-Host "✅ Icon Explorer (http://localhost:5500) - Running" -ForegroundColor Green
    } catch {
        Write-Host "⚠️  Icon Explorer (http://localhost:5500) - Not ready yet" -ForegroundColor Yellow
    }
    
    Write-Host ""
    Write-Host "📝 Next Steps:" -ForegroundColor Cyan
    Write-Host "   • View logs: docker-compose logs -f all-dev" -ForegroundColor Gray
    Write-Host "   • Stop services: docker-compose down" -ForegroundColor Gray
    Write-Host "   • Restart: docker-compose restart all-dev" -ForegroundColor Gray
    Write-Host ""
    Write-Host "🌐 Access URLs:" -ForegroundColor Cyan
    Write-Host "   • Demo: http://localhost:3000" -ForegroundColor Gray
    Write-Host "   • Storybook: http://localhost:6006" -ForegroundColor Gray
    Write-Host "   • Icons: http://localhost:5500" -ForegroundColor Gray
    Write-Host ""
}

function Test-ProductionBuilds {
    Write-Host ""
    Write-Host "🏭 Testing Production Builds..." -ForegroundColor Yellow
    Write-Host ""
    
    Write-Host "Building production images..." -ForegroundColor Gray
    docker-compose build demo-prod storybook-prod tokens-prod icons-prod
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Production build failed!" -ForegroundColor Red
        return
    }
    
    Write-Host ""
    Write-Host "✅ Production builds successful!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Starting production services..." -ForegroundColor Gray
    docker-compose up -d demo-prod storybook-prod tokens-prod icons-prod
    
    Start-Sleep -Seconds 30
    
    Write-Host ""
    Write-Host "📊 Production Service Status:" -ForegroundColor Yellow
    docker ps --format "table {{.Names}}`t{{.Status}}`t{{.Ports}}" | Select-String -Pattern "prod"
    
    Write-Host ""
    Write-Host "🌐 Production URLs:" -ForegroundColor Cyan
    Write-Host "   • Demo: http://localhost:3001" -ForegroundColor Gray
    Write-Host "   • Storybook: http://localhost:8080" -ForegroundColor Gray
    Write-Host "   • Tokens: http://localhost:3100" -ForegroundColor Gray
    Write-Host "   • Icons: http://localhost:5501" -ForegroundColor Gray
    Write-Host ""
}

function Show-Menu {
    Write-Host ""
    Write-Host "Select an option:" -ForegroundColor Cyan
    Write-Host "1. Test Development Setup (Recommended)" -ForegroundColor White
    Write-Host "2. Test Production Builds" -ForegroundColor White
    Write-Host "3. Both (Development + Production)" -ForegroundColor White
    Write-Host "4. Clean Up (Stop all containers)" -ForegroundColor White
    Write-Host "5. Full Cleanup (Remove volumes too)" -ForegroundColor White
    Write-Host "6. Exit" -ForegroundColor White
    Write-Host ""
    
    $choice = Read-Host "Enter your choice (1-6)"
    
    switch ($choice) {
        "1" {
            Test-DockerSetup
            Show-Menu
        }
        "2" {
            Test-ProductionBuilds
            Show-Menu
        }
        "3" {
            Test-DockerSetup
            Test-ProductionBuilds
            Show-Menu
        }
        "4" {
            Write-Host "🛑 Stopping all containers..." -ForegroundColor Yellow
            docker-compose down
            Write-Host "✅ All containers stopped" -ForegroundColor Green
            Show-Menu
        }
        "5" {
            Write-Host "🧹 Full cleanup (containers + volumes)..." -ForegroundColor Yellow
            docker-compose down -v
            Write-Host "✅ Cleanup complete" -ForegroundColor Green
            Show-Menu
        }
        "6" {
            Write-Host "👋 Goodbye!" -ForegroundColor Cyan
            exit
        }
        default {
            Write-Host "❌ Invalid choice. Please select 1-6." -ForegroundColor Red
            Show-Menu
        }
    }
}

# Start the script
Show-Menu
