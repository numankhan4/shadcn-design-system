# 📋 Changelog & Publication Strategy Guide

**Last Updated**: November 4, 2025  
**Design System Version**: 0.1.0 (First Release)

---

## 📊 Executive Summary

Your design system is now in production! This document outlines:
- ✅ How to track changes with **Changesets**
- ✅ Step-by-step publication workflow
- ✅ Developer commit guidelines
- ✅ Versioning strategy (Semantic Versioning)
- ✅ Release checklist & best practices

---

## 🏗️ Current Architecture

### Monorepo Structure
```
i2c-dsm-monorepo/
├── packages/
│   ├── @c4/design-tokens      # Version 0.1.0 ✅ Published
│   ├── @c4/reactui            # Version 0.1.0 ✅ Published
│   └── @c4/shad-icons         # Version 0.1.0 ✅ Published
└── apps/
    └── demo                    # Demo/showcase app
```

### Linked Packages
⚠️ **UPDATED (Nov 7, 2025)**: `@c4/design-tokens` and `@c4/reactui` are **NO LONGER LINKED**:
- They are now versioned **independently**
- Each can have its own release cycle
- Changes in one don't automatically bump the other
- This allows for more flexible release management

---

## 🔄 Part 1: How to Track Changes with Changesets

### What is a Changeset?

A **changeset** is a file that describes what changed in your code. It's used to:
- ✅ Auto-generate CHANGELOGs
- ✅ Calculate version bumps (major/minor/patch)
- ✅ Track all changes before release

### Step 1: Create a Changeset (Developer Task)

**When to create a changeset:**
- After completing a feature/fix
- Before committing code
- For ANY change that affects package consumers

**Command:**
```bash
pnpm changeset
```

**Interactive Prompts:**

1. **Select which packages changed:**
   ```
   ? Which packages would you like to include? (Press <space> to select)
   ❯ ◯ @c4/design-tokens
     ◯ @c4/reactui
     ◯ demo
   ```
   - ✅ Select the packages that changed
   - Packages are now **independent** (no auto-selection)

2. **Choose the bump type (New Format - Independent Packages):**
   ```
   ? Which packages should have a major bump? (Press <space> to select)
   ❯ ◯ @c4/reactui

   ? Which packages should have a minor bump? (Press <space> to select)
   ❯ ◯ @c4/reactui
   
   ? Which packages should have a patch bump? (Press <space> to select)
   ❯ ◯ @c4/reactui
   ```
   - Select packages for **MAJOR** bump (breaking changes only)
   - Select packages for **MINOR** bump (new features)
   - Select packages for **PATCH** bump (bug fixes)
   - Select only ONE bump type per package

3. **Write the change summary:**
   ```
   ? Write a summary for this change (this will be in the changelogs)
   ✔ Added new Button component with icon support
   ```

**What gets created:**
```
.changeset/
├── adorable-lions-smile.md    # Auto-generated filename
└── config.json
```

**File content example:**
```markdown
---
"@c4/design-tokens": minor
"@c4/reactui": minor
---

Added new Button component with icon support and improved focus states
```

### Step 2: Commit Your Code

```bash
# Stage everything including the changeset
git add .

# Commit with conventional commit message
git commit -m "feat: add Button component with icon support"

# Don't add [skip ci] to commit messages
```

### Step 3: Repeat for Each Change

Each feature/bug fix gets its own changeset:
```
.changeset/
├── adorable-lions-smile.md           # Feature 1
├── dizzy-deers-fly.md               # Feature 2
├── fancy-zebras-dance.md            # Bug fix
└── config.json
```

### View Pending Changes

Before releasing, see what will be published:

```bash
# See all pending changesets
pnpm changeset status

# Output example:
# Major Changes: 0
# Minor Changes: 3
# Patch Changes: 1
```

---

## 🚀 Part 2: Step-by-Step Publication Strategy

### Phase 1: Development (Continuous)

| Step | Who | When | Action |
|------|-----|------|--------|
| 1 | Developer | After completing work | Create changeset with `pnpm changeset` |
| 2 | Developer | Before pushing | Commit code + changeset |
| 3 | Developer | Before PR | Ensure changeset describes changes |
| 4 | Code Reviewer | During PR review | Verify changeset type is correct |
| 5 | Code Reviewer | During PR review | Verify summary is clear |

