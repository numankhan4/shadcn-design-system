# CI/CD Quick Reference

Quick commands and checklist for C4 Design System deployment.

---

## ✅ Pre-Deployment Checklist

Before testing locally or deploying, ensure:

- [x] ✅ **Linting configured** - ESLint setup for all packages
- [x] ✅ **Type checking configured** - TypeScript checks in pipeline
- [x] ✅ **Storybook build verification** - Automated component documentation check
- [x] ✅ **Automated testing** - Pipeline runs all quality checks
- [x] ✅ **Version tagging** - Automatic tagging on production deployment
- [x] ✅ **Rollback mechanism** - Git revert and Docker rollback strategies
- [x] ✅ **Documentation** - Complete CI-CD.md with all details

---

## 🚀 Quick Commands

### Local Testing (Before Deployment)

```powershell
# Run complete pre-deployment test suite
pnpm run test:before-deploy
```

This single command runs:
1. ✅ Prerequisites check (Node.js, pnpm, Docker)
2. ✅ Environment configuration check
3. ✅ Dependency installation
4. ✅ **Linting** (ESLint)
5. ✅ **Type checking** (TypeScript)
6. ✅ **Storybook build verification**
7. ✅ Tests (optional)
8. ✅ Docker build test
9. ✅ Docker container test
10. ✅ Endpoint accessibility test

### Manual Quality Checks

```bash
# 1. Linting
pnpm run lint

# 2. Type Checking
pnpm run build

# 3. Storybook Build
pnpm --filter @c4/reactui run storybook:build

# 4. Tests
pnpm run test
```

## 🌐 Environment URLs

### Development
- **Tokens**: https://c4-tokens-dev.mycardplace.com
- **Icons**: https://c4-icons-dev.mycardplace.com
- **React UI**: https://c4-reactui-dev.mycardplace.com
- **Demo**: https://c4-demo-dev.mycardplace.com

### QA
- **Tokens**: https://c4-tokens-qa.mycardplace.com
- **Icons**: https://c4-icons-qa.mycardplace.com
- **React UI**: https://c4-reactui-qa.mycardplace.com
- **Demo**: https://c4-demo-qa.mycardplace.com

### Staging
- **Tokens**: https://c4-tokens-stg.mycardplace.com
- **Icons**: https://c4-icons-stg.mycardplace.com
- **React UI**: https://c4-reactui-stg.mycardplace.com
- **Demo**: https://c4-demo-stg.mycardplace.com

### Production
- **Tokens**: https://c4-tokens.i2cinc.com
- **Icons**: https://c4-icons.i2cinc.com
- **React UI**: https://c4-reactui.i2cinc.com
- **Demo**: https://c4-demo.i2cinc.com

## 🔀 Deployment Flow

### Development (Dev)
```bash
# 1. Create feature branch
git checkout -b feature/my-feature dev

# 2. Make changes and test locally
pnpm run test:before-deploy

# 3. Commit and push
git add .
git commit -m "feat: add new feature"
git push origin feature/my-feature

# 4. Create PR to dev in Bitbucket
# → Pipeline runs automatically:
#    - Lint → Type Check → Storybook → Tests → Build → Deploy
```

### QA
```bash
git checkout qa
git merge dev
git push origin qa
# → Auto-deploys to QA environment
```

### Staging
```bash
git checkout staging
git merge qa
git push origin staging
# → Auto-deploys to Staging environment
```

### Production
```bash
git checkout master
git merge staging
git push origin master
# → Auto-deploys to Production
# → Automatic version tag created: prod-vYYYY.MM.DD-HHMMSS
```

---

## 🔄 Rollback (Production)

### Method 1: Git Revert (Recommended)
```bash
git log --oneline master
git revert <commit-hash>
git push origin master
# → Pipeline auto-deploys reverted version
```

### Method 2: Docker Image Rollback (Fast)
```bash
docker images | grep c4-dsm
docker tag c4-dsm-demo:prod-v2024.10.20-143022 c4-dsm-demo:latest
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

### Method 3: Tag Rollback
```bash
git tag | grep prod-v
git checkout prod-v2024.10.20-143022
git checkout -b rollback/to-working-version
git push origin rollback/to-working-version:master
```

---

## 📋 Pipeline Quality Gates

The pipeline **automatically runs** these checks on every deployment:

| Check | Tool | Purpose | Blocks Deployment |
|-------|------|---------|-------------------|
| 🔍 **Linting** | ESLint | Code standards | ✅ Yes |
| 🔎 **Type Check** | TypeScript | Type safety | ✅ Yes |
| 📚 **Storybook Build** | Storybook | Component docs | ✅ Yes |
| ✅ **Tests** | Jest | Unit tests | ⚠️ No (logs only) |
| 🔨 **Build** | Turbo/pnpm | Production artifacts | ✅ Yes |
| 🐳 **Docker Build** | Docker | Container images | ✅ Yes |

**If any check fails**, the pipeline stops and deployment is blocked.

---

## 🚀 Deployment Commands

### Deploy All Apps
```powershell
# Development
.\scripts\deploy-dev.ps1 all -Build

