#!/usr/bin/env powershell

# Deploy @c4 packages to private Nexus repository
# This script handles authentication and publishing to your private registry

param(
    [string]$Version = "",
    [switch]$DryRun = $false,
    [switch]$SkipBuild = $false,
    [string]$NpmToken = $env:NPM_TOKEN
)

Write-Host "🚀 Publishing @c4 packages to private Nexus repository..." -ForegroundColor Blue
Write-Host "🏢 Target: artifacts-local.i2cinc.com" -ForegroundColor Yellow

# Validate NPM token
if (-not $NpmToken) {
    Write-Host "❌ Error: NPM_TOKEN environment variable not set!" -ForegroundColor Red
    Write-Host "📝 Set your token: `$env:NPM_TOKEN = 'NpmToken.945d27da-49a1-34da-99f2-ab9274372824'" -ForegroundColor Yellow
    exit 1
}

# Validate we're in the right directory
if (-not (Test-Path "package.json")) {
    Write-Host "❌ Error: Must be run from monorepo root directory" -ForegroundColor Red
    exit 1
}

# Version bump logic
if ($Version) {
    Write-Host "📦 Updating version to $Version..." -ForegroundColor Yellow
    
    # Update version in both packages
    pnpm --filter @c4/design-tokens version $Version --no-git-tag-version
    pnpm --filter @c4/reactui version $Version --no-git-tag-version
    
    Write-Host "✅ Version updated to $Version" -ForegroundColor Green
}

# Build packages if not skipping
if (-not $SkipBuild) {
    Write-Host "🔨 Building packages..." -ForegroundColor Yellow
    
    # Install dependencies
    pnpm install --frozen-lockfile
    
    # Build design tokens first (dependency)
    Write-Host "🎨 Building @c4/design-tokens..." -ForegroundColor Blue
    pnpm --filter @c4/design-tokens run build:enhanced
    
    # Build ReactUI components
    Write-Host "🧩 Building @c4/reactui..." -ForegroundColor Blue
    pnpm --filter @c4/reactui run build
    
    Write-Host "✅ All packages built successfully" -ForegroundColor Green
}

# Publish packages
Write-Host "📤 Publishing to private registry..." -ForegroundColor Yellow

if ($DryRun) {
    Write-Host "🔍 DRY RUN MODE - No actual publishing" -ForegroundColor Magenta
    
    # Show what would be published
    Write-Host "📋 Would publish:" -ForegroundColor Blue
    pnpm --filter @c4/design-tokens publish --dry-run --no-git-checks
    pnpm --filter @c4/reactui publish --dry-run --no-git-checks
}
else {
    Write-Host "🚀 Publishing @c4/design-tokens..." -ForegroundColor Blue
    pnpm --filter @c4/design-tokens publish --no-git-checks
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ @c4/design-tokens published successfully" -ForegroundColor Green
        
        Write-Host "🚀 Publishing @c4/reactui..." -ForegroundColor Blue
        pnpm --filter @c4/reactui publish --no-git-checks
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ @c4/reactui published successfully" -ForegroundColor Green
            Write-Host "🎉 All packages published to private registry!" -ForegroundColor Green
        }
        else {
            Write-Host "❌ Failed to publish @c4/reactui" -ForegroundColor Red
            exit 1
        }
    }
    else {
        Write-Host "❌ Failed to publish @c4/design-tokens" -ForegroundColor Red
        exit 1
    }
}

Write-Host "📋 Published packages can be installed with:" -ForegroundColor Blue
Write-Host "   npm install @c4/design-tokens @c4/reactui" -ForegroundColor White
Write-Host "🏢 Registry: artifacts-local.i2cinc.com" -ForegroundColor Yellow