**⚠️ PR Checklist for Reviewers:**
- [ ] Changeset file created (`.changeset/*.md`)
- [ ] Bump type is correct (patch/minor/major)
- [ ] Summary is clear and professional
- [ ] No multiple changesets for same change

### Phase 2: Release (Usually Weekly/Bi-weekly)

#### Manual Release (Recommended for First Few Releases)

**Prerequisites:**
- [ ] All feature PRs merged to `main` branch
- [ ] All changesets committed and pushed
- [ ] Local `main` branch is up-to-date

**Command:**
```bash
# Step 1: Generate new versions and update CHANGELOGs
pnpm changeset:version

# Step 2: Review generated changes
# - CHANGELOGs updated
# - package.json versions bumped
# - Commit message ready

# Step 3: Build all packages
pnpm build

# Step 4: Verify builds succeeded
# (No errors in dist folders)

# Step 5: Publish to registry
pnpm changeset:publish

# Step 6: Push version commit to main
git push

# Step 7: Create GitHub Release (see below)
```

#### Automated Release (After Stabilization)

Once stable, GitHub Actions automates releases:

```yaml
# .github/workflows/release.yml automatically:
1. Detects changesets on main branch push
2. Runs pnpm changeset:version
3. Builds packages
4. Publishes to npm/private registry
5. Creates GitHub release
6. Updates CHANGELOGs
```

### Phase 3: Post-Release

```bash
# Create GitHub Release (manual for now)
# 1. Go to: https://github.com/i2c-dsm/i2c-dsm-monorepo/releases
# 2. Click "Draft a new release"
# 3. Fill in:
#    - Tag: v0.2.0
#    - Title: Release v0.2.0 - November 2025
#    - Description: Copy from CHANGELOG.md
# 4. Click "Publish release"

# Notify consumers
# - Email team/clients: "New versions released"
# - Update internal docs
# - Notify Slack channel
```

### Release Schedule Example

```
Week 1 (Mon):    Collect feedback
Week 2 (Wed):    Review PRs, run release
Week 3 (Fri):    Monitor for issues
Week 4 (Mon):    Next release cycle
```

---

## 📝 Part 3: Developer Commit Guidelines

### Commit Message Format

Use **Conventional Commits** for clarity:

```
<type>(<scope>): <subject>
<blank line>
<body>
<blank line>
<footer>
```

### Types

| Type | Description | Example |
|------|-------------|---------|
| `feat` | New feature | `feat(button): add icon support` |
| `fix` | Bug fix | `fix(modal): close on escape key` |
| `docs` | Documentation | `docs(readme): update install instructions` |
| `style` | Code style (no logic change) | `style: remove trailing spaces` |
| `refactor` | Refactoring | `refactor(tooltip): simplify positioning` |
| `test` | Tests | `test(button): add hover state tests` |
| `chore` | Build, deps, tooling | `chore: update tailwind to v4` |
| `perf` | Performance | `perf(select): optimize re-renders` |
| `ci` | CI/CD changes | `ci: add storybook build check` |

### Scope

Affected component or package:
```
feat(button): add size variants
feat(design-tokens): add new color palette
feat(modal): improve accessibility
```

### Subject Line Rules

- ✅ Imperative mood: "add" not "added" or "adds"
- ✅ Don't capitalize first letter
- ✅ No period at end
- ✅ Max 50 characters
- ✅ Be specific and descriptive

### Body

Optional but recommended for non-trivial changes:

```
feat(datepicker): add month/year navigation

- Adds dropdown to jump to any month/year
- Improves navigation for date ranges >1 year apart
- Maintains accessibility with keyboard controls
```

### Footer (Breaking Changes)

```
feat(button): remove deprecated button-lg size

BREAKING CHANGE: The button-lg size has been removed.
Use size="lg" instead.

Migration guide:
- Replace: <Button className="button-lg" />
- With: <Button size="lg" />
```

### Complete Example

```bash
git commit -m "feat(button): add loading state with spinner

- Adds new 'loading' prop to disable interaction
- Shows spinner while loading is true
- Maintains focus state for accessibility

Closes #123"
```

### Changeset Summary vs Commit Message

| Aspect | Commit Message | Changeset Summary |
|--------|---|---|
| **Audience** | Developers viewing git history | End users reading CHANGELOG |
| **Format** | Conventional commits | Natural language |
| **Example** | `feat(button): add icon support` | `Added new Button component with icon support` |