# QA
.\scripts\deploy-qa.ps1 all -Build

# Staging
.\scripts\deploy-staging.ps1 all -Build

# Production (requires confirmation)
.\scripts\deploy-production.ps1 all -Build
```

### Deploy Specific App
```powershell
# Deploy only tokens
.\scripts\deploy-dev.ps1 tokens -Build

# Deploy only icons
.\scripts\deploy-qa.ps1 icons -Build

# Deploy only React UI
.\scripts\deploy-staging.ps1 reactui -Build

# Deploy only demo
.\scripts\deploy-production.ps1 demo -Build -Confirm
```

## 🔧 Docker Commands

### Build Images
```bash
# Development
docker-compose -f docker-compose.yml -f docker-compose.dev.yml build

# QA
docker-compose -f docker-compose.yml -f docker-compose.qa.yml build

# Staging
docker-compose -f docker-compose.yml -f docker-compose.staging.yml build

# Production
docker-compose -f docker-compose.yml -f docker-compose.prod.yml build
```

### Start Services
```bash
# Development
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up -d

# QA
docker-compose -f docker-compose.yml -f docker-compose.qa.yml up -d

# Staging
docker-compose -f docker-compose.yml -f docker-compose.staging.yml up -d

# Production
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

### View Logs
```bash
# All containers
docker-compose logs -f

# Specific app
docker-compose logs -f c4-demo-dev
docker-compose logs -f c4-tokens-qa
docker-compose logs -f c4-reactui-staging
docker-compose logs -f c4-icons-prod
```

### Stop Services
```bash
docker-compose down
```

## 📋 Git Workflow

### Feature Development
```bash
# Create feature branch
git checkout -b feature/new-component dev

# Make changes
git add .
git commit -m "feat: add new component"

# Push and create PR to dev
git push origin feature/new-component
```

### Promote to QA
```bash
git checkout qa
git merge dev
git push origin qa
```

### Promote to Staging
```bash
git checkout staging
git merge qa
git push origin staging
```

### Promote to Production
```bash
git checkout master
git merge staging
git push origin master
```

## 🐛 Troubleshooting

### Common Fixes

#### Linting Errors
```bash
pnpm run lint
# Auto-fix
pnpm --filter @c4/reactui run lint --fix
```

#### Type Errors
```bash
pnpm run build
# Fix in your IDE, then rebuild
```

#### Storybook Errors
```bash
pnpm --filter @c4/reactui run storybook:build
# Or run dev mode to see errors
pnpm run storybook
```

#### Docker Errors
```bash
docker system prune -a
docker-compose build --no-cache
```

### Check Container Status
```bash
docker-compose ps
```

### View Container Logs
```bash
docker-compose logs c4-demo-dev
```

### Restart Container
```bash
docker-compose restart c4-demo-dev
```

### Rebuild Container
```bash
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up --build -d c4-demo-dev
```

### Test URL
```bash
curl -I https://c4-demo-dev.mycardplace.com
```

### View Environment
```bash
docker-compose exec c4-demo-dev env
```

## 📊 Pipeline Status

View in Bitbucket:
```
Repository → Pipelines → View Build Logs
```

## 🔑 Environment Files

```bash
# Copy environment templates
cp .env.dev.example .env.dev
cp .env.qa.example .env.qa
cp .env.staging.example .env.staging
cp .env.production.example .env.production
```

## 📚 Documentation

- **[CI-CD.md](CI-CD.md)** - **NEW!** Complete CI/CD guide with quality gates, rollback, version tagging
- **[CICD_PIPELINE.md](CICD_PIPELINE.md)** - Docker deployment guide
- **[CICD_SETUP_COMPLETE.md](CICD_SETUP_COMPLETE.md)** - Setup summary
- **[README.md](README.md)** - Main documentation

---

## 🏷️ Version Tags

Production deployments automatically create version tags:

```bash
# Format: prod-vYYYY.MM.DD-HHMMSS
# Example: prod-v2024.10.21-143022

# List all production tags
git tag | grep prod-v

# View latest tag
git describe --tags --abbrev=0 master
```

---

## ✨ Summary

**All CI/CD requirements implemented:**

✅ **Linting** - ESLint enforces coding standards  
✅ **Type Checking** - TypeScript catches type errors  
✅ **Storybook Build** - Component documentation verified  
✅ **Branching Strategy** - dev → qa → staging → master  
✅ **Environment Triggers** - Automated deployments  
✅ **Environment Variables** - Complete .env configuration  
✅ **Docker Setup** - Local development with Docker  
✅ **Rollback Mechanism** - Multiple rollback strategies  
✅ **Version Tagging** - Automatic production tags  
✅ **Documentation** - Comprehensive CI-CD.md  

**Ready to deploy!** 🚀

---

**Quick Start:**

```bash
# Test everything locally
pnpm run test:before-deploy

# If all tests pass, create PR to dev
git checkout -b feature/my-feature dev
git add .
git commit -m "feat: my changes"
git push origin feature/my-feature

# Create PR in Bitbucket → Pipeline handles the rest!
```
