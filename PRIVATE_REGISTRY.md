# 📦 Private NPM Registry Setup for @c4 Design System

This guide explains how to configure and use the private Nexus repository for publishing and consuming @c4 packages while maintaining access to public npm packages.

## 🏗️ **Architecture Overview**

```
┌─────────────────────────────────────────────────────────────┐
│                    NPM Registry Strategy                     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  📦 Public Packages (React, TypeScript, etc.)              │
│  ├── Registry: https://registry.npmjs.org/                 │
│  └── Access: Public, no authentication                     │
│                                                             │
│  🏢 @c4 Scoped Packages (@c4/design-tokens, @c4/reactui)   │
│  ├── Registry: artifacts-local.i2cinc.com                  │
│  ├── Access: Private, requires authentication              │
│  └── Scope: @c4/*                                          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## ⚙️ **Configuration Files**

### 1. Root `.npmrc` Configuration

```ini
# NPM Registry Configuration for @c4 Design System
# =============================================================================

# DEFAULT REGISTRY (Public NPM) - for React, TypeScript, etc.
registry=https://registry.npmjs.org/

# PRIVATE REGISTRY (@c4 scope) - for @c4/design-tokens & @c4/reactui
@c4:registry=https://artifacts-local.i2cinc.com/repository/dd-npm-private/

# Authentication for private registry (use environment variable in production)
//artifacts-local.i2cinc.com/repository/dd-npm-private/:_authToken=${NPM_TOKEN}

# Security settings
//artifacts-local.i2cinc.com/repository/dd-npm-private/:always-auth=true
strict-ssl=true

# Workspace configuration
shamefully-hoist=true
enable-pre-post-scripts=true
prefer-frozen-lockfile=true
auto-install-peers=true
```

### 2. Package.json `publishConfig`

Both packages include `publishConfig` to ensure they're published to the correct registry:

```json
{
  "name": "@c4/design-tokens",
  "publishConfig": {
    "registry": "https://artifacts-local.i2cinc.com/repository/dd-npm-private/",
    "access": "restricted"
  }
}
```

## 🔐 **Authentication Setup**

### For Development (Local Machine)

**Option 1: Environment Variable (Recommended)**
```powershell
# PowerShell
$env:NPM_TOKEN = "NpmToken.945d27da-49a1-34da-99f2-ab9274372824"

# Bash
export NPM_TOKEN="NpmToken.945d27da-49a1-34da-99f2-ab9274372824"
```

**Option 2: Direct in .npmrc (Less Secure)**
```ini
//artifacts-local.i2cinc.com/repository/dd-npm-private/:_authToken=NpmToken.945d27da-49a1-34da-99f2-ab9274372824
```

### For CI/CD (GitHub Actions)

Add `NPM_TOKEN` as a repository secret and use it in workflows:

```yaml
- name: Setup authentication
  run: |
    echo "//artifacts-local.i2cinc.com/repository/dd-npm-private/:_authToken=${{ secrets.NPM_TOKEN }}" >> .npmrc

- name: Publish packages
  run: |
    pnpm --filter @c4/design-tokens publish
    pnpm --filter @c4/reactui publish
  env:
    NPM_TOKEN: ${{ secrets.NPM_TOKEN }}
```

## 🚀 **Publishing Packages**

### Using the Automated Script

**PowerShell:**
```powershell
# Dry run (test without publishing)
.\scripts\publish-private.ps1 -DryRun

# Publish with version bump
.\scripts\publish-private.ps1 -Version "1.0.0"

# Publish without building (if already built)
.\scripts\publish-private.ps1 -SkipBuild
```

**Bash:**
```bash
# Dry run (test without publishing)
./scripts/publish-private.sh --dry-run

# Publish with version bump
./scripts/publish-private.sh --version "1.0.0"

# Publish without building (if already built)
./scripts/publish-private.sh --skip-build
```

### Manual Publishing

```bash
# Set authentication
export NPM_TOKEN="your-token-here"

# Build packages
pnpm --filter @c4/design-tokens run build:enhanced
pnpm --filter @c4/reactui run build

# Publish to private registry
pnpm --filter @c4/design-tokens publish
pnpm --filter @c4/reactui publish
```

## 📥 **Installing Packages**

### For Team Members

**Setup .npmrc in project or globally:**
```ini
@c4:registry=https://artifacts-local.i2cinc.com/repository/dd-npm-private/
//artifacts-local.i2cinc.com/repository/dd-npm-private/:_authToken=${NPM_TOKEN}
```

**Install packages:**
```bash
# Public packages work as usual
npm install react typescript tailwindcss

# @c4 packages come from private registry
npm install @c4/design-tokens @c4/reactui

# Or install everything together
npm install react @c4/design-tokens @c4/reactui
```

### For New Projects

1. **Copy .npmrc configuration:**
   ```bash
   cp .npmrc.example .npmrc
   ```

2. **Set authentication token:**
   ```bash
   export NPM_TOKEN="your-token-here"
   ```

3. **Install dependencies:**
   ```bash
   npm install @c4/design-tokens @c4/reactui
   ```

## 🛠️ **Troubleshooting**

### Common Issues

**❌ "Unable to authenticate" error:**
```bash
# Check if NPM_TOKEN is set
echo $NPM_TOKEN

# Verify registry configuration
npm config get @c4:registry

# Test authentication
npm whoami --registry=https://artifacts-local.i2cinc.com/repository/dd-npm-private/
```

**❌ "Package not found" error:**
```bash
# Verify package exists in private registry
npm view @c4/design-tokens --registry=https://artifacts-local.i2cinc.com/repository/dd-npm-private/

# Check if using correct registry for @c4 scope
npm config get @c4:registry
```

**❌ "ENOTFOUND" network error:**
```bash
# Check if you're connected to I2C network/VPN
ping artifacts-local.i2cinc.com

# Verify SSL settings
npm config get strict-ssl
```

### Debug Commands

```bash
# Show all npm configuration
npm config list

# Show registry for specific scope
npm config get @c4:registry

# Test package installation
npm install @c4/design-tokens --dry-run

# View package info from private registry
npm view @c4/design-tokens --registry=https://artifacts-local.i2cinc.com/repository/dd-npm-private/
```

## 🔒 **Security Best Practices**

### ✅ **Do:**
- Use environment variables for authentication tokens
- Set tokens in CI/CD secrets, not in code
- Use scoped registries to limit private access
- Enable `always-auth` and `strict-ssl`
- Regularly rotate authentication tokens

### ❌ **Don't:**
- Commit `.npmrc` files with hardcoded tokens
- Share authentication tokens in chat/email
- Use the same token across multiple projects
- Disable SSL verification
- Store tokens in version control

## 📊 **Registry Behavior Summary**

| Package Type | Example | Registry | Authentication |
|--------------|---------|----------|----------------|
| Public packages | `react`, `typescript`, `lodash` | registry.npmjs.org | None required |
| @c4 packages | `@c4/design-tokens`, `@c4/reactui` | artifacts-local.i2cinc.com | NPM_TOKEN required |
| Other scoped | `@types/node`, `@babel/core` | registry.npmjs.org | None required |

## 🚀 **Next Steps**

1. **Set up authentication** with your NPM_TOKEN
2. **Test installation** of @c4 packages in a new project
3. **Configure CI/CD** with the provided GitHub Actions examples
4. **Train team members** on the new registry setup
5. **Monitor usage** through Nexus repository manager

---

📝 **Need Help?** Contact the DevOps team or check the Nexus repository manager at `artifacts-local.i2cinc.com`