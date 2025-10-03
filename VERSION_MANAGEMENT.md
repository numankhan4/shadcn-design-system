# 📋 Version Management Guide

This document explains the comprehensive version management system implemented for the @c4 design system using Changesets.

## 🎯 **Overview**

The design system now uses **Changesets** for professional version management, providing:
- **Automated versioning** based on semantic versioning
- **Automated changelog generation** with GitHub integration
- **Coordinated releases** across multiple packages
- **Release automation** via GitHub Actions

## 🔄 **Workflow Overview**

```mermaid
graph TB
    A[Developer makes changes] --> B[Create changeset]
    B --> C[Commit & Push to DEV]
    C --> D[Create PR to master]
    D --> E[PR merged to master]
    E --> F[GitHub Actions triggered]
    F --> G[Version bumped automatically]
    G --> H[Packages published to private registry]
    H --> I[GitHub Release created]
    I --> J[Changelog updated]
```

## 🚀 **Daily Workflow for Developers**

### 1. Making Changes with Version Impact

When you make changes that should trigger a new release:

```bash
# Make your code changes
git checkout -b feature/add-new-button

# After making changes, create a changeset
pnpm changeset

# Follow the interactive prompts:
# 1. Select which packages changed (@c4/design-tokens, @c4/reactui)
# 2. Choose the type of change (major, minor, patch)
# 3. Write a summary of the changes

# Commit everything including the changeset
git add .
git commit -m "feat: add new button component"
git push origin feature/add-new-button
```

### 2. Understanding Change Types

**Major (Breaking Changes) - 1.0.0 → 2.0.0**
- Removing or changing existing APIs
- Changing component props that break existing usage
- Removing design tokens

**Minor (New Features) - 1.0.0 → 1.1.0**
- Adding new components
- Adding new design tokens
- Adding new optional props to existing components

**Patch (Bug Fixes) - 1.0.0 → 1.0.1**
- Fixing bugs without changing APIs
- Updating documentation
- Performance improvements

### 3. Example Changeset Creation

```bash
$ pnpm changeset

🦋  Which packages would you like to include?
◉ @c4/design-tokens
◉ @c4/reactui

🦋  Which packages should have a major bump?
◯ @c4/design-tokens
◯ @c4/reactui

🦋  Which packages should have a minor bump?
◉ @c4/design-tokens
◉ @c4/reactui

🦋  Please enter a summary for this change:
Add new Button sizes (xs, xl) and improve accessibility

🦋  Is this your desired changeset?
◉ Yes
```

This creates a file like `.changeset/bright-foxes-dance.md`:

```markdown
---
"@c4/design-tokens": minor
"@c4/reactui": minor
---

Add new Button sizes (xs, xl) and improve accessibility

- Added xs and xl size variants for Button component
- Improved ARIA labels and keyboard navigation
- Updated design tokens with new size specifications
```

## 🤖 **Automated Release Process**

### When PRs are Merged to Master

1. **GitHub Actions Detects Changes**
   - Scans for pending changesets
   - Builds all packages

2. **Version Calculation**
   - Automatically calculates new versions based on changesets
   - Updates package.json files
   - Generates CHANGELOG.md

3. **Publishing**
   - Publishes to private Nexus registry
   - Creates GitHub releases with notes
   - Tags the commit with version numbers

4. **Cleanup**
   - Removes consumed changesets
   - Updates lockfiles

### Release Outputs

After a successful release, you'll see:
- **Updated versions** in package.json files
- **New entries** in CHANGELOG.md
- **Git tags** for each package version
- **GitHub releases** with auto-generated notes
- **Published packages** in your private registry

## 📊 **Version Management Commands**

### Check Version Status
```bash
# See what changes are pending
pnpm changeset:status

# Detailed view of pending changes
pnpm version:check
```

### Manual Release Process
```bash
# 1. Apply version changes locally
pnpm changeset:version

# 2. Build packages
pnpm build

# 3. Publish to registry
pnpm changeset:publish

# Or do all in one command
pnpm version:release
```

### Emergency Releases
```bash
# For hotfixes that need immediate release
pnpm changeset --empty  # Creates empty changeset
# Edit the changeset file manually
pnpm changeset:version
pnpm version:release
```

## 🔧 **Configuration**

### Changeset Configuration (`.changeset/config.json`)

```json
{
  "changelog": ["@changesets/changelog-github", { "repo": "your-org/c4-monorepo" }],
  "baseBranch": "DEV",
  "linked": [["@c4/design-tokens", "@c4/reactui"]],
  "access": "restricted",
  "ignore": ["c4-monorepo", "demo"]
}
```

**Key Settings:**
- **`linked`**: Both packages always version together
- **`baseBranch`**: Uses DEV as the base branch for comparisons
- **`access: "restricted"`**: For private registry publishing
- **`ignore`**: Excludes root monorepo and demo from versioning

### Package Dependencies

When `@c4/reactui` depends on `@c4/design-tokens`, Changesets automatically:
- Updates the dependency version in reactui's package.json
- Ensures compatible version ranges
- Handles peer dependency updates

## 📈 **Version History & Tracking**

### Viewing Version History
```bash
# See all published versions
npm view @c4/design-tokens versions --json

# View specific version info
npm view @c4/reactui@1.2.0

# Check what's installed
pnpm list @c4/design-tokens @c4/reactui
```

### Release Notes

All releases include:
- **Automated changelog** from changeset summaries
- **GitHub releases** with linked PRs and commits
- **Breaking change warnings** for major versions
- **Migration guides** (when provided in changesets)

## 🚨 **Breaking Change Management**

### Creating Breaking Changes

When making breaking changes:

```bash
pnpm changeset

# Select "major" for packages with breaking changes
# Write detailed migration notes in the changeset summary:
```

**Example breaking change changeset:**

```markdown
---
"@c4/design-tokens": major
"@c4/reactui": major
---

BREAKING: Rename Button color prop to variant

The `color` prop has been renamed to `variant` for consistency.

**Migration:**
```jsx
// Before
<Button color="primary">Click me</Button>

// After  
<Button variant="primary">Click me</Button>
```

**Automatic Migration:**
Use the provided codemod: `npx @c4/reactui-codemods button-color-to-variant`
```

## 🎯 **Best Practices**

### ✅ **Do:**
- Create changesets for every PR that affects published packages
- Write clear, descriptive changeset summaries
- Use appropriate semantic version levels
- Include migration instructions for breaking changes
- Test changes before creating changesets

### ❌ **Don't:**
- Skip changesets for changes that affect consumers
- Use vague changeset descriptions
- Create breaking changes without proper documentation
- Manually edit version numbers in package.json
- Delete changesets that haven't been consumed

## 🔍 **Troubleshooting**

### "No changesets found"
```bash
# Check if you have pending changesets
ls .changeset/*.md

# Create a changeset if missing
pnpm changeset
```

### "Version already exists"
```bash
# Check what's published
npm view @c4/design-tokens versions

# May need to manually bump version or publish as prerelease
```

### "Failed to publish"
```bash
# Check authentication
npm whoami --registry=https://artifacts-local.i2cinc.com/repository/dd-npm-private/

# Verify NPM_TOKEN is set
echo $NPM_TOKEN
```

## 📚 **Additional Resources**

- [Changesets Documentation](https://github.com/changesets/changesets)
- [Semantic Versioning Guide](https://semver.org/)
- [Conventional Commits](https://www.conventionalcommits.org/)

---

🎉 **Your design system now has professional-grade version management!**