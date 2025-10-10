# Storybook Visual Testing Guide

## Overview

Visual testing (also called visual regression testing or snapshot testing) ensures that your UI components **look correct** and don't break when you make changes. This guide covers three approaches:

1. **Storybook Test Runner** - Automated visual testing with Playwright
2. **Chromatic** - Cloud-based visual testing service
3. **Manual Testing** - Built-in Storybook tools

---

## Table of Contents

1. [Quick Start](#quick-start)
2. [Test Runner Setup](#test-runner-setup)
3. [Running Visual Tests](#running-visual-tests)
4. [Chromatic Setup](#chromatic-setup)
5. [Configuring Tests](#configuring-tests)
6. [Best Practices](#best-practices)
7. [CI/CD Integration](#cicd-integration)
8. [Troubleshooting](#troubleshooting)

---

## Quick Start

### Installation Complete ✅

All visual testing packages are already installed:
- `@storybook/test-runner` - Automated testing
- `playwright` - Browser automation
- `jest-image-snapshot` - Visual comparison
- `chromatic` - Cloud visual testing
- `@storybook/addon-coverage` - Code coverage

### Available Commands

```bash
# Run visual tests (requires Storybook to be running)
pnpm test:visual

# Update all snapshots
pnpm test:visual:update

# Run tests in CI mode (starts Storybook automatically)
pnpm test:visual:ci

# Run Chromatic visual tests
pnpm chromatic
```

---

## Test Runner Setup

### Configuration File

Located at `.storybook/test-runner.ts`

```typescript
import type { TestRunnerConfig } from '@storybook/test-runner';
import { getStoryContext } from '@storybook/test-runner';
import { toMatchImageSnapshot } from 'jest-image-snapshot';

const config: TestRunnerConfig = {
  setup() {
    // Add custom matchers for image snapshots
    expect.extend({ toMatchImageSnapshot });
  },
  
  async preVisit(page, context) {
    // Wait for fonts to load
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
  },
  
  async postVisit(page, context) {
    const storyContext = await getStoryContext(page, context);
    
    // Skip if disabled
    if (storyContext.parameters?.visualTest?.disable) {
      return;
    }
    
    // Take screenshot
    const screenshot = await page.screenshot({
      fullPage: false,
      animations: 'disabled',
    });
    
    // Compare with baseline
    expect(screenshot).toMatchImageSnapshot({
      customSnapshotIdentifier: context.id,
      failureThreshold: 0.01, // 1% difference allowed
      failureThresholdType: 'percent',
    });
  },
};

export default config;
```

### What It Does

1. **Starts Playwright** - Opens a real Chromium browser
2. **Visits Each Story** - Loads every story in your Storybook
3. **Takes Screenshots** - Captures the rendered output
4. **Compares Images** - Checks against baseline snapshots
5. **Reports Failures** - Shows visual differences

---

## Running Visual Tests

### Step 1: Start Storybook

In one terminal:

```bash
cd packages/reactui
pnpm storybook
```

Wait until you see:
```
╭───────────────────────────────────────────────────╮
│                                                   │
│   Storybook 8.6.14 for react-vite started        │
│   http://localhost:6006                           │
│                                                   │
╰───────────────────────────────────────────────────╯
```

### Step 2: Run Tests

In another terminal:

```bash
cd packages/reactui
pnpm test:visual
```

### First Run - Creating Baselines

On the **first run**, the test runner will:
1. Visit all stories
2. Take screenshots
3. Save them to `__snapshots__/` directory
4. ✅ All tests pass (no baseline to compare)

**Output:**
```
 PASS   browser: chromium  src/components/Button.stories.tsx
  Button
    ✓ Default (523 ms)
    ✓ Primary (412 ms)
    ✓ Secondary (398 ms)
    ✓ Disabled (405 ms)

Test Suites: 5 passed, 5 total
Tests:       23 passed, 23 total
Snapshots:   23 written, 23 total
Time:        12.456 s
```

### Subsequent Runs - Comparing Changes

On **subsequent runs**, tests will:
1. Take new screenshots
2. Compare with baselines
3. ✅ Pass if identical
4. ❌ Fail if different

**Pass:**
```
✓ Button › Default (412 ms)
```

**Fail:**
```
✗ Button › Default (523 ms)

  Expected image to match snapshot.

  See diff for details:
  __snapshots__/__diff_output__/button-default-diff.png
```

### Step 3: Review Failures

When tests fail, check the diff images:

```
__snapshots__/
├── button-default.png          # Baseline (original)
├── __diff_output__/
│   ├── button-default-diff.png # Visual difference highlighted
│   └── button-default-new.png  # Current screenshot
```

**Decision:**
- ✅ **Change is intentional?** → Update baseline (Step 4)
- ❌ **Change is a bug?** → Fix the component

### Step 4: Update Baselines

After fixing issues or intentional changes:

```bash
# Update all snapshots
pnpm test:visual:update

# Or update specific snapshot
pnpm test:visual -- -u --testNamePattern="Button.*Default"
```

---

## Chromatic Setup

[Chromatic](https://www.chromatic.com/) is a cloud service for visual testing with:
- ✅ Cross-browser testing (Chrome, Firefox, Safari, Edge)
- ✅ Multiple viewports (mobile, tablet, desktop)
- ✅ UI review workflow
- ✅ No maintenance (no snapshot files to commit)

### Step 1: Sign Up

1. Go to [chromatic.com](https://www.chromatic.com/)
2. Sign in with GitHub
3. Add your repository
4. Get project token

### Step 2: Add Token

```bash
# In packages/reactui directory
echo "CHROMATIC_PROJECT_TOKEN=your-token-here" >> .env
```

### Step 3: Run Chromatic

```bash
cd packages/reactui
pnpm chromatic
```

**Output:**
```
Build 1 published

View build details: https://www.chromatic.com/build?appId=...&number=1

✓ 23 stories tested
✓ 0 visual changes detected
```

### Step 4: Review Changes

When changes are detected:

1. Click the build link
2. Review each change side-by-side
3. ✅ Accept or ❌ Deny changes
4. Chromatic updates baselines automatically

### Chromatic vs Test Runner

| Feature | Test Runner | Chromatic |
|---------|-------------|-----------|
| **Speed** | Fast (local) | Slower (cloud) |
| **Browsers** | Chromium only | Chrome, Firefox, Safari, Edge |
| **Viewports** | Single | Multiple |
| **Storage** | Git (snapshot files) | Cloud |
| **Cost** | Free | Free tier + paid |
| **CI/CD** | Self-hosted | Managed |
| **Best For** | Dev workflow | Production checks |

---

## Configuring Tests

### Story-Level Configuration

Control visual testing per story:

```typescript
// Button.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    // Visual testing configuration
    visualTest: {
      // Disable visual testing for this story
      disable: false,
      
      // Custom viewport
      viewport: {
        width: 1280,
        height: 720,
      },
      
      // Capture full page (including scrollable areas)
      fullPage: false,
      
      // Threshold for visual differences (0-1)
      // 0.01 = 1% difference allowed
      threshold: 0.01,
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    children: 'Click me',
  },
};

export const AnimatedButton: Story = {
  args: {
    children: 'Hover me',
  },
  parameters: {
    // Disable for animated components (too flaky)
    visualTest: {
      disable: true,
    },
  },
};

export const MobileButton: Story = {
  args: {
    children: 'Mobile',
  },
  parameters: {
    // Test on mobile viewport
    visualTest: {
      viewport: {
        width: 375,
        height: 667,
      },
    },
  },
};
```

### Global Configuration

Edit `.storybook/test-runner.ts`:

```typescript
// Change default threshold
failureThreshold: 0.02, // 2% difference allowed

// Change default viewport
await page.setViewportSize({
  width: 1920,
  height: 1080,
});

// Add custom setup
async preVisit(page, context) {
  // Mock API calls
  await page.route('**/api/**', (route) => {
    route.fulfill({
      status: 200,
      body: JSON.stringify({ data: 'mock' }),
    });
  });
  
  // Set dark mode
  await page.emulateMedia({ colorScheme: 'dark' });
  
  // Wait for fonts
  await page.waitForLoadState('networkidle');
}
```

### Tag-Based Filtering

Skip certain stories:

```typescript
// In test-runner.ts
tags: {
  include: [], // All stories
  exclude: ['skip-test', 'wip'], // Skip these tags
}

// In story file
export const WorkInProgress: Story = {
  args: {},
  tags: ['wip'], // Won't be tested
};
```

---

## Best Practices

### 1. ✅ Test Static States

**Good:**
```typescript
export const Default: Story = {
  args: { label: 'Button' },
};

export const Disabled: Story = {
  args: { label: 'Button', disabled: true },
};

export const Loading: Story = {
  args: { label: 'Button', isLoading: true },
};
```

**Bad:**
```typescript
export const Animated: Story = {
  args: { label: 'Button' },
  play: async ({ canvasElement }) => {
    // Animations make tests flaky
    const button = await canvas.findByRole('button');
    await userEvent.hover(button);
  },
};
```

### 2. ✅ Use Consistent Data

**Good:**
```typescript
const mockUsers = [
  { id: 1, name: 'Alice Johnson', role: 'Admin' },
  { id: 2, name: 'Bob Smith', role: 'User' },
];

export const UserList: Story = {
  args: { users: mockUsers },
};
```

**Bad:**
```typescript
export const UserList: Story = {
  args: {
    // Random data changes every render
    users: Array.from({ length: 5 }, (_, i) => ({
      id: Math.random(),
      name: faker.person.fullName(),
    })),
  },
};
```

### 3. ✅ Disable Tests for Animations

```typescript
export const Skeleton: Story = {
  args: {},
  parameters: {
    visualTest: {
      disable: true, // Animated skeleton is too flaky
    },
  },
};
```

### 4. ✅ Test Multiple Viewports

```typescript
export const ResponsiveCard: Story = {
  args: {},
};

export const ResponsiveCardMobile: Story = {
  args: {},
  parameters: {
    visualTest: {
      viewport: { width: 375, height: 667 },
    },
  },
};

export const ResponsiveCardTablet: Story = {
  args: {},
  parameters: {
    visualTest: {
      viewport: { width: 768, height: 1024 },
    },
  },
};
```

### 5. ✅ Organize Snapshots

```
__snapshots__/
├── components-button--default.png
├── components-button--primary.png
├── components-button--disabled.png
├── __diff_output__/
│   └── components-button--default-diff.png
```

Add to `.gitignore`:
```
__snapshots__/__diff_output__/
```

Commit baselines:
```bash
git add __snapshots__/*.png
git commit -m "chore: update visual test baselines"
```

---

## CI/CD Integration

### GitHub Actions

Create `.github/workflows/visual-tests.yml`:

```yaml
name: Visual Tests

on:
  pull_request:
    branches: [main, develop]
  push:
    branches: [main]

jobs:
  visual-tests:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0 # Required for Chromatic
      
      - uses: pnpm/action-setup@v2
        with:
          version: 10
      
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'pnpm'
      
      - name: Install dependencies
        run: pnpm install
      
      - name: Install Playwright
        run: npx playwright install chromium
        working-directory: packages/reactui
      
      - name: Run visual tests
        run: pnpm test:visual:ci
        working-directory: packages/reactui
      
      - name: Upload diff images
        if: failure()
        uses: actions/upload-artifact@v4
        with:
          name: visual-diffs
          path: packages/reactui/__snapshots__/__diff_output__/
          retention-days: 7
```

### Chromatic in CI

```yaml
      - name: Run Chromatic
        uses: chromaui/action@v1
        with:
          projectToken: ${{ secrets.CHROMATIC_PROJECT_TOKEN }}
          workingDir: packages/reactui
          exitZeroOnChanges: true # Don't fail on changes
          exitOnceUploaded: true # Don't wait for UI review
```

---

## Troubleshooting

### Issue: Tests are flaky

**Symptoms:** Tests pass/fail randomly

**Solutions:**

1. **Increase wait times:**
```typescript
async preVisit(page) {
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1000); // Wait 1 second
}
```

2. **Disable animations:**
```typescript
await page.addStyleTag({
  content: `
    *, *::before, *::after {
      animation-duration: 0s !important;
      transition-duration: 0s !important;
    }
  `,
});
```

3. **Mock dynamic content:**
```typescript
await page.addInitScript(() => {
  Date.now = () => 1609459200000; // Fixed timestamp
  Math.random = () => 0.5; // Fixed random
});
```

### Issue: Fonts not loading

**Symptoms:** Text renders differently

**Solution:**

```typescript
async preVisit(page) {
  await page.waitForLoadState('networkidle');
  
  // Wait for fonts
  await page.evaluate(() => document.fonts.ready);
  
  await page.waitForTimeout(500);
}
```

### Issue: Snapshots too large

**Symptoms:** Git repo grows quickly

**Solution:**

1. **Use Chromatic** (cloud storage)
2. **Compress snapshots:**
```bash
# In packages/reactui
find __snapshots__ -name "*.png" -exec optipng -o5 {} \;
```

### Issue: Tests slow in CI

**Symptoms:** CI takes 10+ minutes

**Solutions:**

1. **Run in parallel:**
```bash
pnpm test:visual --maxWorkers=4
```

2. **Use Chromatic** (faster infrastructure)

3. **Test only changed stories:**
```bash
pnpm test:visual --onlyChanged
```

---

## Testing Workflow

### Development Workflow

```
1. Write component
   ↓
2. Create story
   ↓
3. Run pnpm test:visual (first time)
   → Creates baseline snapshot
   ↓
4. Make component changes
   ↓
5. Run pnpm test:visual (subsequent)
   → Compare with baseline
   ↓
6. Review diff images
   ↓
7a. Bug found?                    7b. Change intentional?
    ↓ Fix component                   ↓ Update baseline
    ↓ Go to step 5                    ↓ pnpm test:visual:update
    ↓                                 ↓
8. Commit changes + snapshots
```

### Pull Request Workflow

```
1. Create PR
   ↓
2. CI runs visual tests
   ↓
3a. Tests pass                    3b. Tests fail
    ↓ Merge                           ↓ Review diff artifacts
                                      ↓
                                  4. Fix or update baselines
                                      ↓ Push changes
                                      ↓ Go to step 2
```

---

## Quick Reference

### Commands

```bash
# Development
pnpm storybook                  # Start Storybook
pnpm test:visual                # Run visual tests
pnpm test:visual:update         # Update snapshots

# CI
pnpm test:visual:ci             # Run with auto-start
pnpm chromatic                  # Cloud visual tests

# Debugging
pnpm test:visual --debug        # Debug mode
pnpm test:visual -- --testNamePattern="Button" # Test specific stories
```

### File Structure

```
packages/reactui/
├── .storybook/
│   ├── main.ts                 # Storybook config
│   ├── preview.ts              # Global parameters
│   └── test-runner.ts          # Visual test config
├── __snapshots__/              # Baseline images (commit)
│   └── __diff_output__/        # Diff images (ignore)
├── src/
│   └── components/
│       └── Button.stories.tsx  # Stories with visualTest params
└── package.json                # Scripts
```

### Story Template

```typescript
import type { Meta, StoryObj } from '@storybook/react';
import { Component } from './Component';

const meta: Meta<typeof Component> = {
  title: 'Category/Component',
  component: Component,
  parameters: {
    visualTest: {
      disable: false,
      viewport: { width: 1280, height: 720 },
      fullPage: false,
      threshold: 0.01,
    },
  },
};

export default meta;
type Story = StoryObj<typeof Component>;

export const Default: Story = {
  args: {},
};
```

---

## Next Steps

1. ✅ **Run your first test**: `pnpm test:visual`
2. ✅ **Make a change**: Modify a component
3. ✅ **See the diff**: Review `__diff_output__/`
4. ✅ **Update baseline**: `pnpm test:visual:update`
5. ✅ **Try Chromatic**: Sign up and run `pnpm chromatic`
6. ✅ **Add CI**: Create GitHub Actions workflow

---

## Resources

- [Storybook Test Runner Docs](https://storybook.js.org/docs/writing-tests/test-runner)
- [Playwright API](https://playwright.dev/docs/api/class-page)
- [Chromatic Docs](https://www.chromatic.com/docs/)
- [Jest Image Snapshot](https://github.com/americanexpress/jest-image-snapshot)
- [Visual Testing Best Practices](https://storybook.js.org/docs/writing-tests/visual-testing)
