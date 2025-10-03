# Environment Configuration Guide

This document explains how to configure URLs for different environments in the Component4 Design System.

## 📁 Configuration Files

### `.env` (Local Development)
```bash
# Development URLs (default)
STORYBOOK_URL=http://localhost:6006
DEMO_URL=http://localhost:3000
NODE_ENV=development
```

### `.env.production` (Production Override)
```bash
# Production URLs 
STORYBOOK_URL=https://component4-storybook.netlify.app
DEMO_URL=https://component4-demo.vercel.app
NODE_ENV=production
```

## 🚀 Deployment Configurations

### I2C Production Infrastructure (Primary)
```bash
# .env.i2c-production
STORYBOOK_URL=https://c4-reactui.i2cinc.com
DEMO_URL=https://c4-reactui.i2cinc.com/demo
VM_IP=*.*.13.36
DB_CONNECTION=bodbpri.i2cinc.local:3359/c4-reactui
INSTALLATION_PATH=/usr/local/nginx-rev/html/i2cinc
NODE_ENV=production
```

**Deployment Commands for I2C:**
```bash
# PowerShell (Windows)
./scripts/deploy-i2c.ps1

# Bash (Linux/Mac)  
bash scripts/deploy-i2c.sh
```

**SCM Team Instructions:**
```bash
# Copy files to server
scp -r dist-i2c-deployment/* user@*.*.13.36:/usr/local/nginx-rev/html/i2cinc/

# Update nginx configuration
scp deployment/nginx/i2c-nginx.conf user@*.*.13.36:/etc/nginx/sites-available/c4-reactui.conf

# Enable site and reload nginx
ssh user@*.*.13.36 '
  sudo ln -sf /etc/nginx/sites-available/c4-reactui.conf /etc/nginx/sites-enabled/
  sudo nginx -t
  sudo systemctl reload nginx
'
```

### Netlify (Alternative/Backup)
```toml
# netlify.toml
[build]
  command = "pnpm build:storybook"
  publish = "packages/reactui/storybook-static"

[build.environment]
  STORYBOOK_URL = "https://component4-storybook.netlify.app"
  DEMO_URL = "https://component4-demo.vercel.app"
  NODE_ENV = "production"

[[build.processing]]
  skip_processing = true
```

### Vercel (Alternative/Backup)
```json
// vercel.json
{
  "builds": [
    {
      "src": "apps/demo/package.json",
      "use": "@vercel/node"
    }
  ],
  "env": {
    "STORYBOOK_URL": "https://component4-storybook.netlify.app",
    "DEMO_URL": "https://component4-demo.vercel.app",
    "NODE_ENV": "production"
  }
}
```

### GitHub Actions
```yaml
# .github/workflows/deploy.yml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Environment
        run: |
          echo "STORYBOOK_URL=https://component4-storybook.netlify.app" >> $GITHUB_ENV
          echo "DEMO_URL=https://component4-demo.vercel.app" >> $GITHUB_ENV
          echo "NODE_ENV=production" >> $GITHUB_ENV
      
      - name: Configure URLs
        run: npm run configure:urls
        
      - name: Build
        run: npm run build
```

## 🛠️ Usage Commands

### I2C Production Deployment
```bash
# Full I2C deployment (PowerShell)
npm run deploy:i2c

# Full I2C deployment (Bash)  
npm run deploy:i2c:bash

# Quick build for I2C (skip dependencies)
./scripts/deploy-i2c.ps1 -SkipBuild
```

### Automatic Configuration
```bash
# Configure URLs for current environment (detects I2C automatically)
npm run configure:urls

# Update documentation URLs only  
npm run update-docs-urls

# Configure specifically for I2C
$env:I2C_PRODUCTION="true"; npm run configure:urls
```

### Manual Configuration
```bash
# Set I2C URLs
export STORYBOOK_URL="https://c4-reactui.i2cinc.com"
export DEMO_URL="https://c4-reactui.i2cinc.com/demo"
export I2C_PRODUCTION="true"

# Update documentation
npm run update-docs-urls
```

## 🔄 Build Process Integration

The URL configuration automatically happens during:

1. **Development**: Uses localhost URLs from `.env`
2. **Production**: Detects deployment environment and sets appropriate URLs
3. **Custom**: Uses environment variables if provided

### Pre-build Hooks
- `scripts/configure-urls.sh` - Bash version
- `scripts/configure-urls.ps1` - PowerShell version  
- `scripts/update-docs-urls.js` - Core URL updater

## 📝 Files Updated Automatically

- `README.md` - Root documentation
- `QUICK-START.md` - Quick start guide
- `packages/reactui/README.md` - Component documentation

## 🌐 Environment Detection

The system automatically detects:
- **Netlify**: `NETLIFY=true`
- **Vercel**: `VERCEL=1`  
- **Production**: `NODE_ENV=production`
- **Local**: Default fallback

## 🎯 Best Practices

1. **Never commit production URLs to `.env`**
2. **Use environment-specific configuration files**
3. **Run `npm run configure:urls` before building**
4. **Test URL updates in staging before production**

## 🔍 Troubleshooting

### Links Still Show Localhost
```bash
# Check environment variables
echo $STORYBOOK_URL
echo $DEMO_URL

# Manually update
npm run update-docs-urls
```

### Build Fails with URL Errors
```bash
# Reset to defaults
rm .env
cp .env.example .env
npm run configure:urls
```
