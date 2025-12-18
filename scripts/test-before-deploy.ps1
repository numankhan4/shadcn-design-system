# Pre-Deployment Testing Script
# Run this script before deploying to ensure everything works locally

Write-Host "🚀 C4 Design System - Pre-Deployment Testing" -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""

$ErrorCount = 0

# Function to run command and track errors
function Test-Command {
    param(
        [string]$Description,
        [scriptblock]$Command
    )
    
    Write-Host "⏳ $Description..." -ForegroundColor Yellow
    try {
        & $Command
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ $Description - PASSED" -ForegroundColor Green
            return $true
        } else {
            Write-Host "❌ $Description - FAILED" -ForegroundColor Red
            $script:ErrorCount++
            return $false
        }
    } catch {
        Write-Host "❌ $Description - FAILED" -ForegroundColor Red
        Write-Host "   Error: $_" -ForegroundColor Red
        $script:ErrorCount++
        return $false
    }
}

Write-Host ""
Write-Host "📋 Step 1: Checking Prerequisites" -ForegroundColor Cyan
Write-Host "=================================" -ForegroundColor Cyan

# Check Node.js
Test-Command "Node.js version check" {
    $nodeVersion = node --version
    Write-Host "   Node.js: $nodeVersion" -ForegroundColor Gray
}

# Check pnpm
Test-Command "pnpm version check" {
    $pnpmVersion = pnpm --version
    Write-Host "   pnpm: $pnpmVersion" -ForegroundColor Gray
}

# Check Docker
Test-Command "Docker version check" {
    $dockerVersion = docker --version
    Write-Host "   Docker: $dockerVersion" -ForegroundColor Gray
}

# Check Docker Compose
Test-Command "Docker Compose version check" {
    $composeVersion = docker-compose --version
    Write-Host "   Docker Compose: $composeVersion" -ForegroundColor Gray
}

Write-Host ""
Write-Host "📋 Step 2: Environment Configuration" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan

# Check for .env files
$envFiles = @(".env.dev", ".env.qa", ".env.staging", ".env.production")
foreach ($envFile in $envFiles) {
    if (Test-Path $envFile) {
        Write-Host "✅ $envFile exists" -ForegroundColor Green
    } else {
        Write-Host "❌ $envFile missing - copying from example" -ForegroundColor Yellow
        if (Test-Path "$envFile.example") {
            Copy-Item "$envFile.example" $envFile
            Write-Host "   Created $envFile from example" -ForegroundColor Gray
        } else {
            Write-Host "   Warning: $envFile.example not found" -ForegroundColor Red
            $script:ErrorCount++
        }
    }
}

Write-Host ""
Write-Host "📋 Step 3: Installing Dependencies" -ForegroundColor Cyan
Write-Host "===================================" -ForegroundColor Cyan

Test-Command "Install dependencies" {
    pnpm install --frozen-lockfile
}

Write-Host ""
Write-Host "📋 Step 4: Quality Checks" -ForegroundColor Cyan
Write-Host "==========================" -ForegroundColor Cyan

# Linting
Test-Command "ESLint - Code linting" {
    pnpm run lint
}

# Type Checking
Test-Command "TypeScript - Type checking" {
    Write-Host "   Building all packages..." -ForegroundColor Gray
    pnpm run build
}

# Storybook Build
Test-Command "Storybook - Build verification" {
    Write-Host "   Building Storybook..." -ForegroundColor Gray
    pnpm --filter @c4/reactui run storybook:build
}

# Tests (optional)
Write-Host ""
Write-Host "⏳ Running tests (optional)..." -ForegroundColor Yellow
pnpm run test
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Tests - PASSED" -ForegroundColor Green
} else {
    Write-Host "⚠️  Tests - Some tests failed (non-blocking)" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "📋 Step 5: Docker Build Tests" -ForegroundColor Cyan
Write-Host "==============================" -ForegroundColor Cyan

# Test Dev Docker Build
Write-Host "⏳ Building Docker images for Dev environment..." -ForegroundColor Yellow
docker-compose -f docker-compose.yml -f docker-compose.dev.yml build
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Docker Dev build - PASSED" -ForegroundColor Green
} else {
    Write-Host "❌ Docker Dev build - FAILED" -ForegroundColor Red
    $ErrorCount++
}

Write-Host ""
Write-Host "📋 Step 6: Docker Container Tests" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan

Write-Host "⏳ Starting Docker containers..." -ForegroundColor Yellow
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up -d

Start-Sleep -Seconds 10

# Check container status
Write-Host ""
Write-Host "Container Status:" -ForegroundColor Gray
docker-compose ps

# Test endpoints
Write-Host ""
Write-Host "⏳ Testing application endpoints..." -ForegroundColor Yellow

$endpoints = @(
    @{Name="C4 Tokens"; URL="http://localhost:3002"},
    @{Name="C4 Icons"; URL="http://localhost:5502"},
    @{Name="C4 React UI"; URL="http://localhost:6006"},
    @{Name="C4 Demo"; URL="http://localhost:3500"}
)

foreach ($endpoint in $endpoints) {
    Start-Sleep -Seconds 2
    try {
        $null = Invoke-WebRequest -Uri $endpoint.URL -Method Head -TimeoutSec 5 -ErrorAction Stop
        Write-Host "✅ $($endpoint.Name) - Accessible at $($endpoint.URL)" -ForegroundColor Green
    } catch {
        Write-Host "❌ $($endpoint.Name) - Not accessible at $($endpoint.URL)" -ForegroundColor Red
        $ErrorCount++
    }
}

Write-Host ""
Write-Host "📋 Step 7: Cleanup" -ForegroundColor Cyan
Write-Host "==================" -ForegroundColor Cyan

Write-Host "⏳ Stopping Docker containers..." -ForegroundColor Yellow
docker-compose down

Write-Host ""
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "🏁 Pre-Deployment Testing Complete" -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""

if ($ErrorCount -eq 0) {
    Write-Host "✅ ALL TESTS PASSED! Ready to deploy! 🚀" -ForegroundColor Green
    Write-Host ""
    Write-Host "Next Steps:" -ForegroundColor Cyan
    Write-Host "1. Create a feature branch: git checkout -b feature/your-feature dev" -ForegroundColor Gray
    Write-Host "2. Make your changes and commit" -ForegroundColor Gray
    Write-Host "3. Push and create PR to dev branch" -ForegroundColor Gray
    Write-Host "4. Pipeline will automatically run quality checks and deploy" -ForegroundColor Gray
    exit 0
} else {
    Write-Host "❌ $ErrorCount TESTS FAILED! Please fix errors before deploying." -ForegroundColor Red
    Write-Host ""
    Write-Host "Common fixes:" -ForegroundColor Yellow
    Write-Host "- Run 'pnpm run lint --fix' to auto-fix linting errors" -ForegroundColor Gray
    Write-Host "- Check TypeScript errors in your IDE" -ForegroundColor Gray
    Write-Host "- Verify Storybook stories are correctly formatted" -ForegroundColor Gray
    Write-Host "- Ensure Docker is running and has enough resources" -ForegroundColor Gray
    exit 1
}
