# 🚀 Developer Guide: Contributing to C4 Design System

**Version**: 1.0  
**Updated**: November 2025

---

## 📋 Quick Checklist for New Contributors

Before submitting code:

- [ ] Feature branch created from `main`
- [ ] Changes follow component guidelines
- [ ] Changeset created with `pnpm changeset`
- [ ] Commit message follows conventions
- [ ] Tests pass: `pnpm build && pnpm test`
- [ ] Storybook story added/updated
- [ ] PR template filled out completely
- [ ] No console errors or warnings
- [ ] Accessibility requirements met

---

## ✅ TypeScript Strict Mode

- Every workspace runs with `strict`, `noImplicitAny`, `strictNullChecks`, and `strictBindCallApply` enabled.
- Keep demo stories and example code typed—use shared helpers instead of `any` where possible.
- Run `pnpm typecheck` before pushing; it executes `tsc --noEmit` across packages and the demo.
- For package-specific debugging, use `pnpm --filter <workspace> typecheck` (icons can be checked with `pnpm exec tsc -p packages/icons/tsconfig.json`).
- Prefer adding explicit types or utility functions over suppressing errors; open an issue if a refactor is required.

---

## 🌿 Git Workflow

### 1. Create Feature Branch

```bash
# Update main branch
git checkout main
git pull origin main

# Create feature branch
git checkout -b feat/component-name
# or for fixes:
git checkout -b fix/issue-description
# or for docs:
git checkout -b docs/update-readme
```

### 2. Branch Naming Convention

| Type     | Format                  | Example                    |
| -------- | ----------------------- | -------------------------- |
| Feature  | `feat/component-name`   | `feat/toast-notification`  |
| Fix      | `fix/issue-description` | `fix/modal-focus-trap`     |
| Docs     | `docs/page-name`        | `docs/accessibility-guide` |
| Refactor | `refactor/area`         | `refactor/button-styling`  |
| Chore    | `chore/task`            | `chore/update-deps`        |

### 3. Make Your Changes

```bash
# Edit files in your branch
# Add tests
# Update stories
# Document changes
```

### 4. Commit with Conventional Format

```bash
git add .

# Format: <type>(<scope>): <subject>
git commit -m "feat(button): add loading state with spinner"

# For multi-line commits:
git commit -m "feat(datepicker): improve keyboard navigation

- Add arrow key support for month/year
- Add Home/End keys for first/last date
- Maintain focus outline for visibility

Closes #456"
```

### Commit Message Types

```bash
# New feature
git commit -m "feat(component): description"

# Bug fix
git commit -m "fix(component): description"

# Documentation only (no code)
git commit -m "docs(storybook): add Button examples"

# Code refactoring (internal improvements)
git commit -m "refactor(component): simplify logic"

# Tests only
git commit -m "test(component): add unit tests for edge cases"

# Build/dependencies
git commit -m "chore(deps): upgrade tailwind to v4"

# Performance improvement
git commit -m "perf(select): optimize re-renders with useMemo"

# CI/CD changes
git commit -m "ci(workflows): add pre-release checks"
```

### 5. Create Changeset

**This is MANDATORY for any change that affects users:**

```bash
# Create changeset file
pnpm changeset

# Follow the prompts:
# 1. Select affected packages
# 2. Choose bump type (patch/minor/major)
# 3. Write clear summary
```

**Example workflow:**

```
$ pnpm changeset
? Which packages would you like to include?
❯ ◉ @c4/design-tokens
  ◉ @c4/reactui

? What kind of change is this for @c4/design-tokens?
❯ patch
  minor
  major

? Write a summary for this change:
Added new Toast component with auto-dismiss capability

✅ Created: .changeset/adorable-lions-smile.md
```

### 6. Verify Your Work

```bash
# Build everything
pnpm build

# Run tests
pnpm test

# Run linter
pnpm lint

# Check for TypeScript errors
pnpm run type-check

# View Storybook locally
pnpm run dev:storybook
# → http://localhost:6006
```

### 7. Push and Create PR

```bash
# Push feature branch
git push origin feat/component-name

# Go to GitHub and create Pull Request
# Use the PR template to describe your changes
```

