#!/usr/bin/env pwsh
# Script to add shadcn/ui components to DSM
param(
    [Parameter(Mandatory=$true)]
    [string]$ComponentName
)

Write-Host "Adding $ComponentName component..." -ForegroundColor Green

# Add the component using shadcn CLI
npx shadcn@latest add $ComponentName

# Fix imports
pnpm run fix:shadcn-imports

# Build the package
Write-Host "Building DSM package..." -ForegroundColor Blue
pnpm build

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Successfully added $ComponentName component!" -ForegroundColor Green
    Write-Host "Don't forget to add exports to src/components/index.ts" -ForegroundColor Yellow
} else {
    Write-Host "❌ Build failed. Please check for errors." -ForegroundColor Red
}
