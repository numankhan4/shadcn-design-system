# CI/CD Pipeline - C4 Design System

Complete CI/CD pipeline documentation for the C4 Design System monorepo with automated quality checks, deployment strategies, and rollback procedures.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Pipeline Quality Checks](#pipeline-quality-checks)
- [Branching Strategy](#branching-strategy)
- [Environment Triggers](#environment-triggers)
- [Environment Variables](#environment-variables)
- [Local Development Setup](#local-development-setup)
- [Rollback Mechanism](#rollback-mechanism)
- [Version Tagging](#version-tagging)
- [Developer Onboarding](#developer-onboarding)
- [Troubleshooting](#troubleshooting)

---

## 🎯 Overview

### Repository Information
- **Repository**: https://bitbucket.i2cinc.com/scm/grap/c4-design-system.git
- **CI/CD Tool**: Bitbucket Pipelines
- **Container Platform**: Docker & Docker Compose
- **Package Manager**: pnpm
- **Build System**: Turbo (monorepo orchestration)

### Monorepo Structure
```
c4-design-system/
├── packages/
│   ├── design-tokens/    → C4 Tokens (Design tokens & CSS variables)
│   ├── icons/            → C4 Icons (Icon library & explorer)
│   └── reactui/          → C4 React UI (Storybook components)
└── apps/
    └── demo/             → C4 Demo App (Next.js demo application)
```

### Deployment Environments

| Environment | Branch | Trigger | Domain |
|-------------|--------|---------|--------|
| **Development** | `dev` | Pull Request to dev | `*.mycardplace.com` (dev) |
| **QA** | `qa` | Push from dev to qa | `*.mycardplace.com` (qa) |
| **Staging** | `staging` | Merge from qa to staging | `*.mycardplace.com` (stg) |
| **Production** | `master` | Merge from staging to master | `*.i2cinc.com` |

---

## 🔍 Pipeline Quality Checks

The CI/CD pipeline implements **automated quality gates** that must pass before deployment:

### 1. 🔍 Linting Check
**Purpose**: Enforce coding standards across all packages

```yaml
Step: lint-check
Tool: ESLint
Scope: All packages and apps
```

**What it checks:**
- Code style consistency
- Potential bugs and anti-patterns
- React best practices
- TypeScript/JavaScript conventions

**Failure behavior**: Pipeline stops immediately if linting errors are found

**How to fix locally:**
```bash
# Run linting
pnpm run lint

# Some errors can be auto-fixed
pnpm --filter @c4/reactui run lint --fix
pnpm --filter @c4/icons run lint --fix
```

---

### 2. 🔎 TypeScript Type Check
**Purpose**: Catch type errors at build time

```yaml
Step: type-check
Tool: TypeScript Compiler (tsc)
Scope: All TypeScript packages
```

**What it checks:**
- Type correctness
- Interface compliance
- Missing types
- Type inference issues

**Packages checked:**
- ✅ `@c4/design-tokens` - Token type definitions
- ✅ `@c4/icons` - Icon component types
- ✅ `@c4/reactui` - Component prop types
- ✅ `demo` - Next.js app types

**Failure behavior**: Pipeline stops if any type errors are found

**How to fix locally:**
```bash
# Check types in all packages
pnpm --filter @c4/design-tokens run build:ts
pnpm --filter @c4/reactui run build
pnpm --filter demo run build

# Or use turbo to check all at once
pnpm run build
```

---

### 3. 📚 Storybook Build Verification
**Purpose**: Ensure component documentation is up-to-date and error-free

```yaml
Step: storybook-build-check
Tool: Storybook Builder
Scope: @c4/reactui package
```

**What it checks:**
- Story files syntax
- Component imports
- MDX documentation
- Asset loading
- Build errors

**Artifacts produced:**
- `packages/reactui/storybook-static/` - Deployable Storybook build

**Failure behavior**: Pipeline stops if Storybook build fails

**How to fix locally:**
```bash
# Build Storybook locally
pnpm --filter @c4/reactui run storybook:build

# Or run Storybook in dev mode to see errors
pnpm --filter @c4/reactui run storybook
```

---

### 4. ✅ Run All Tests
**Purpose**: Execute unit tests and integration tests

```yaml
Step: test-all
Tool: Jest / Testing Library
Scope: All packages with tests
```

**What it checks:**
- Component unit tests
- Integration tests
- Snapshot tests (optional)

**Failure behavior**: Currently logs test results but doesn't fail pipeline

**How to fix locally:**
```bash
# Run all tests
pnpm run test

# Run tests for specific package
pnpm --filter @c4/reactui run test
```

---

### 5. 🔨 Build All Packages
**Purpose**: Build production-ready artifacts

```yaml
Step: build-all
Tool: Turbo + pnpm
Scope: All packages and apps
```

**What it builds:**
- Design tokens → `packages/design-tokens/dist/`
- Icons → `packages/icons/dist/`
- React UI → `packages/reactui/dist/`
- Demo app → `apps/demo/.next/`

**Failure behavior**: Pipeline stops if build fails

**Artifacts preserved:**
- `packages/*/dist/**`
- `apps/demo/.next/**`

---

### Pipeline Quality Gate Flow

```
┌─────────────────┐
│  🔍 Linting     │ → ESLint
└────────┬────────┘
         ↓
┌─────────────────┐
│  🔎 Type Check  │ → TypeScript
└────────┬────────┘
         ↓
┌─────────────────┐
│  📚 Storybook   │ → Build Verification
└────────┬────────┘
         ↓
┌─────────────────┐
│  ✅ Tests       │ → Jest/Testing Library
└────────┬────────┘
         ↓
┌─────────────────┐
│  🔨 Build       │ → Production Artifacts
└────────┬────────┘
         ↓
┌─────────────────┐
│  🐳 Docker      │ → Container Images
└────────┬────────┘
         ↓
┌─────────────────┐
│  🚀 Deploy      │ → Environment
└─────────────────┘
```

**Important**: If any quality check fails, the pipeline stops immediately and deployment does not occur.

---

## 🔀 Branching Strategy

### Git Flow Overview

```
feature/* ──PR──→ dev ──push──→ qa ──merge──→ staging ──merge──→ master
                   ↓            ↓              ↓                  ↓
                  DEV          QA            STG                PROD
```

### Branch Hierarchy

1. **Feature Branches** (`feature/*`)
   - Created from: `dev`
   - Purpose: Individual feature development
   - Merged to: `dev` via Pull Request
   - Naming: `feature/component-name`, `feature/bug-fix-123`

2. **Development Branch** (`dev`)
   - Purpose: Active development and testing
   - Deployments: Automatic on PR and push
   - Testing: Developer testing
   - Stability: May have breaking changes

3. **QA Branch** (`qa`)
   - Purpose: Quality assurance testing
   - Deployments: Automatic on push from dev
   - Testing: QA team validation
   - Stability: Feature complete, minor bugs expected

4. **Staging Branch** (`staging`)
   - Purpose: Pre-production validation
   - Deployments: Automatic on merge from qa
   - Testing: Final validation before production
   - Stability: Production-ready code only

5. **Master Branch** (`master`)
   - Purpose: Production deployment
   - Deployments: Automatic on merge from staging
   - Testing: Production monitoring
   - Stability: Stable, thoroughly tested code
   - **Version tagging applied automatically**

---

## 🚀 Environment Triggers

### Complete Deployment Matrix

| App | Dev Trigger | Dev URL |
|-----|-------------|---------|
| **C4 Tokens** | PR → `dev` | https://c4-tokens-dev.mycardplace.com |
| **C4 Icons** | PR → `dev` | https://c4-icons-dev.mycardplace.com |
| **C4 React UI** | PR → `dev` | https://c4-reactui-dev.mycardplace.com |
| **C4 Demo** | PR → `dev` | https://c4-demo-dev.mycardplace.com |

| App | QA Trigger | QA URL |
|-----|------------|--------|
| **C4 Tokens** | Push `dev` → `qa` | https://c4-tokens-qa.mycardplace.com |
| **C4 Icons** | Push `dev` → `qa` | https://c4-icons-qa.mycardplace.com |
| **C4 React UI** | Push `dev` → `qa` | https://c4-reactui-qa.mycardplace.com |
| **C4 Demo** | Push `dev` → `qa` | https://c4-demo-qa.mycardplace.com |

| App | Staging Trigger | Staging URL |
|-----|-----------------|-------------|
| **C4 Tokens** | Merge `qa` → `staging` | https://c4-tokens-stg.mycardplace.com |
| **C4 Icons** | Merge `qa` → `staging` | https://c4-icons-stg.mycardplace.com |
| **C4 React UI** | Merge `qa` → `staging` | https://c4-reactui-stg.mycardplace.com |
| **C4 Demo** | Merge `qa` → `staging` | https://c4-demo-stg.mycardplace.com |

| App | Production Trigger | Production URL |
|-----|--------------------|----------------|
| **C4 Tokens** | Merge `staging` → `master` | https://c4-tokens.i2cinc.com |
| **C4 Icons** | Merge `staging` → `master` | https://c4-icons.i2cinc.com |
| **C4 React UI** | Merge `staging` → `master` | https://c4-reactui.i2cinc.com |
| **C4 Demo** | Merge `staging` → `master` | https://c4-demo.i2cinc.com |

---

### Triggering Deployments

#### 1. Development Deployment
```bash
# Create feature branch
git checkout -b feature/new-button dev

# Make changes and commit
git add .
git commit -m "feat: add new button component"

# Push and create Pull Request
git push origin feature/new-button

# Create PR to dev branch in Bitbucket
# Pipeline runs automatically:
# → Lint → Type Check → Storybook Build → Tests → Build → Deploy to Dev
```

#### 2. QA Deployment
```bash
# After dev PR is merged, push to QA
git checkout qa
git pull origin qa
git merge dev
git push origin qa

# Pipeline runs automatically
# → Lint → Type Check → Storybook Build → Tests → Build → Deploy to QA
```

#### 3. Staging Deployment
```bash
# After QA approval, merge to staging
git checkout staging
git pull origin staging
git merge qa
git push origin staging

# Pipeline runs automatically
# → Lint → Type Check → Storybook Build → Tests → Build → Deploy to Staging
```

#### 4. Production Deployment
```bash
# After staging validation, merge to master
git checkout master
git pull origin master
git merge staging
git push origin master

# Pipeline runs automatically
# → Lint → Type Check → Storybook Build → Tests → Build → Deploy to Production
# → Version tagging applied automatically (prod-vYYYY.MM.DD-HHMMSS)
```

---

## 🔐 Environment Variables

### Environment Configuration Files

Each environment has its own configuration file:

```
.env.dev.example         → Copy to .env.dev
.env.qa.example          → Copy to .env.qa
.env.staging.example     → Copy to .env.staging
.env.production.example  → Copy to .env.production
```

### Required Variables by Environment

#### Development (`.env.dev`)
```bash
# Build Configuration
NODE_ENV=development
BUILD_ENV=dev
DOCKER_BUILDKIT=1
COMPOSE_PROJECT_NAME=c4-dsm-dev

# Application URLs
NEXT_PUBLIC_TOKENS_URL=https://c4-tokens-dev.mycardplace.com
NEXT_PUBLIC_ICONS_URL=https://c4-icons-dev.mycardplace.com
NEXT_PUBLIC_REACTUI_URL=https://c4-reactui-dev.mycardplace.com
NEXT_PUBLIC_DEMO_URL=https://c4-demo-dev.mycardplace.com

# Storybook Configuration
STORYBOOK_TOKENS_URL=https://c4-tokens-dev.mycardplace.com
STORYBOOK_ICONS_URL=https://c4-icons-dev.mycardplace.com

# API Configuration (if needed)
NEXT_PUBLIC_API_URL=https://api-dev.mycardplace.com
API_KEY=dev_api_key_here

# Feature Flags
ENABLE_DEBUG=true
ENABLE_SOURCE_MAPS=true
```

#### QA (`.env.qa`)
```bash
# Build Configuration
NODE_ENV=production
BUILD_ENV=qa
DOCKER_BUILDKIT=1
COMPOSE_PROJECT_NAME=c4-dsm-qa

# Application URLs
NEXT_PUBLIC_TOKENS_URL=https://c4-tokens-qa.mycardplace.com
NEXT_PUBLIC_ICONS_URL=https://c4-icons-qa.mycardplace.com
NEXT_PUBLIC_REACTUI_URL=https://c4-reactui-qa.mycardplace.com
NEXT_PUBLIC_DEMO_URL=https://c4-demo-qa.mycardplace.com

# Storybook Configuration
STORYBOOK_TOKENS_URL=https://c4-tokens-qa.mycardplace.com
STORYBOOK_ICONS_URL=https://c4-icons-qa.mycardplace.com

# API Configuration
NEXT_PUBLIC_API_URL=https://api-qa.mycardplace.com
API_KEY=qa_api_key_here

# Feature Flags
ENABLE_DEBUG=false
ENABLE_SOURCE_MAPS=true
```

#### Staging (`.env.staging`)
```bash
# Build Configuration
NODE_ENV=production
BUILD_ENV=staging
DOCKER_BUILDKIT=1
COMPOSE_PROJECT_NAME=c4-dsm-staging

# Application URLs
NEXT_PUBLIC_TOKENS_URL=https://c4-tokens-stg.mycardplace.com
NEXT_PUBLIC_ICONS_URL=https://c4-icons-stg.mycardplace.com
NEXT_PUBLIC_REACTUI_URL=https://c4-reactui-stg.mycardplace.com
NEXT_PUBLIC_DEMO_URL=https://c4-demo-stg.mycardplace.com

# Storybook Configuration
STORYBOOK_TOKENS_URL=https://c4-tokens-stg.mycardplace.com
STORYBOOK_ICONS_URL=https://c4-icons-stg.mycardplace.com

# API Configuration
NEXT_PUBLIC_API_URL=https://api-stg.mycardplace.com
API_KEY=staging_api_key_here

# Feature Flags
ENABLE_DEBUG=false
ENABLE_SOURCE_MAPS=false
```

#### Production (`.env.production`)
```bash
# Build Configuration
NODE_ENV=production
BUILD_ENV=production
DOCKER_BUILDKIT=1
COMPOSE_PROJECT_NAME=c4-dsm-prod

# Application URLs
NEXT_PUBLIC_TOKENS_URL=https://c4-tokens.i2cinc.com
NEXT_PUBLIC_ICONS_URL=https://c4-icons.i2cinc.com
NEXT_PUBLIC_REACTUI_URL=https://c4-reactui.i2cinc.com
NEXT_PUBLIC_DEMO_URL=https://c4-demo.i2cinc.com

# Storybook Configuration
STORYBOOK_TOKENS_URL=https://c4-tokens.i2cinc.com
STORYBOOK_ICONS_URL=https://c4-icons.i2cinc.com

# API Configuration
NEXT_PUBLIC_API_URL=https://api.i2cinc.com
API_KEY=prod_api_key_here

# Feature Flags
ENABLE_DEBUG=false
ENABLE_SOURCE_MAPS=false
```

### Docker-specific Variables

```bash
# Docker Build Arguments
DOCKER_BUILDKIT=1              # Enable BuildKit for faster builds
COMPOSE_DOCKER_CLI_BUILD=1     # Use Docker CLI for compose builds

# Container Configuration
COMPOSE_PROJECT_NAME=c4-dsm-{env}  # Namespace containers by environment
COMPOSE_PARALLEL_LIMIT=4            # Parallel build limit

# Port Mappings (Development only)
TOKENS_PORT=3001
ICONS_PORT=3002
REACTUI_PORT=6006
DEMO_PORT=3000
```

### Bitbucket Pipeline Variables

Configure these in **Bitbucket Repository Settings → Pipelines → Repository Variables**:

| Variable Name | Description | Secured |
|---------------|-------------|---------|
| `DOCKER_HUB_USERNAME` | Docker Hub username (if needed) | ❌ |
| `DOCKER_HUB_TOKEN` | Docker Hub access token | ✅ |
| `NPM_TOKEN` | Private npm registry token | ✅ |
| `SLACK_WEBHOOK` | Slack notification webhook | ✅ |
| `SENTRY_DSN` | Sentry error tracking DSN | ✅ |

---

## 💻 Local Development Setup

### Prerequisites

- **Node.js**: 20.x or higher
- **pnpm**: Latest version
- **Docker**: 20.10 or higher
- **Docker Compose**: 2.0 or higher
- **Git**: Latest version

### Initial Setup

```bash
# 1. Clone the repository
git clone https://bitbucket.i2cinc.com/scm/grap/c4-design-system.git
cd c4-design-system

# 2. Install dependencies
corepack enable
corepack prepare pnpm@latest --activate
pnpm install

# 3. Build all packages
pnpm run build

# 4. Setup environment files
cp .env.dev.example .env.dev
cp .env.qa.example .env.qa
cp .env.staging.example .env.staging
cp .env.production.example .env.production

# Edit .env files with your local configuration
```

### Running Locally (Without Docker)

```bash
# Run demo app
pnpm run dev

# Run Storybook
pnpm run storybook

# Run all dev servers
pnpm run watch
```

### Running Locally (With Docker)

#### Development Environment
```bash
# Build and start all services
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up --build

# Start specific service
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up c4-demo-dev

# View logs
docker-compose logs -f c4-demo-dev

# Stop all services
docker-compose down
```

#### QA Environment (Local Testing)
```bash
# Build and start QA environment
docker-compose -f docker-compose.yml -f docker-compose.qa.yml up --build

# Access at:
# - Tokens: http://localhost:3001
# - Icons: http://localhost:3002
# - React UI: http://localhost:6006
# - Demo: http://localhost:3000
```

### Testing Before Deployment

```bash
# 1. Run linting
pnpm run lint

# 2. Run type checking
pnpm run build

# 3. Build Storybook
pnpm --filter @c4/reactui run storybook:build

# 4. Run tests
pnpm run test

# 5. Test Docker build (for specific environment)
docker-compose -f docker-compose.yml -f docker-compose.dev.yml build

# 6. Test Docker deployment locally
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up
```

---

## 🔄 Rollback Mechanism

### Production Rollback Strategy

#### Method 1: Git Revert (Recommended)

```bash
# 1. Identify the problematic commit
git log --oneline master

# 2. Revert the commit (creates new commit)
git revert <commit-hash>

# 3. Push to trigger re-deployment
git push origin master

# Pipeline automatically:
# → Runs quality checks
# → Builds previous working version
# → Deploys to production
```

**Advantages:**
- ✅ Preserves git history
- ✅ Automatic quality checks run
- ✅ Clear audit trail
- ✅ Can revert the revert later

#### Method 2: Docker Image Rollback (Fast)

```bash
# 1. List recent Docker images
docker images | grep c4-dsm

# 2. Identify previous working image tag
# Example: c4-dsm-demo:prod-v2024.10.20-143022

# 3. Tag previous image as latest
docker tag c4-dsm-demo:prod-v2024.10.20-143022 c4-dsm-demo:latest

# 4. Restart containers with previous image
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d c4-demo-prod

# 5. Verify deployment
curl -I https://c4-demo.i2cinc.com
```

**Advantages:**
- ✅ Very fast (minutes)
- ✅ No code changes needed
- ✅ Can test old version immediately

**Disadvantages:**
- ⚠️ Git history doesn't match deployed code
- ⚠️ Must update git afterward to match

#### Method 3: Branch Rollback

```bash
# 1. Create rollback branch from previous working commit
git checkout master
git log --oneline  # Find working commit
git checkout -b rollback/to-working-version <commit-hash>

# 2. Force push to master (DANGEROUS - requires approval)
git push origin rollback/to-working-version:master --force

# 3. Pipeline automatically re-deploys
```

**Advantages:**
- ✅ Complete environment rollback
- ✅ Quality checks run automatically

**Disadvantages:**
- ⚠️ Requires force push approval
- ⚠️ Rewrites git history (dangerous)
- ⚠️ Should only be used in emergencies

### Rollback Checklist

Before rolling back production:

- [ ] **Identify the issue**: Confirm the problem is deployment-related
- [ ] **Check logs**: Review application and container logs
- [ ] **Notify team**: Alert stakeholders about rollback
- [ ] **Choose method**: Select appropriate rollback strategy
- [ ] **Execute rollback**: Follow method steps carefully
- [ ] **Verify**: Test that rollback fixed the issue
- [ ] **Monitor**: Watch metrics and logs closely
- [ ] **Post-mortem**: Document what went wrong and why

### Preventing Rollbacks

✅ **Use staging environment**: Thoroughly test before production
✅ **Automated quality checks**: Lint, type check, build verification
✅ **Feature flags**: Deploy code disabled, enable when ready
✅ **Gradual rollouts**: Deploy to subset of users first
✅ **Monitoring**: Set up alerts for errors and performance issues

---

## 🏷️ Version Tagging

### Automatic Version Tagging on Production

When code is deployed to production (merge to `master`), the pipeline **automatically creates a version tag**:

```yaml
Step: tag-production-release
Format: prod-vYYYY.MM.DD-HHMMSS
Example: prod-v2024.10.21-143022
```

### Tag Format Explanation

```
prod-v2024.10.21-143022
│     │         └─ Time (14:30:22)
│     └─ Date (October 21, 2024)
└─ Environment prefix
```

### Viewing Production Tags

```bash
# List all production tags
git tag | grep prod-v

# Show latest production tag
git describe --tags --abbrev=0 master

# View tag details
git show prod-v2024.10.21-143022
```

### Using Tags for Rollback

```bash
# Rollback to specific production version
git checkout prod-v2024.10.21-143022

# Create rollback branch
git checkout -b rollback/to-oct-21-version

# Merge to master to deploy
git checkout master
git merge rollback/to-oct-21-version
git push origin master
```

### Manual Version Tagging (Optional)

```bash
# Create semantic version tag
git tag -a v1.2.3 -m "Release version 1.2.3"
git push origin v1.2.3

# Create release notes tag
git tag -a release-2024-10-21 -m "October 2024 release"
git push origin release-2024-10-21
```

### Tag Management

```bash
# List all tags
git tag -l

# Delete local tag
git tag -d prod-v2024.10.21-143022

# Delete remote tag (be careful!)
git push origin --delete prod-v2024.10.21-143022

# Sync tags from remote
git fetch --tags
```

---

## 👨‍💻 Developer Onboarding

### Day 1: Environment Setup

1. **Request Access**
   - [ ] Bitbucket repository access
   - [ ] Docker Hub credentials (if needed)
   - [ ] Private npm registry access
   - [ ] Slack channel invitation

2. **Install Required Tools**
   ```bash
   # Install Node.js 20.x
   # Download from: https://nodejs.org/

   # Install pnpm
   corepack enable
   corepack prepare pnpm@latest --activate

   # Install Docker Desktop
   # Download from: https://www.docker.com/products/docker-desktop

   # Verify installations
   node --version    # Should be 20.x
   pnpm --version    # Should be latest
   docker --version  # Should be 20.10+
   ```

3. **Clone and Setup**
   ```bash
   # Clone repository
   git clone https://bitbucket.i2cinc.com/scm/grap/c4-design-system.git
   cd c4-design-system

   # Install dependencies
   pnpm install

   # Build all packages
   pnpm run build

   # Setup environment files
   cp .env.dev.example .env.dev
   ```

4. **Test Local Development**
   ```bash
   # Run demo app
   pnpm run dev

   # In another terminal, run Storybook
   pnpm run storybook

   # Open in browser:
   # Demo: http://localhost:3000
   # Storybook: http://localhost:6006
   ```

### Day 2: Docker Setup

1. **Test Docker Build**
   ```bash
   # Build dev environment
   docker-compose -f docker-compose.yml -f docker-compose.dev.yml build

   # Start all services
   docker-compose -f docker-compose.yml -f docker-compose.dev.yml up

   # Verify all apps are accessible
   ```

2. **Learn Deployment Process**
   - Review this CI/CD documentation
   - Walk through branching strategy
   - Practice creating feature branch
   - Create test PR to dev

### Week 1: Development Workflow

1. **Create Your First Feature**
   ```bash
   # Create feature branch
   git checkout -b feature/my-first-component dev

   # Make changes
   # ...

   # Test locally
   pnpm run lint
   pnpm run build
   pnpm --filter @c4/reactui run storybook:build

   # Commit and push
   git add .
   git commit -m "feat: add my first component"
   git push origin feature/my-first-component

   # Create PR to dev in Bitbucket
   ```

2. **Monitor Pipeline**
   - Watch Bitbucket Pipelines run
   - Understand each quality check
   - Fix any failures

3. **Review Deployment**
   - After PR merge, check dev environment
   - Verify your changes at dev URLs

### Useful Commands Reference

```bash
# Development
pnpm run dev              # Run demo app
pnpm run storybook        # Run Storybook
pnpm run watch            # Watch all packages

# Quality Checks
pnpm run lint             # Lint all code
pnpm run build            # Build all packages
pnpm run test             # Run tests

# Docker
docker-compose ps         # List containers
docker-compose logs -f    # Follow logs
docker-compose restart    # Restart services
docker-compose down       # Stop all services

# Git
git status                # Check status
git branch                # List branches
git log --oneline         # View commits
```

---

## 🐛 Troubleshooting

### Pipeline Failures

#### Linting Failures
```
❌ Error: Linting failed!
```

**Solution:**
```bash
# Run linting locally
pnpm run lint

# Fix auto-fixable issues
pnpm --filter @c4/reactui run lint --fix
pnpm --filter @c4/icons run lint --fix

# Commit fixes
git add .
git commit -m "fix: resolve linting errors"
git push
```

#### Type Check Failures
```
❌ Error: TypeScript type checking failed!
```

**Solution:**
```bash
# Check types locally
pnpm run build

# Check specific package
pnpm --filter @c4/reactui run build

# Fix type errors in your IDE
# Commit fixes
git add .
git commit -m "fix: resolve type errors"
git push
```

#### Storybook Build Failures
```
❌ Error: Storybook build failed!
```

**Solution:**
```bash
# Build Storybook locally
pnpm --filter @c4/reactui run storybook:build

# Or run Storybook dev to see errors
pnpm --filter @c4/reactui run storybook

# Fix story errors
# Common issues:
# - Missing component imports
# - Incorrect story syntax
# - Missing dependencies

# Commit fixes
git add .
git commit -m "fix: resolve Storybook build errors"
git push
```

#### Docker Build Failures

**Solution:**
```bash
# Clear Docker cache
docker system prune -a

# Rebuild without cache
docker-compose -f docker-compose.yml -f docker-compose.dev.yml build --no-cache

# Check Dockerfile syntax
# Verify all required files exist
```

### Local Development Issues

#### Ports Already in Use
```
Error: Port 3000 is already in use
```

**Solution:**
```bash
# Find process using port
netstat -ano | findstr :3000  # Windows
lsof -i :3000                  # macOS/Linux

# Kill process or change port in package.json
```

#### Docker Container Won't Start
```
Error: Container c4-demo-dev exited with code 1
```

**Solution:**
```bash
# Check logs
docker-compose logs c4-demo-dev

# Inspect container
docker inspect c4-demo-dev

# Rebuild and restart
docker-compose down
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up --build
```

#### Environment Variables Not Loading

**Solution:**
```bash
# Verify .env file exists
ls -la .env.dev

# Check environment in container
docker-compose exec c4-demo-dev env | grep NEXT_PUBLIC

# Rebuild to load new env vars
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up --build -d
```

---

## 📚 Additional Resources

- **Project README**: [README.md](README.md)
- **Docker Guide**: [CICD_PIPELINE.md](CICD_PIPELINE.md)
- **Bitbucket Pipelines**: [Bitbucket Docs](https://support.atlassian.com/bitbucket-cloud/docs/get-started-with-bitbucket-pipelines/)
- **Docker Compose**: [Docker Docs](https://docs.docker.com/compose/)
- **Turbo**: [Turbo Docs](https://turbo.build/repo/docs)

---

## ✅ Quick Checklist Before Testing Locally

- [ ] All environment files created (`.env.dev`, `.env.qa`, etc.)
- [ ] Dependencies installed (`pnpm install`)
- [ ] All packages build successfully (`pnpm run build`)
- [ ] Linting passes (`pnpm run lint`)
- [ ] TypeScript checks pass (`pnpm run build`)
- [ ] Storybook builds (`pnpm --filter @c4/reactui run storybook:build`)
- [ ] Docker is running
- [ ] Docker images build successfully
- [ ] All containers start without errors
- [ ] All apps accessible at their URLs

---

**Ready to deploy?** Follow the branching strategy and let the automated pipeline handle the rest! 🚀

**Need help?** Contact the DevOps team or refer to the troubleshooting section above.
