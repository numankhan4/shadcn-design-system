# Changesets Workflow for C4 Design System

This document explains how to use Changesets for version management and changelog generation in the C4 monorepo.

## Overview

We use [@changesets/cli](https://github.com/changesets/changesets) to manage versions and changelogs across our monorepo packages. This ensures consistent versioning and automatically generates changelogs from your changes.

## Quick Start

### Adding a Changeset

When you've made changes that should be released:

```bash
# Create a new changeset
pnpm changeset
```

This will prompt you to:
1. Select which packages changed
2. Choose the bump type (major/minor/patch)
3. Write a summary of the changes

### Version Bump & Changelog Generation

When ready to release (typically done by maintainers):

```bash
# Generate new versions and update CHANGELOGs
pnpm changeset:version

# Build packages
pnpm build

# Publish to registry
pnpm changeset:publish
```

Or use the combined command:

```bash
pnpm version:release
```

## Detailed Workflow

### 1. During Development

Work on your feature branch as normal. When you're ready to commit:

```bash
# Make your changes
git add .
git commit -m "feat: add new component"

# Add a changeset describing the change
pnpm changeset
```

**Changeset Selection:**
- Select affected packages (e.g., `@c4/reactui`, `@c4/design-tokens`)
- Choose version bump type:
  - **major**: Breaking changes (1.0.0 → 2.0.0)
  - **minor**: New features (0.1.0 → 0.2.0)
  - **patch**: Bug fixes (0.1.0 → 0.1.1)

**Write Good Summaries:**
```markdown
# Good ✅
Added AsyncButton component with timeout and error handling

# Better ✅✅
Added AsyncButton component
- Automatic loading states during async operations
- Timeout configuration with default 30s
- Error handling with retry capability
- Success state visual feedback

# Avoid ❌
Added stuff
```

Commit the changeset file:

```bash
git add .changeset/*.md
git commit -m "chore: add changeset for AsyncButton"
```

### 2. Code Review

Reviewers should check:
- ✅ Changeset file exists in `.changeset/`
- ✅ Correct packages are selected
- ✅ Appropriate version bump (major/minor/patch)
- ✅ Clear, descriptive summary
- ✅ Breaking changes are documented

### 3. After Merging to Main

Maintainers will periodically create releases:

```bash
# Switch to main and pull latest
git checkout main
git pull

# Generate versions and CHANGELOGs
pnpm changeset:version

# Review the changes
git diff

# Commit version bumps
git add .
git commit -m "chore: version packages"

# Build all packages
pnpm build

# Publish (to private registry)
pnpm changeset:publish

# Push changes and tags
git push --follow-tags
```

## Version Strategy

### Semantic Versioning

We follow [SemVer](https://semver.org/):

- **Major (X.0.0)**: Breaking changes
  - Removing components or props
  - Changing prop types incompatibly
  - Renaming components/exports
  - Removing CSS classes

- **Minor (0.X.0)**: New features (non-breaking)
  - Adding new components
  - Adding new props (with defaults)
  - Adding new variants/sizes
  - Improving accessibility

- **Patch (0.0.X)**: Bug fixes
  - Fixing bugs
  - Documentation updates
  - Performance improvements
  - Internal refactoring

### Pre-1.0 Versioning

Until we reach 1.0.0:
- Minor releases (0.X.0) may include breaking changes
- We're in beta/stabilization phase
- API may change based on feedback

After 1.0.0:
- Strict SemVer adherence
- Breaking changes only in major versions
- Stable, production-ready API

## Changeset Configuration

See `.changeset/config.json` for current configuration:

```json
{
  "changelog": "@changesets/changelog-github",
  "commit": false,
  "linked": [["@c4/design-tokens", "@c4/reactui"]],
  "access": "restricted",
  "baseBranch": "main",
  "updateInternalDependencies": "patch"
}
```

**Key Settings:**
- `linked`: design-tokens and reactui versions stay in sync
- `access: "restricted"`: Private npm registry
- `commit: false`: Manual commit control
- `updateInternalDependencies: "patch"`: Auto-bump dependents

## Storybook Changelog

The Storybook changelog (`packages/reactui/src/stories/Getting-Started/Changelog.mdx`) should be manually updated to reflect the latest release. After running `changeset:version`, copy relevant entries from `packages/reactui/CHANGELOG.md` to the Storybook changelog.

### Updating Storybook Changelog

```bash
# After version bump
pnpm changeset:version

# 1. Check generated CHANGELOG.md
cat packages/reactui/CHANGELOG.md

# 2. Update Storybook Changelog.mdx
# Copy relevant sections to src/stories/Getting-Started/Changelog.mdx

# 3. Commit both
git add packages/reactui/CHANGELOG.md
git add packages/reactui/src/stories/Getting-Started/Changelog.mdx
git commit -m "docs: update changelog for v0.2.0"
```

## Common Commands

```bash
# Create a new changeset
pnpm changeset

# Check changeset status
pnpm changeset:status

# Verbose status with details
pnpm version:check

# Generate versions (no publish)
pnpm changeset:version

# Publish to registry
pnpm changeset:publish

# Full release workflow
pnpm version:release

# Dry run publish (test)
pnpm publish:dry-run
```

## Examples

### Example 1: Bug Fix

```bash
# Fix a bug in Button component
# ...make changes...

pnpm changeset
# Select: @c4/reactui
# Type: patch
# Summary: "Fixed hover state color contrast issue in Button component"

git add .
git commit -m "fix(button): correct hover state contrast"
git push
```

### Example 2: New Component

```bash
# Add new Card component
# ...create component...

pnpm changeset
# Select: @c4/reactui
# Type: minor
# Summary: "Added Card component with multiple variants and sizes"

git add .
git commit -m "feat: add Card component"
git push
```

### Example 3: Breaking Change

```bash
# Remove deprecated prop
# ...make changes...

pnpm changeset
# Select: @c4/reactui
# Type: major
# Summary: "BREAKING: Removed deprecated 'color' prop from Button. Use 'variant' instead."

git add .
git commit -m "feat!: remove deprecated Button color prop"
git push
```

## CI/CD Integration

Our GitHub Actions workflow will:
1. Check for changesets on PRs
2. Generate preview of version changes
3. Auto-publish on main branch merge
4. Create GitHub releases with changelog

## Best Practices

### ✅ Do

- Add changeset for every user-facing change
- Write clear, detailed summaries
- Choose appropriate version bump
- Document breaking changes explicitly
- Link to issues/PRs in summaries
- Update Storybook changelog after release

### ❌ Don't

- Skip changesets for features/fixes
- Write vague summaries ("updated stuff")
- Use wrong version bump type
- Commit without reviewing changeset
- Forget to document breaking changes
- Leave changesets in main branch

## Troubleshooting

### No Changesets in PR

```bash
# Check if changeset exists
ls .changeset/*.md

# If missing, create one
pnpm changeset
```

### Wrong Version Bump

```bash
# Delete the changeset
rm .changeset/[wrong-changeset].md

# Create new one
pnpm changeset
```

### Changeset Not Detected

```bash
# Check changeset status
pnpm changeset:status

# Verify file format
cat .changeset/[changeset-name].md
```

### Merge Conflicts in CHANGELOG

```bash
# After resolving package.json conflicts
# Regenerate changelogs
pnpm changeset:version

# Review and commit
git add .
git commit -m "chore: resolve changelog conflicts"
```

## Support

For questions or issues:
- 📚 [Changesets Documentation](https://github.com/changesets/changesets)
- 💬 Ask in team chat
- 🐛 Report issues in repository

---

**Remember**: Good changesets lead to good changelogs, which help users understand what changed and how to upgrade! 🎉
