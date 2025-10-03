# Pre-build script to configure URLs based on environment
# PowerShell version for Windows

Write-Host "🔧 Configuring URLs for environment: $($env:NODE_ENV)" -ForegroundColor Blue

# Check if we have environment-specific overrides
if ($env:I2C_PRODUCTION -eq "true" -or (Test-Path ".env.i2c-production")) {
    Write-Host "🏢 I2C Production environment detected" -ForegroundColor Green
    
    # Load I2C production environment
    if (Test-Path ".env.i2c-production") {
        Get-Content ".env.i2c-production" | ForEach-Object {
            if ($_ -match "^([^#][^=]+)=(.*)$") {
                [Environment]::SetEnvironmentVariable($matches[1], $matches[2])
            }
        }
    }
    
    # Set I2C URLs if not already set
    if (-not $env:STORYBOOK_URL) {
        $env:STORYBOOK_URL = "https://c4-reactui.i2cinc.com"
        Write-Host "🌐 Using I2C Storybook URL: $env:STORYBOOK_URL" -ForegroundColor Cyan
    }
    
    if (-not $env:DEMO_URL) {
        $env:DEMO_URL = "https://c4-reactui.i2cinc.com/demo"
        Write-Host "🌐 Using I2C Demo URL: $env:DEMO_URL" -ForegroundColor Cyan
    }
}
elseif ($env:VERCEL -eq "1" -or $env:NETLIFY -eq "true" -or $env:NODE_ENV -eq "production") {
    Write-Host "📦 Generic Production environment detected" -ForegroundColor Green
    
    # Set production URLs if not already set
    if (-not $env:STORYBOOK_URL) {
        $env:STORYBOOK_URL = "https://component4-storybook.netlify.app"
        Write-Host "🌐 Using default production Storybook URL: $env:STORYBOOK_URL" -ForegroundColor Cyan
    }
    
    if (-not $env:DEMO_URL) {
        $env:DEMO_URL = "https://component4-demo.vercel.app"
        Write-Host "🌐 Using default production Demo URL: $env:DEMO_URL" -ForegroundColor Cyan
    }
}
else {
    Write-Host "💻 Development environment" -ForegroundColor Yellow
}

# Update documentation with configured URLs
Write-Host "📝 Updating documentation URLs..." -ForegroundColor Blue
node scripts/update-docs-urls.js

Write-Host "✅ URL configuration complete!" -ForegroundColor Green