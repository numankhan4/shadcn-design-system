# 🎯 Visual Testing - Ready to Use!

## ✅ What's Installed

All visual testing packages are configured and ready:

| Package | Version | Purpose |
|---------|---------|---------|
| `@storybook/test-runner` | 0.23.0 | Automated visual testing |
| `playwright` | 1.56.0 | Browser automation (Chromium) |
| `jest-image-snapshot` | 6.5.1 | Screenshot comparison |
| `chromatic` | 13.3.0 | Cloud visual testing |
| `@storybook/addon-coverage` | 2.0.0 | Code coverage |

---

## 🚀 How to Test (Step-by-Step)

### Option 1: Local Visual Testing (Recommended for Dev)

#### Step 1: Start Storybook

```bash
cd d:\I2c Projects\DS Project\i2c-dsm-monorepo\packages\reactui
pnpm storybook
```

**Wait for:**
```
Local:   http://localhost:6006/
```

#### Step 2: Run Visual Tests (New Terminal)

```bash
cd d:\I2c Projects\DS Project\i2c-dsm-monorepo\packages\reactui
pnpm test:visual
```

#### Step 3: Watch It Work! 🎬

**First Run** (creates baselines):
```
Running 23 tests using 1 worker

✓ stories/Components/Basic/Button.stories.tsx:Default (1.2s)
✓ stories/Components/Basic/Button.stories.tsx:Secondary (0.8s)
✓ stories/Components/Basic/Button.stories.tsx:Destructive (0.7s)
✓ stories/Components/Basic/Button.stories.tsx:Outline (0.7s)
✓ stories/Components/Basic/Button.stories.tsx:Ghost (0.7s)
✓ stories/Components/Basic/Button.stories.tsx:Link (0.7s)

Test Suites: 5 passed, 5 total
Tests:       23 passed, 23 total
Snapshots:   23 written, 23 total
Time:        14.523 s
```

✅ **Baseline snapshots created in `__snapshots__/` directory!**

---

### Option 2: CI Mode (For Automated Testing)

Runs Storybook automatically, then tests:

```bash
cd d:\I2c Projects\DS Project\i2c-dsm-monorepo\packages\reactui
pnpm test:visual:ci
```

---

### Option 3: Chromatic (Cloud Service)