---

## 📝 Changeset Quick Guide

### Why Changesets?

- ✅ Auto-generates CHANGELOGs
- ✅ Tracks what changed in human-readable format
- ✅ Calculates version bumps automatically
- ✅ Required for ANY change that releases

### When to Create a Changeset

| Change Type           | Changeset Needed?    |
| --------------------- | -------------------- |
| New component         | ✅ Yes (minor)       |
| Component enhancement | ✅ Yes (minor)       |
| Bug fix               | ✅ Yes (patch)       |
| Design token update   | ✅ Yes (minor/patch) |
| Storybook story       | ✅ Yes (patch)       |
| Internal refactoring  | ✅ Yes (patch)       |
| Documentation         | ✅ Yes (patch)       |
| Tests only            | ✅ Yes (patch)       |
| README update         | ❌ No (internal)     |
| Comment improvements  | ❌ No (internal)     |

### How to Create a Changeset

```bash
# Navigate to repo root
cd /path/to/i2c-dsm-monorepo

# Create changeset
pnpm changeset

# Answer prompts:
# (1) Which packages changed?
#     Space to select, Enter to confirm
#     Usually: @c4/design-tokens AND @c4/reactui

# (2) What kind of change?
#     patch (0.1.1) = bug fix, internal change
#     minor (0.2.0) = new feature
#     major (1.0.0) = breaking change

# (3) Summary?
#     ONE sentence describing the change
#     Written for end users, not developers
```

### Example Changesets

```bash
# Good changeset summary
✅ "Added new Toast component with auto-dismiss and positioning options"
✅ "Fixed dropdown menu closing on scroll"
✅ "Improved Button component focus states for keyboard navigation"

# Bad changeset summary
❌ "Update button" (too vague)
❌ "refactor and fix" (not descriptive)
❌ "technical improvements" (not user-focused)
```

### View Pending Changesets

```bash
# See what will be released
pnpm changeset status

# Output:
# The following packages will be bumped:
# @c4/design-tokens: minor (0.1.0 → 0.2.0)
# @c4/reactui: minor (0.1.0 → 0.2.0)

# Affected files:
# .changeset/adorable-lions-smile.md
# .changeset/dizzy-deers-fly.md
```

### Edit a Changeset

If reviewers ask you to change the bump type:

```bash
# Edit the changeset file
# File path: .changeset/adorable-lions-smile.md

# Before:
---
"@c4/design-tokens": minor
"@c4/reactui": minor
---
Added new Toast component

# After:
---
"@c4/design-tokens": patch
"@c4/reactui": patch
---
Added new Toast component
```

---

## 🧪 Testing Requirements

### Before PR Submission

```bash
# 1. Build check
pnpm build
# Should complete with no errors

# 2. Type check
pnpm run type-check
# Should have 0 errors

# 3. Linting
pnpm lint
# Should have 0 errors/warnings

# 4. Tests (if applicable)
pnpm test
# All tests should pass

# 5. Visual inspection
pnpm run dev:storybook
# Manually verify your component looks correct
```

### Test File Naming

```
components/Button/
├── Button.tsx
├── Button.test.tsx        ✅ Correct
├── Button.stories.tsx
└── useButton.hook.tsx
```

### Minimum Test Coverage

```typescript
// Test file template: components/Button/Button.test.tsx

import { render, screen } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('renders with label', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('handles click events', () => {
    const onClick = jest.fn();
    render(<Button onClick={onClick}>Click</Button>);
    screen.getByText('Click').click();
    expect(onClick).toHaveBeenCalled();
  });

  it('applies custom className', () => {
    const { container } = render(
      <Button className="custom-class">Click</Button>
    );
    expect(container.querySelector('button')).toHaveClass('custom-class');
  });

  it('supports disabled state', () => {
    render(<Button disabled>Click</Button>);
    expect(screen.getByText('Click')).toBeDisabled();
  });
});
```

---

## 🎨 Component Development Checklist

### Code Quality

- [ ] No `console.log()` statements
- [ ] No `any` types (use proper TypeScript)
- [ ] JSDoc comments on public props/methods
- [ ] Consistent code style (ESLint passes)
- [ ] No commented-out code
- [ ] No unused imports

