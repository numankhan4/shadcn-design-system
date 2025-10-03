# I2C Production Deployment Script (PowerShell)
# Deploys Component4 Design System to I2C infrastructure

param(
    [switch]$SkipBuild = $false
)

Write-Host "🏢 I2C Component4 Design System Deployment" -ForegroundColor Blue
Write-Host "============================================"

# Load I2C production environment
if (Test-Path ".env.i2c-production") {
    Get-Content ".env.i2c-production" | ForEach-Object {
        if ($_ -match "^([^#][^=]+)=(.*)$") {
            [Environment]::SetEnvironmentVariable($matches[1], $matches[2])
        }
    }
}
else {
    Write-Host "❌ Error: .env.i2c-production file not found" -ForegroundColor Red
    exit 1
}

$VM_IP = $env:VM_IP
$INSTALLATION_PATH = $env:INSTALLATION_PATH
$STORYBOOK_URL = $env:STORYBOOK_URL

Write-Host "📍 Target Server: $VM_IP" -ForegroundColor Cyan
Write-Host "🌐 Target URL: $STORYBOOK_URL" -ForegroundColor Cyan
Write-Host "📁 Installation Path: $INSTALLATION_PATH" -ForegroundColor Cyan
Write-Host ""

# Validate environment variables
if (-not $VM_IP -or -not $INSTALLATION_PATH -or -not $STORYBOOK_URL) {
    Write-Host "❌ Error: Missing required environment variables" -ForegroundColor Red
    Write-Host "Please check .env.i2c-production file" -ForegroundColor Yellow
    exit 1
}

# Configure URLs for I2C environment
Write-Host "🔧 Configuring URLs for I2C infrastructure..." -ForegroundColor Blue
$env:STORYBOOK_URL = "https://c4-reactui.i2cinc.com"
$env:DEMO_URL = "https://c4-reactui.i2cinc.com/demo"
$env:NODE_ENV = "production"

# Update documentation URLs
Write-Host "📝 Updating documentation URLs..." -ForegroundColor Blue
node scripts/update-docs-urls.js

if (-not $SkipBuild) {
    # Install dependencies
    Write-Host "📦 Installing dependencies..." -ForegroundColor Blue
    pnpm install --frozen-lockfile

    # Build design tokens
    Write-Host "🎨 Building design tokens..." -ForegroundColor Blue
    pnpm --filter @c4/design-tokens run build:enhanced

    # Build React components
    Write-Host "🧩 Building React components..." -ForegroundColor Blue
    pnpm --filter @c4/reactui run build

    # Build Storybook for production
    Write-Host "📚 Building Storybook..." -ForegroundColor Blue
    pnpm --filter @c4/reactui run build-storybook

    # Build demo app (if exists)
    Write-Host "🖥️ Building demo app..." -ForegroundColor Blue
    if (Test-Path "apps/demo") {
        pnpm --filter demo run build
    }
}

# Create deployment package
Write-Host "📦 Creating deployment package..." -ForegroundColor Blue
$DEPLOY_DIR = "dist-i2c-deployment"

if (Test-Path $DEPLOY_DIR) {
    Remove-Item -Recurse -Force $DEPLOY_DIR
}
New-Item -ItemType Directory -Path $DEPLOY_DIR | Out-Null

# Copy Storybook build
if (Test-Path "packages/reactui/storybook-static") {
    Copy-Item -Recurse "packages/reactui/storybook-static/*" $DEPLOY_DIR
    Write-Host "✅ Storybook files copied" -ForegroundColor Green
}

# Copy demo build (if exists) to /demo subfolder
if (Test-Path "apps/demo/dist") {
    New-Item -ItemType Directory -Path "$DEPLOY_DIR/demo" -Force | Out-Null
    Copy-Item -Recurse "apps/demo/dist/*" "$DEPLOY_DIR/demo"
    Write-Host "✅ Demo app files copied" -ForegroundColor Green
}
elseif (Test-Path "apps/demo/.next") {
    New-Item -ItemType Directory -Path "$DEPLOY_DIR/demo" -Force | Out-Null
    Copy-Item -Recurse "apps/demo/.next/*" "$DEPLOY_DIR/demo"
    Write-Host "✅ Next.js demo files copied" -ForegroundColor Green
}

# Copy nginx configuration
if (Test-Path "deployment/nginx/i2c-nginx.conf") {
    Copy-Item "deployment/nginx/i2c-nginx.conf" "$DEPLOY_DIR/nginx.conf"
    Write-Host "✅ Nginx configuration copied" -ForegroundColor Green
}

# Create deployment info file
$packageJson = Get-Content "package.json" | ConvertFrom-Json
$deploymentInfo = @{
    deploymentDate = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ssZ")
    version        = $packageJson.version
    environment    = "i2c-production"
    urls           = @{
        storybook = $env:STORYBOOK_URL
        demo      = $env:DEMO_URL
    }
    infrastructure = @{
        vmIP             = $VM_IP
        installationPath = $INSTALLATION_PATH
        database         = $env:DB_CONNECTION
    }
} | ConvertTo-Json -Depth 3

$deploymentInfo | Out-File "$DEPLOY_DIR/deployment-info.json"

Write-Host ""
Write-Host "🎉 Build completed successfully!" -ForegroundColor Green
Write-Host "📂 Deployment files ready in: $DEPLOY_DIR" -ForegroundColor Cyan
Write-Host ""
Write-Host "📋 Next Steps:" -ForegroundColor Yellow
Write-Host "1. Copy contents of '$DEPLOY_DIR' to server: ${VM_IP}:${INSTALLATION_PATH}"
Write-Host "2. Update nginx configuration on server"
Write-Host "3. Restart nginx service"
Write-Host "4. Verify deployment at: $STORYBOOK_URL"
Write-Host ""
Write-Host "🔧 SCM Team Instructions:" -ForegroundColor Yellow
Write-Host "   scp -r $DEPLOY_DIR/* user@${VM_IP}:${INSTALLATION_PATH}/" -ForegroundColor Gray
Write-Host "   ssh user@${VM_IP} 'sudo systemctl reload nginx'" -ForegroundColor Gray