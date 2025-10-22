# CI/CD Pipeline Documentation

Complete guide for the C4 Design System CI/CD pipeline with Bitbucket Pipelines and Docker deployment.

## 📋 Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Environments](#environments)
- [Branch Strategy](#branch-strategy)
- [Deployment Process](#deployment-process)
- [Pipeline Configuration](#pipeline-configuration)
- [Deployment Scripts](#deployment-scripts)
- [Troubleshooting](#troubleshooting)

## 🎯 Overview

The C4 Design System monorepo uses **Bitbucket Pipelines** for CI/CD with **Docker** containers for consistent deployments across all environments.

### Key Features

✅ **4 Independent Apps** - Tokens, Icons, React UI (Storybook), Demo
✅ **4 Environments** - Dev, QA, Staging, Production
✅ **Automated Deployments** - Triggered by branch actions
✅ **Parallel Builds** - All apps deploy simultaneously
✅ **Environment URLs** - Each app has dedicated URLs per environment
✅ **Docker-based** - Consistent environments from dev to prod

## 🏗️ Architecture

### Repository
```
https://bitbucket.i2cinc.com/scm/grap/c4-design-system.git
```

### Monorepo Structure
```
c4-design-system/
├── packages/
│   ├── design-tokens/    → C4 Tokens
│   ├── icons/            → C4 Icons  
│   └── reactui/          → C4 React UI (Storybook)
└── apps/
    └── demo/             → C4 Demo App
```

### Docker Images
Each app has a dedicated Docker build stage:
- **tokens-production** - Design tokens static site
- **icons-production** - Icon explorer
- **storybook-production** - React UI components (Nginx)
- **demo-production** - Next.js demo app

## 🌐 Environments

### 1. Development (Dev)
**Trigger**: Pull Request to `dev` branch
**Purpose**: Feature development and testing

| App | URL |
|-----|-----|
| C4 Tokens | https://c4-tokens-dev.mycardplace.com |
| C4 Icons | https://c4-icons-dev.mycardplace.com |
| C4 React UI | https://c4-reactui-dev.mycardplace.com |
| C4 Demo | https://c4-demo-dev.mycardplace.com |

### 2. Quality Assurance (QA)
**Trigger**: Push from `dev` to `qa` branch
**Purpose**: QA testing and validation

| App | URL |
|-----|-----|
| C4 Tokens | https://c4-tokens-qa.mycardplace.com |
| C4 Icons | https://c4-icons-qa.mycardplace.com |
| C4 React UI | https://c4-reactui-qa.mycardplace.com |
| C4 Demo | https://c4-demo-qa.mycardplace.com |

### 3. Staging (Stg)
**Trigger**: Merge from `qa` to `staging` branch
**Purpose**: Pre-production validation

| App | URL |
|-----|-----|
| C4 Tokens | https://c4-tokens-stg.mycardplace.com |
| C4 Icons | https://c4-icons-stg.mycardplace.com |
| C4 React UI | https://c4-reactui-stg.mycardplace.com |
| C4 Demo | https://c4-demo-stg.mycardplace.com |

### 4. Production (Prod)
**Trigger**: Merge from `staging` to `master` branch
**Purpose**: Live production environment

| App | URL |
|-----|-----|
| C4 Tokens | https://c4-tokens.i2cinc.com |
| C4 Icons | https://c4-icons.i2cinc.com |
| C4 React UI | https://c4-reactui.i2cinc.com |
| C4 Demo | https://c4-demo.i2cinc.com |

## 🔀 Branch Strategy

### Git Flow
```
feature/* → dev → qa → staging → master
            ↓       ↓      ↓        ↓
           DEV     QA    STG      PROD
```

### Branch Workflow

1. **Feature Development**
   ```bash
   # Create feature branch
   git checkout -b feature/new-component dev
   
   # Make changes and commit
   git add .
   git commit -m "feat: add new component"
   
   # Push and create Pull Request to dev
   git push origin feature/new-component
   ```

2. **Dev Deployment** (Automatic)
   - Create PR to `dev` branch
   - Pipeline runs: Build → Test → Deploy to Dev
   - Review at dev URLs
   - Merge PR to `dev`

3. **QA Deployment** (Automatic)
   ```bash
   # Push from dev to qa
   git checkout qa
   git merge dev
   git push origin qa
   ```
   - Pipeline runs: Build → Test → Deploy to QA
   - QA team tests at QA URLs

4. **Staging Deployment** (Automatic)
   ```bash
   # Merge from qa to staging
   git checkout staging
   git merge qa
   git push origin staging
   ```
   - Pipeline runs: Build → Test → Deploy to Staging
   - Final validation before production

5. **Production Deployment** (Automatic)
   ```bash
   # Merge from staging to master
   git checkout master
   git merge staging
   git push origin master
   ```
   - Pipeline runs: Build → Test → Deploy to Production
   - Live deployment

## 🚀 Deployment Process

### Automatic Deployment (via Bitbucket Pipelines)

#### Step 1: Build All Packages
```yaml
- pnpm install --frozen-lockfile
- pnpm run build
```

#### Step 2: Run Tests
```yaml
- pnpm run lint
- pnpm run test
```

#### Step 3: Build Docker Images (Parallel)
```yaml
- docker-compose -f docker-compose.yml -f docker-compose.{env}.yml build
```

#### Step 4: Deploy All Apps (Parallel)
```yaml
- Deploy C4 Tokens
- Deploy C4 Icons
- Deploy C4 React UI
- Deploy C4 Demo
```

### Manual Deployment (via Scripts)

#### PowerShell Scripts
```powershell
# Deploy to Dev
.\scripts\deploy-dev.ps1 all -Build

# Deploy specific app to QA
.\scripts\deploy-qa.ps1 demo -Build

# Deploy to Staging
.\scripts\deploy-staging.ps1 all -Build

# Deploy to Production (requires confirmation)
.\scripts\deploy-production.ps1 all -Build
```

#### Script Options
```powershell
# Deploy specific app
.\scripts\deploy-dev.ps1 tokens
.\scripts\deploy-dev.ps1 icons
.\scripts\deploy-dev.ps1 reactui
.\scripts\deploy-dev.ps1 demo

# Deploy without building
.\scripts\deploy-dev.ps1 all

# Deploy with build
.\scripts\deploy-dev.ps1 all -Build

# Deploy without git pull
.\scripts\deploy-dev.ps1 all -Build -NoPull
```

## ⚙️ Pipeline Configuration

### Bitbucket Pipelines (`bitbucket-pipelines.yml`)

#### Pipeline Triggers

**Pull Requests to Dev:**
```yaml
pull-requests:
  dev:
    - Build All Packages
    - Run Tests
    - Build Docker Images (Dev)
    - Deploy to Dev (All 4 Apps)
```

**Push to Branches:**
```yaml
branches:
  dev:      → Deploy to Dev
  qa:       → Deploy to QA
  staging:  → Deploy to Staging
  master:   → Deploy to Production
```

#### Parallel Deployment
All 4 apps deploy in parallel for faster deployments:
```yaml
parallel:
  - Deploy C4 Tokens
  - Deploy C4 Icons
  - Deploy C4 React UI
  - Deploy C4 Demo
```

### Docker Compose Files

#### Base Configuration
`docker-compose.yml` - Common configuration

#### Environment-specific
- `docker-compose.dev.yml` - Development overrides
- `docker-compose.qa.yml` - QA overrides
- `docker-compose.staging.yml` - Staging overrides
- `docker-compose.prod.yml` - Production overrides

#### Usage
```bash
# Dev
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up

# QA
docker-compose -f docker-compose.yml -f docker-compose.qa.yml up

# Staging
docker-compose -f docker-compose.yml -f docker-compose.staging.yml up

# Production
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up
```

## 🔧 Deployment Scripts

### Available Scripts

| Script | Purpose | Example |
|--------|---------|---------|
| `deploy-dev.ps1` | Deploy to Dev | `.\scripts\deploy-dev.ps1 all -Build` |
| `deploy-qa.ps1` | Deploy to QA | `.\scripts\deploy-qa.ps1 all -Build` |
| `deploy-staging.ps1` | Deploy to Staging | `.\scripts\deploy-staging.ps1 all -Build` |
| `deploy-production.ps1` | Deploy to Prod | `.\scripts\deploy-production.ps1 all -Build -Confirm` |

### Script Features

✅ **Environment-specific** - Loads correct .env file
✅ **Flexible** - Deploy all apps or specific app
✅ **Git integration** - Auto-pull from branch
✅ **Build option** - Optional rebuild before deploy
✅ **Safety checks** - Production requires confirmation
✅ **Colored output** - Easy-to-read deployment status

## 📝 Environment Variables

### Environment Files
- `.env.dev.example` → Copy to `.env.dev`
- `.env.qa.example` → Copy to `.env.qa`
- `.env.staging.example` → Copy to `.env.staging`
- `.env.production.example` → Copy to `.env.production`

### Required Variables
```bash
# Environment
NODE_ENV=production
BUILD_ENV=qa

# URLs
NEXT_PUBLIC_TOKENS_URL=https://c4-tokens-qa.mycardplace.com
NEXT_PUBLIC_ICONS_URL=https://c4-icons-qa.mycardplace.com
NEXT_PUBLIC_REACTUI_URL=https://c4-reactui-qa.mycardplace.com
NEXT_PUBLIC_DEMO_URL=https://c4-demo-qa.mycardplace.com

# Docker
COMPOSE_PROJECT_NAME=c4-dsm-qa
DOCKER_BUILDKIT=1
```

## 🐛 Troubleshooting

### Pipeline Fails to Build

**Check:**
1. Verify `bitbucket-pipelines.yml` syntax
2. Check build logs in Bitbucket
3. Ensure dependencies are in `pnpm-lock.yaml`
4. Verify Docker service is enabled

**Solution:**
```bash
# Test build locally
pnpm install
pnpm run build
```

### Docker Image Won't Build

**Check:**
1. Dockerfile syntax
2. Build context (`.dockerignore`)
3. Available disk space
4. Docker daemon running

**Solution:**
```bash
# Build locally
docker-compose -f docker-compose.yml -f docker-compose.dev.yml build --no-cache
```

### Container Won't Start

**Check:**
1. Port conflicts
2. Environment variables
3. Container logs
4. Health checks

**Solution:**
```bash
# View logs
docker-compose logs c4-demo-dev

# Check status
docker-compose ps

# Restart
docker-compose restart c4-demo-dev
```

### Wrong URL or Environment

**Check:**
1. Correct `.env.{environment}` file
2. `docker-compose.{environment}.yml` settings
3. Environment variables in container

**Solution:**
```bash
# Verify environment
docker-compose exec c4-demo-dev env | grep NEXT_PUBLIC

# Rebuild with correct env
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up --build -d
```

### Deployment Script Fails

**Check:**
1. Git branch is correct
2. Docker is running
3. `.env` file exists
4. Permissions

**Solution:**
```powershell
# Check current branch
git branch

# Verify Docker
docker ps

# Copy env file
cp .env.dev.example .env.dev

# Run with verbose output
.\scripts\deploy-dev.ps1 all -Build -Verbose
```

## 📊 Monitoring Deployments

### View Pipeline Status
1. Go to Bitbucket repository
2. Click "Pipelines" in sidebar
3. View active/recent builds
4. Click build for detailed logs

### Check Container Status
```bash
# List running containers
docker-compose ps

# View logs
docker-compose logs -f c4-demo-dev

# Check health
docker inspect c4-demo-dev | grep -A 5 Health
```

### Test Deployments
```bash
# Test URL accessibility
curl -I https://c4-demo-dev.mycardplace.com

# Test from container
docker-compose exec c4-demo-dev wget -O- http://localhost:3000
```

## 🔒 Security Best Practices

1. **Never commit `.env` files** - Use `.example` templates
2. **Use secrets management** - Store sensitive data securely
3. **Limit production access** - Require confirmation for prod deploys
4. **Enable health checks** - Monitor container health
5. **Use minimal base images** - Alpine Linux for smaller attack surface
6. **Run as non-root** - Container security best practice
7. **Enable HTTPS** - All production URLs use SSL

## 📚 Additional Resources

- [Bitbucket Pipelines Documentation](https://support.atlassian.com/bitbucket-cloud/docs/get-started-with-bitbucket-pipelines/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [DOCKER.md](DOCKER.md) - Docker setup guide
- [DOCKER_DEV_GUIDE.md](DOCKER_DEV_GUIDE.md) - Development best practices
- [README.md](README.md) - Project overview

## 🎯 Quick Reference

### Common Commands
```bash
# View pipeline status
git push origin dev  # Triggers dev pipeline

# Manual deploy to dev
.\scripts\deploy-dev.ps1 all -Build

# Check deployment
curl https://c4-demo-dev.mycardplace.com

# View logs
docker-compose logs -f c4-demo-dev

# Restart service
docker-compose restart c4-demo-dev
```

### Environment Flow
```
PR → dev → qa → staging → master
     ↓      ↓       ↓        ↓
    DEV    QA     STG      PROD
```

### All URLs Summary
```
DEV:     *.mycardplace.com (dev)
QA:      *.mycardplace.com (qa)
STAGING: *.mycardplace.com (stg)
PROD:    *.i2cinc.com
```

---

**Need help?** Contact the DevOps or automation team.
