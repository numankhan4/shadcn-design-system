#!/bin/bash

# I2C Production Deploymenteecho "🔨 Building design tokens..."
pnpm --filter @c4/design-tokens run build:enhancedo "🔨 Building design tokens..."
pnpm --filter @c4/design-tokens run build:enhancedcript
# Deploys Component4 Design System to I2C infrastructure

set -e

echo "🏢 I2C Component4 Design System Deployment"
echo "============================================"

# Load I2C production environment
source .env.i2c-production

echo "📍 Target Server: ${VM_IP}"
echo "🌐 Target URL: ${STORYBOOK_URL}"
echo "📁 Installation Path: ${INSTALLATION_PATH}"
echo ""

# Validate environment variables
if [ -z "$VM_IP" ] || [ -z "$INSTALLATION_PATH" ] || [ -z "$STORYBOOK_URL" ]; then
    echo "❌ Error: Missing required environment variables"
    echo "Please check .env.i2c-production file"
    exit 1
fi

# Configure URLs for I2C environment
echo "🔧 Configuring URLs for I2C infrastructure..."
export STORYBOOK_URL="https://c4-reactui.i2cinc.com"
export DEMO_URL="https://c4-reactui.i2cinc.com/demo"
export NODE_ENV="production"

# Update documentation URLs
echo "📝 Updating documentation URLs..."
node scripts/update-docs-urls.js

# Install dependencies
echo "📦 Installing dependencies..."
pnpm install --frozen-lockfile

# Build design tokens
echo "🎨 Building design tokens..."
pnpm --filter @c4/design-tokens run build:enhanced

# Build React components
echo "🧩 Building React components..."
pnpm --filter @c4/reactui run build

# Build Storybook for production
echo "📚 Building Storybook..."
pnpm --filter @c4/reactui run build-storybook

# Build demo app (if exists)
echo "🖥️ Building demo app..."
if [ -d "apps/demo" ]; then
    pnpm --filter demo run build
fi

# Create deployment package
echo "📦 Creating deployment package..."
DEPLOY_DIR="dist-i2c-deployment"
rm -rf $DEPLOY_DIR
mkdir -p $DEPLOY_DIR

# Copy Storybook build
if [ -d "packages/reactui/storybook-static" ]; then
    cp -r packages/reactui/storybook-static/* $DEPLOY_DIR/
    echo "✅ Storybook files copied"
fi

# Copy demo build (if exists) to /demo subfolder
if [ -d "apps/demo/dist" ]; then
    mkdir -p $DEPLOY_DIR/demo
    cp -r apps/demo/dist/* $DEPLOY_DIR/demo/
    echo "✅ Demo app files copied"
elif [ -d "apps/demo/.next" ]; then
    mkdir -p $DEPLOY_DIR/demo
    cp -r apps/demo/.next/* $DEPLOY_DIR/demo/
    echo "✅ Next.js demo files copied"
fi

# Copy nginx configuration
cp deployment/nginx/i2c-nginx.conf $DEPLOY_DIR/nginx.conf
echo "✅ Nginx configuration copied"

# Create deployment info file
cat > $DEPLOY_DIR/deployment-info.json << EOF
{
  "deploymentDate": "$(date -u +%Y-%m-%dT%H:%M:%SZ)",
  "version": "$(node -p "require('./package.json').version")",
  "environment": "i2c-production",
  "urls": {
    "storybook": "${STORYBOOK_URL}",
    "demo": "${DEMO_URL}"
  },
  "infrastructure": {
    "vmIP": "${VM_IP}",
    "installationPath": "${INSTALLATION_PATH}",
    "database": "${DB_CONNECTION}"
  }
}
EOF

echo ""
echo "🎉 Build completed successfully!"
echo "📂 Deployment files ready in: $DEPLOY_DIR"
echo ""
echo "📋 Next Steps:"
echo "1. Copy contents of '$DEPLOY_DIR' to server: ${VM_IP}:${INSTALLATION_PATH}"
echo "2. Update nginx configuration on server"
echo "3. Restart nginx service"
echo "4. Verify deployment at: ${STORYBOOK_URL}"
echo ""
echo "🔧 SCM Team Instructions:"
echo "   scp -r $DEPLOY_DIR/* user@${VM_IP}:${INSTALLATION_PATH}/"
echo "   ssh user@${VM_IP} 'sudo systemctl reload nginx'"