Sign up at [chromatic.com](https://www.chromatic.com/) and get your project token, then:

```bash
cd d:\I2c Projects\DS Project\i2c-dsm-monorepo\packages\reactui
pnpm chromatic
```

---

## 📸 What Happens During Testing

### 1. Browser Opens
- Playwright launches Chromium browser (headless)

### 2. Visits Each Story
- Navigates to each story in your Storybook
- Example: `http://localhost:6006/?path=/story/components-basic-button--default`

### 3. Waits for Stability
- Waits for fonts to load
- Waits for network to be idle
- Waits 500ms for animations
- Waits additional 300ms for dynamic content

### 4. Takes Screenshot
- Disables CSS animations
- Captures visible area (or full page if configured)
- Saves as PNG image

### 5. Compares (After First Run)
- Compares new screenshot with baseline
- Allows 1% visual difference by default
- ✅ **Pass:** Images match within threshold
- ❌ **Fail:** Images differ beyond threshold

---

## 🔍 Understanding Test Results

### ✅ PASS - No Visual Changes

```
✓ Components/Basic/Button › Default (412 ms)
```

**Meaning:** Component looks exactly the same as baseline.

---

### ❌ FAIL - Visual Difference Detected

```
✗ Components/Basic/Button › Default (612 ms)

  Expected image to match snapshot.
  
  See difference at:
  __snapshots__/__diff_output__/components-basic-button--default-diff.png
```

**What to do:**

1. **Check the diff image:**
   ```bash
   # Open the diff image
   start __snapshots__/__diff_output__/components-basic-button--default-diff.png
   ```
   - **Red highlights** show visual differences

2. **Is it a bug?**
   - Fix your component
   - Run `pnpm test:visual` again

3. **Is it intentional?**
   - Update the baseline:
   ```bash
   pnpm test:visual:update
   ```
   - Or update specific story:
   ```bash
   pnpm test:visual -- -u --testNamePattern="Button.*Default"
   ```

---

## 📁 Snapshot Files

### After First Run

```
packages/reactui/__snapshots__/
├── stories-components-basic-button-stories-tsx--default.png
├── stories-components-basic-button-stories-tsx--secondary.png
├── stories-components-basic-button-stories-tsx--destructive.png
├── stories-components-basic-button-stories-tsx--outline.png
├── stories-components-basic-button-stories-tsx--ghost.png
└── stories-components-basic-button-stories-tsx--link.png
```

✅ **Commit these to git!**

### When Tests Fail

```
packages/reactui/__snapshots__/__diff_output__/
├── button-default-diff.png   # Red highlights showing differences
├── button-default-new.png    # Current screenshot
```

❌ **Don't commit these! (Already in .gitignore)**

---

## 🎨 Example: Testing Your Own Component

Let's say you have a `Card` component:

### 1. Create the Story

```typescript
// src/stories/Components/Card.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Card } from '../../components/ui/Card';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    visualTest: {
      disable: false,        // Enable visual testing
      viewport: {
        width: 1280,
        height: 720,
      },
      threshold: 0.01,       // 1% difference allowed
    },
  },
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    title: 'Card Title',
    content: 'Card content goes here',
  },
};

export const WithImage: Story = {
  args: {
    title: 'Card with Image',
    image: 'https://placehold.co/600x400',
    content: 'Card with image content',
  },
};

// Test mobile viewport
export const Mobile: Story = {
  args: {
    title: 'Mobile Card',
    content: 'Card on mobile',
  },
  parameters: {
    visualTest: {
      viewport: {
        width: 375,
        height: 667,
      },
    },
  },
};

// Skip animated card
export const Animated: Story = {
  args: {
    title: 'Animated Card',
    animated: true,
  },
  parameters: {
    visualTest: {
      disable: true,  // Skip this one (too flaky)
    },
  },
};
```

### 2. Run Visual Tests

```bash
pnpm test:visual
```

### 3. Check Results

```
✓ Components/Card › Default (523 ms)
✓ Components/Card › WithImage (612 ms)
✓ Components/Card › Mobile (445 ms)
○ Components/Card › Animated (skipped)

Snapshots: 3 written
```

✅ **3 baseline snapshots created!**

---

## 🔧 Available Commands

```bash
# Development
pnpm storybook                    # Start Storybook
pnpm test:visual                  # Run visual tests
pnpm test:visual:update           # Update all baselines
pnpm test:visual -- --testNamePattern="Button"  # Test specific component

# CI
pnpm test:visual:ci               # Auto-start + test
pnpm chromatic                    # Cloud testing

# Debugging
pnpm test:visual --debug          # Debug mode
pnpm test:visual --maxWorkers=1   # Run tests serially
```

---

## 📖 Documentation

| Document | Purpose |
|----------|---------|
| `docs/VISUAL_TESTING_QUICKSTART.md` | Quick 5-minute guide |
| `docs/VISUAL_TESTING_GUIDE.md` | Complete guide (700+ lines) |
| `docs/VISUAL_TESTING_SUMMARY.md` | Implementation details |
| `docs/ACCESSIBILITY_ADDON_GUIDE.md` | Accessibility testing guide |

---

## 🎯 Your Testing Workflow

### Day-to-Day Development

```
1. Make component changes
   ↓
2. pnpm storybook (if not running)
   ↓
3. pnpm test:visual
   ↓
4. Review any failures
   ↓
5. Fix bugs OR update baselines
   ↓
6. Commit changes + baselines
```

### Pull Request

```
1. Push changes
   ↓
2. CI runs pnpm test:visual:ci
   ↓
3. Review visual diffs (if any)
   ↓
4. Fix or approve changes
```

---

## 💡 Pro Tips

### 1. Test Static States Only
✅ **Good:** Test button in default, hover, disabled states
❌ **Bad:** Test animations or loading spinners (too flaky)

### 2. Use Consistent Data
✅ **Good:** Fixed mock data
❌ **Bad:** Random data or timestamps

### 3. Test Multiple Viewports
```typescript
export const Desktop: Story = { /* 1280x720 */ };
export const Tablet: Story = { /* 768x1024 */ };
export const Mobile: Story = { /* 375x667 */ };
```

### 4. Commit Baselines
```bash
git add __snapshots__/*.png
git commit -m "chore: update visual test baselines"
```

---

## 🚨 Troubleshooting

### Tests are flaky (pass/fail randomly)

**Solution:** Increase wait times in `.storybook/test-runner.ts`:

```typescript
await page.waitForTimeout(1000); // Increase from 500
```

### Fonts look different

**Solution:** Already configured! Waits for fonts to load.

### Animations cause failures

**Solution:** Disable visual tests for animated stories:

```typescript
parameters: {
  visualTest: {
    disable: true,
  },
},
```

---

## ✅ What You Get

### With Local Test Runner
- ✅ Fast feedback (runs locally)
- ✅ Free forever
- ✅ Works offline
- ✅ Chromium browser only
- ✅ Single viewport per test

### With Chromatic (Optional)
- ✅ Cross-browser (Chrome, Firefox, Safari, Edge)
- ✅ Multiple viewports automatically
- ✅ UI review interface
- ✅ Team collaboration
- ✅ No snapshot files in git
- ✅ Free tier available

---

## 🎉 Ready to Test!

Everything is configured and ready to use:

```bash
# Terminal 1
cd d:\I2c Projects\DS Project\i2c-dsm-monorepo\packages\reactui
pnpm storybook

# Terminal 2
cd d:\I2c Projects\DS Project\i2c-dsm-monorepo\packages\reactui
pnpm test:visual
```

**That's it!** 🚀

---

## 📚 Next Steps

1. ✅ Run `pnpm test:visual` right now
2. ✅ Check the `__snapshots__/` directory
3. ✅ Make a test change to a component
4. ✅ Run `pnpm test:visual` again
5. ✅ See the diff detection in action!
6. ✅ Read `docs/VISUAL_TESTING_GUIDE.md` for advanced features

---

**Questions?** Check the documentation:
- Quick Start: `docs/VISUAL_TESTING_QUICKSTART.md`
- Full Guide: `docs/VISUAL_TESTING_GUIDE.md`
- Summary: `docs/VISUAL_TESTING_SUMMARY.md`