---

## 📚 Part 4: Versioning Strategy (Semantic Versioning)

### SemVer: MAJOR.MINOR.PATCH

```
0.1.0 (Current)
├── 0 = MAJOR version (breaking changes)
├── 1 = MINOR version (new features)
└── 0 = PATCH version (bug fixes)
```

### When to Bump Each

| Type | When | Example | Next Version |
|------|------|---------|---|
| **PATCH** | Bug fix, internal improvement | Fixed tooltip positioning | 0.1.1 |
| **MINOR** | New feature, backwards compatible | Added Button size variants | 0.2.0 |
| **MAJOR** | Breaking change | Removed deprecated props | 1.0.0 |

### Path to v1.0.0

```
Current: 0.1.0 (Beta)
├── 0.2.0: More components + tokens
├── 0.3.0: Theming system
├── 0.4.0: Accessibility audit
├── 0.5.0: Documentation
└── 1.0.0: STABLE RELEASE ✅
```

---

## ✅ Part 5: Release Checklist

### Before Release

- [ ] **Code Review Complete**
  - All PRs reviewed and approved
  - No failing tests

- [ ] **Changesets Created**
  ```bash
  pnpm changeset status
  # Should show pending changes
  ```

- [ ] **Documentation Updated**
  - Storybook stories added/updated
  - README reflects new features
  - Breaking changes documented

- [ ] **Testing Complete**
  ```bash
  pnpm run lint
  pnpm run test
  pnpm run build
  ```

- [ ] **Accessibility Check**
  - WCAG 2.1 AA compliance
  - Keyboard navigation works
  - Screen reader tested

### Release Day Checklist

```bash
# 1. Update main branch
git checkout main
git pull origin main

# 2. Check pending changesets
pnpm changeset status

# 3. Generate versions and CHANGELOGs
pnpm changeset:version

# 4. Review generated changes
git diff

# 5. Build all packages
pnpm build

# 6. Verify build artifacts
ls packages/*/dist

# 7. Publish to registry
pnpm changeset:publish

# 8. Push to GitHub
git push origin main

# 9. Create release on GitHub
# See: https://github.com/i2c-dsm/i2c-dsm-monorepo/releases/new

# 10. Announce release
# - Email: team@i2c.com
# - Slack: #design-system channel
# - Internal wiki: Update version table
```

### After Release

- [ ] Monitor for issues (24 hours)
- [ ] Update internal dependency lists
- [ ] Archive release notes
- [ ] Update version in docs/README

---

## 🛠️ Part 6: Automation & Workflows

### GitHub Actions Automation

Your repository already has CI/CD configured:

```yaml
# .github/workflows/release.yml
Automatically triggered on:
- Push to main branch with changesets
- Manual dispatch with release_type selector

Actions performed:
1. Detects changesets
2. Runs pnpm changeset:version
3. Builds packages
4. Tests builds
5. Publishes to registries
6. Creates GitHub release
7. Sends notifications
```

### Local Scripts

```bash
# Available commands:

# Changesets
pnpm changeset           # Create new changeset
pnpm changeset:version  # Generate versions/CHANGELOGs
pnpm changeset:publish  # Publish to registry
pnpm changeset:status   # See pending changes

# Publishing
pnpm publish:private    # Publish to private registry
pnpm publish:dry-run    # Test publish (no upload)

# Building
pnpm build              # Build all packages
pnpm build:tokens       # Build design tokens only
pnpm build:components   # Build components only
```

---

## 🎓 Part 7: Team Guidelines

### For Component Developers

1. **Create a feature branch:**
   ```bash
   git checkout -b feat/my-feature
   ```

2. **Make your changes:**
   - Update components
   - Update Storybook stories
   - Update tests

3. **Create a changeset:**
   ```bash
   pnpm changeset
   # Select component type (minor/patch)
   # Write clear summary
   ```

4. **Commit everything:**
   ```bash
   git add .
   git commit -m "feat(component-name): clear description"
   ```

5. **Push and create PR:**
   ```bash
   git push origin feat/my-feature
   # Create PR with PR template
   ```

6. **Update changeset if needed:**
   - Reviewer might ask to change bump type
   - Edit `.changeset/*.md` and re-commit

### For Release Managers

