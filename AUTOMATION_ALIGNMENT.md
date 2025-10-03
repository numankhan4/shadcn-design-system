# 🤖 Automation Team Alignment

This document outlines how the @c4/reactui design system has been configured to align with your automation team's existing infrastructure and deployment pipeline.

## 🌿 Branch Structure Alignment

Your automation team uses the following branch structure, which we've now fully adopted:

```
DEV (Development Server)
 ↓
QA (Stable Testing)
 ↓  
STG (Pre-production Staging)
 ↓
master (Production)
```

### Previous vs Current Structure

| Previous | Current | Purpose |
|----------|---------|---------|
| `develop` | `DEV` | Primary development branch |
| `main` | `master` | Production releases |
| N/A | `QA` | Stable testing environment |
| N/A | `STG` | Pre-production staging |

## 🚀 Deployment Pipeline Integration

### Environment Mapping

The GitHub Actions workflows now automatically deploy based on branch pushes:

| Branch | Environment | URL Example | Purpose |
|--------|-------------|-------------|---------|
| `DEV` | dev | `https://dev-dsm.yourdomain.com` | Latest development builds |
| `QA` | qa | `https://qa-dsm.yourdomain.com` | Stable testing builds |
| `STG` | stg | `https://stg-dsm.yourdomain.com` | Pre-production validation |
| `master` | production | `https://c4-reactui.i2cinc.com` | Live production site |

### Automated Deployment Flow

1. **Push to DEV** → Triggers development deployment
2. **Merge DEV → QA** → Deploys to QA environment
3. **Merge QA → STG** → Deploys to staging environment  
4. **Merge STG → master** → Deploys to production + publishes to NPM

## 🔧 Configuration Changes Made

### 1. GitHub Actions Workflows Updated

#### `.github/workflows/pr-checks.yml`
- Updated PR triggers to include `DEV`, `QA`, `STG`, `master` branches
- Removed references to `main` and `develop`

#### `.github/workflows/deploy.yml`  
- Added environment detection logic for all 4 branches
- Configured environment-specific deployment URLs
- Added branch-based deployment triggers
- Updated artifact naming to include environment

### 2. Git Setup Scripts Updated

#### `scripts/setup-git.ps1` (PowerShell)
```powershell
# Creates DEV, QA, STG, master branches
# Sets DEV as default development branch
```

#### `scripts/setup-git.sh` (Bash)  
```bash
# Creates DEV, QA, STG, master branches
# Sets DEV as default development branch
```

### 3. Documentation Updated

#### `GIT_WORKFLOW.md`
- Updated branch strategy to match automation team
- Modified release process documentation
- Updated merge request flow
- Aligned deployment environment descriptions

## 🏃‍♂️ Quick Start for Your Team

### For New Developers

1. **Clone the repository:**
   ```bash
   git clone <repo-url>
   cd i2c-dsm-monorepo
   ```

2. **Run setup script:**
   ```powershell
   # PowerShell
   .\scripts\setup-git.ps1
   ```
   
   ```bash
   # Bash
   ./scripts/setup-git.sh
   ```

3. **Start development:**
   ```bash
   git checkout DEV
   git pull origin DEV
   # Create feature branch from DEV
   git checkout -b feature/your-feature-name
   ```

### Feature Development Workflow

1. **Create feature branch from DEV:**
   ```bash
   git checkout DEV
   git pull origin DEV
   git checkout -b feature/add-new-button
   ```

2. **Develop and test locally:**
   ```bash
   pnpm install
   pnpm run dev          # Start development
   pnpm run storybook    # View components
   ```

3. **Create PR to DEV:**
   - Target branch: `DEV`
   - Triggers automated PR checks
   - Requires code review approval

4. **Merge to DEV:**
   - Automatically deploys to development environment
   - Team can test integration

### Release Process

```
DEV → QA → STG → master
```

1. **DEV to QA:** Weekly stable merges
2. **QA to STG:** After QA validation passes  
3. **STG to master:** After stakeholder approval
4. **master:** Triggers production deployment + NPM publish

## 🎯 Benefits of This Alignment

### ✅ **Seamless Integration**
- No conflicts with existing automation infrastructure
- Consistent branch naming across all projects
- Familiar deployment flow for your team

### ✅ **Automated Quality Gates**
- PR checks on all protected branches
- Environment-specific deployments
- Automated testing and validation

### ✅ **Clear Environments**
- Development (`DEV`) - Latest changes
- Testing (`QA`) - Stable for QA team
- Staging (`STG`) - Pre-production validation
- Production (`master`) - Live system

### ✅ **Developer Experience**
- Familiar Git workflow
- Clear promotion path
- Automated deployments
- Environment consistency

## 🔗 Related Documentation

- [GIT_WORKFLOW.md](./GIT_WORKFLOW.md) - Complete Git workflow guide
- [README.md](./README.md) - Project setup and development
- `.github/workflows/` - GitHub Actions configuration

## 🚀 Next Steps

1. **Configure Server URLs**: Update the deployment URLs in `.github/workflows/deploy.yml` to match your actual server endpoints

2. **Add Server Secrets**: Configure GitHub Secrets for:
   - `DEV_SERVER` - Development server connection
   - `QA_SERVER` - QA server connection  
   - `STG_SERVER` - Staging server connection
   - `I2C_SERVER_IP` - Production server IP
   - `I2C_SSH_PRIVATE_KEY` - SSH key for deployments

3. **Test Deployment Flow**: Run through one complete cycle (DEV → QA → STG → master) to validate the automation

4. **Team Training**: Share this documentation with your development team

---

**Status:** ✅ **COMPLETE** - Design system is now fully aligned with automation team's infrastructure and ready for multi-developer collaboration.