### Accessibility (WCAG 2.1 AA)

- [ ] ARIA labels/roles appropriate
- [ ] Keyboard navigation works (Tab, Enter, Space, Escape)
- [ ] Focus indicators visible
- [ ] Color contrast ratio ≥ 4.5:1
- [ ] Screen reader tested
- [ ] No keyboard traps

### Testing

- [ ] Unit tests written
- [ ] Edge cases covered
- [ ] Integration tests (if applicable)
- [ ] Visual regression tests (Storybook)

### Documentation

- [ ] Storybook stories added
- [ ] Props documented with JSDoc
- [ ] Usage examples provided
- [ ] Accessibility notes included

### Design Tokens

- [ ] Using design tokens for colors
- [ ] Using design tokens for spacing
- [ ] Using design tokens for typography
- [ ] No hardcoded pixel values

---

## 📚 Storybook Stories

### When to Add Stories

- ✅ Every new component
- ✅ Every variant of existing component
- ✅ Edge cases and states
- ✅ Interactive examples

### Story Template

```typescript
// components/Button/Button.stories.tsx

import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// Basic story
export const Primary: Story = {
  args: {
    children: "Click me",
    variant: "primary",
  },
};

// Variant stories
export const Secondary: Story = {
  args: {
    children: "Click me",
    variant: "secondary",
  },
};

// State stories
export const Loading: Story = {
  args: {
    children: "Loading...",
    loading: true,
    disabled: true,
  },
};

export const Disabled: Story = {
  args: {
    children: "Disabled",
    disabled: true,
  },
};

// Interactive story
export const Interactive: Story = {
  args: {
    children: "Click me",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");
    await userEvent.click(button);
  },
};
```

---

## 🐛 Bug Fix Process

### 1. Create Issue (if not already created)

Describe:

- What's broken
- How to reproduce
- Expected behavior
- Actual behavior

### 2. Create Fix Branch

```bash
git checkout -b fix/issue-title
```

### 3. Fix the Bug

```bash
# Make minimal changes
# Add test case to prevent regression
# Update Storybook if needed
```

### 4. Create Changeset

```bash
pnpm changeset

# Select: patch (for bug fixes)
# Summary: "Fixed [component]: [what was broken]"
# Example: "Fixed Button: prevent multiple clicks when disabled"
```

### 5. Test the Fix

```bash
# Verify fix works
pnpm dev:storybook

# Run tests
pnpm test
```

### 6. Commit and PR

```bash
git add .
git commit -m "fix(button): prevent multiple clicks when disabled

Add test case to verify button respects disabled state
during rapid clicks. Adds debounce logic.

Closes #123"

git push origin fix/issue-title
```

---

## 🔄 PR Review Process

### What Reviewers Check

- ✅ Changeset created
- ✅ Commit messages follow conventions
- ✅ Code passes tests and linting
- ✅ Components are accessible
- ✅ Design tokens used correctly
- ✅ Storybook stories added
- ✅ No breaking changes without discussion

### Responding to Review Comments

1. **Read comment carefully** - understand the concern
2. **Discuss or fix** - respond in PR thread or update code
3. **Re-run checks** - `pnpm build && pnpm lint`
4. **Push updates** - PR automatically updates
5. **Mark ready** - let reviewer know it's ready again

### Changeset Review Notes

**Reviewers may ask you to adjust changeset:**

```
Comment: "This should be a minor version, not patch,
since it's a new feature"

Action: Edit .changeset/*.md and change from:
  "@c4/design-tokens": patch
to:
  "@c4/design-tokens": minor
Then commit and push.
```

---

## 🚫 Branch Protection Rules

Your `main` branch has protection:

- ❌ Direct pushes blocked (use PRs)
- ❌ Merges require changeset file
- ❌ Merges require passing tests
- ❌ Merges require code review approval
- ❌ Dismissed reviews block merge

**Why?** Ensures every release is intentional and documented.

---

## 📊 Commit Message Examples

### Feature Example

```bash
git commit -m "feat(toast): add dismiss button and close callback

- New 'onDismiss' callback prop
- Optional dismiss button with icon
- Auto-dismiss timer (5s default)
- Storybook stories for all variants

Closes #234"
```