1. **Schedule release:** Monthly or when critical updates accumulate
2. **Collect PRs:** Verify all changes have changesets
3. **Run release workflow:** Use `pnpm changeset:version`
4. **Review changes:** Check CHANGELOG accuracy
5. **Publish:** Run `pnpm changeset:publish`
6. **Announce:** Email team and update docs

### For Design Token Maintainers

1. **Document token changes** in changeset clearly
2. **Include affected areas:** Colors, spacing, typography, etc.
3. **Provide migration guide** if breaking changes
4. **Update explorer:** Token browser app

---

## 📖 Part 8: Documentation Updates

### When Publishing New Features

Update these files:

1. **CHANGELOG.md** (Auto-generated, but review it!)
   ```markdown
   ## 0.2.0 - November 2025

   ### Added
   - New Button size variants (sm, md, lg)
   - Loading state support
   ```

2. **Storybook Stories** (Auto-deployed)
   ```tsx
   // components/Button/Button.stories.tsx
   export const Loading: Story = {
     args: { loading: true }
   };
   ```

3. **Component README.md** (In each component folder)
   ```markdown
   ## Props

   - `loading` (boolean): Show loading spinner
   ```

4. **Main README.md** (Root project)
   - Update feature list
   - Update version number
   - Update quick start examples

### Breaking Changes Documentation

When releasing a major version:

```markdown
## 🚨 BREAKING CHANGES

### Button Component

**Removed**: `buttonVariant` prop
**Use instead**: `variant="primary"` or `variant="secondary"`

### Migration Example

```tsx
// Before (v0.x)
<Button buttonVariant="primary" />

// After (v1.0)
<Button variant="primary" />
```
```

---

## 🔍 Part 9: Monitoring & Rollback

### Monitor After Release

```bash
# Check npm package
npm view @c4/reactui versions

# Check private registry
curl https://artifacts-local.i2cinc.com/...

# Monitor for issues (24 hours)
# - Check error tracking (Sentry, etc.)
# - Monitor GitHub issues
# - Check Slack #design-system channel
```

### If Issues Found

```bash
# Emergency patch release

# 1. Fix the bug
git checkout -b hotfix/critical-issue
# Make fix...

# 2. Create changeset (PATCH)
pnpm changeset
# Select: patch (0.1.1)

# 3. Merge to main
git merge hotfix/critical-issue

# 4. Release immediately
pnpm changeset:version
pnpm build
pnpm changeset:publish
```

---

## 📊 Part 10: Current Package Status

### Independent Packages (Release Separately)

```
@c4/design-tokens v0.1.0 ✅ (Independent)
@c4/reactui v0.1.0 ✅ (Independent)
```

- **Status**: Both packages now have **independent versioning**
- **Implication**: Each can be released on its own schedule
- **Next release**: Can be different versions for each package

### Other Packages (Release Separately)

```
@c4/icons - Ready when needed
demo - Not published (internal only)
```

---

## 🚨 Common Mistakes to Avoid

| ❌ Mistake | ✅ Solution |
|-----------|-----------|
| Committing without changeset | Always run `pnpm changeset` first |
| Wrong bump type | Reviewers will catch in PR review |
| Forgetting to build before publish | Add build step to workflow |
| Publishing without tests | GitHub Actions will catch failures |
| Multiple changesets for same feature | Combine into one before merging |
| Breaking changes without MAJOR bump | Use `BREAKING CHANGE:` in footer |
| Merging PRs without changesets | Block merge until changeset created |

---

## 📞 Quick Reference

```bash
# Create changeset
pnpm changeset

# Check pending changes
pnpm changeset status

# Generate versions and update CHANGELOGs
pnpm changeset:version

# Publish to registries
pnpm changeset:publish

# Full release cycle (local)
pnpm changeset:version && pnpm build && pnpm changeset:publish

# View git log
git log --oneline --all

# See diff of specific changeset
git diff HEAD~ packages/*/
```

---

## 🎯 Next Steps

1. **Train your team** on this workflow (share this doc)
2. **Establish release cadence** (weekly/bi-weekly)
3. **Set up release branch protection** on GitHub
4. **Monitor first few releases** for issues
5. **Iterate** based on team feedback

---

## 📚 Additional Resources

- [Changesets Documentation](https://github.com/changesets/changesets)
- [Semantic Versioning](https://semver.org/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [GitHub Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases)

---

**Last Updated**: November 4, 2025  
**Next Review**: When v0.2.0 is released