### Bug Fix Example

```bash
git commit -m "fix(modal): correct scrolling behavior on mobile

Previous implementation used window scroll instead of
element scroll, causing layout shift on iOS Safari.

- Use element scroll for modal body
- Add scrolling tests for mobile
- Verify with real devices

Closes #345"
```

### Refactoring Example

```bash
git commit -m "refactor(select): extract menu positioning logic

Extracted complex positioning logic into separate hook
for better testability and reusability.

- New 'useMenuPosition' hook
- All original behavior preserved
- 100% test coverage for new hook"
```

### Documentation Example

```bash
git commit -m "docs(button): add accessibility guidelines

- Add WCAG compliance notes
- Document keyboard shortcuts
- Add color contrast info
- Link to ARIA patterns"
```

---

## 🎯 Common Tasks

### Add New Component

```bash
# 1. Create branch
git checkout -b feat/new-component-name

# 2. Create component file
# packages/reactui/src/components/NewComponent/NewComponent.tsx

# 3. Create tests
# packages/reactui/src/components/NewComponent/NewComponent.test.tsx

# 4. Create story
# packages/reactui/src/components/NewComponent/NewComponent.stories.tsx

# 5. Export from index
# packages/reactui/src/index.tsx
export { NewComponent } from './components/NewComponent/NewComponent';

# 6. Create changeset
pnpm changeset
# Select: minor (new feature)

# 7. Commit and push
git add .
git commit -m "feat(new-component): implement NewComponent with full docs"
git push origin feat/new-component-name
```

### Update Design Token

```bash
# 1. Create branch
git checkout -b feat/update-design-tokens

# 2. Update tokens file
# packages/design-tokens/src/tokens.ts

# 3. Rebuild tokens
pnpm --filter @c4/design-tokens run build:tokens

# 4. Test in Storybook
pnpm run dev:storybook

# 5. Create changeset
pnpm changeset
# Select: minor (for new tokens) or patch (for fixes)

# 6. Commit and push
git add .
git commit -m "feat(design-tokens): add new color palette"
git push origin feat/update-design-tokens
```

### Fix Accessibility Issue

```bash
# 1. Create branch
git checkout -b fix/accessibility-issue

# 2. Make fix to component

# 3. Add accessibility test
# Verify with axe-core or similar tool

# 4. Update Storybook story with keyboard shortcuts

# 5. Create changeset (patch)
pnpm changeset

# 6. Commit and push
git add .
git commit -m "fix(component): improve keyboard navigation and focus states

- Add Tab support for component
- Fix focus trap in modal
- Improve focus outline visibility

Closes #456"
git push origin fix/accessibility-issue
```

---

## ❓ FAQ

**Q: What if I forgot to create a changeset?**  
A: Create it before the PR is merged. Reviewers will block merge without it.

**Q: Can I have multiple changesets for one feature?**  
A: No, combine into one. The workflow expects one changeset per feature.

**Q: What if I need to update a changeset after PR creation?**  
A: Edit the `.changeset/*.md` file and commit again. PR will update automatically.

**Q: Do I need to bump version manually in package.json?**  
A: No, `pnpm changeset:version` does this automatically before release.

**Q: What's the difference between commit message and changeset summary?**  
A: Commit messages are for developers reading git history. Changesets are for users reading CHANGELOGs.

**Q: Can I have a PR without a changeset?**  
A: Only for internal changes (README, comments, CI configs). Check the "When to Create" table above.

**Q: What if release is urgent?**  
A: Create hotfix branch, make fix, create changeset (patch), and release immediately.

---

## 🔗 Useful Links

- **Changesets Docs**: https://github.com/changesets/changesets
- **Conventional Commits**: https://www.conventionalcommits.org/
- **Storybook Guide**: https://storybook.js.org/docs/react/
- **WCAG Guidelines**: https://www.w3.org/WAI/WCAG21/quickref/
- **GitHub Workflow**: See `.github/workflows/` in repo

---

**Questions?** Check CHANGELOG_STRATEGY.md or ask your team lead!
