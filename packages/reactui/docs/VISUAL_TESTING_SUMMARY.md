# Visual Testing Summary

## ✅ Installation Complete

All visual testing packages have been installed and configured.

## 📦 Packages Installed

- `@storybook/test-runner@0.23.0` - Main test runner
- `playwright@1.56.0` - Browser automation
- `jest-image-snapshot@6.5.1` - Visual comparison
- `chromatic@13.3.0` - Cloud visual testing
- `@storybook/addon-coverage@2.0.0` - Code coverage
- `wait-on@9.0.1` - CI helper utility

## 🎯 Available Scripts

```bash
# Development
pnpm storybook                  # Start Storybook dev server
pnpm test:visual                # Run visual tests (Storybook must be running)
pnpm test:visual:update         # Update all baseline snapshots

# CI/CD
pnpm test:visual:ci             # Run tests with auto-start (for CI)
pnpm chromatic                  # Run Chromatic cloud tests
```

## 📝 Configuration Files

### 1. `.storybook/test-runner.ts` ✅
- Configures Playwright test runner
- Sets up image snapshot comparison
- Handles viewport sizing
- Manages wait times for stable screenshots

### 2. `.storybook/main.ts` ✅
- Added `@storybook/addon-coverage` addon

### 3. `package.json` ✅
- Added visual testing scripts
- Configured Chromatic script

### 4. `.gitignore` ✅
- Ignores diff output: `__snapshots__/__diff_output__/`
- Ignores test results: `**/test-results/`

## 📚 Documentation

### 1. `docs/VISUAL_TESTING_GUIDE.md` (Comprehensive)
- Complete visual testing guide
- Test Runner setup and configuration
- Chromatic cloud service setup
- Story-level configuration examples
- Best practices and troubleshooting
- CI/CD integration examples
- GitHub Actions workflow templates

### 2. `docs/VISUAL_TESTING_QUICKSTART.md` (Quick Reference)
- Step-by-step first test
- Common commands
- Understanding test results
- Quick troubleshooting

## 🚀 How to Test

### First Time Setup

1. **Start Storybook:**
   ```bash
   cd packages/reactui
   pnpm storybook
   ```

2. **Run Visual Tests (new terminal):**
   ```bash
   cd packages/reactui
   pnpm test:visual
   ```

3. **First run creates baseline snapshots:**
   ```
   ✓ 23 tests passed
   ✓ 23 snapshots written
   ```

### Ongoing Testing

1. **Make component changes**

2. **Run tests:**
   ```bash
   pnpm test:visual
   ```

3. **Review failures:**
   - Check `__snapshots__/__diff_output__/` for visual diffs

4. **Update or fix:**
   - Bug? Fix component and retest
   - Intentional? Run `pnpm test:visual:update`

## 🎨 Visual Testing Features

### Test Runner (Local)
- ✅ Fast execution (runs locally)
- ✅ Chromium browser testing
- ✅ Snapshot comparison with jest-image-snapshot
- ✅ Customizable thresholds (1% difference allowed)
- ✅ Diff image generation
- ✅ Per-story configuration
- ✅ Free and open source

### Chromatic (Cloud)
- ✅ Cross-browser testing (Chrome, Firefox, Safari, Edge)
- ✅ Multiple viewport testing
- ✅ UI review workflow
- ✅ Cloud storage (no git commits)
- ✅ Managed infrastructure
- ✅ Team collaboration
- ✅ Free tier available

## 📊 Story Configuration Example

```typescript
// Button.stories.tsx
const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    visualTest: {
      disable: false,              // Enable visual testing
      viewport: {
        width: 1280,
        height: 720,
      },
      threshold: 0.01,             // 1% difference allowed
      fullPage: false,             // Screenshot only visible area
    },
  },
};

// Disable for specific story
export const Animated: Story = {
  parameters: {
    visualTest: {
      disable: true,               // Skip animated components
    },
  },
};

// Mobile viewport test
export const Mobile: Story = {
  parameters: {
    visualTest: {
      viewport: {
        width: 375,
        height: 667,
      },
    },
  },
};
```

## 🔄 Testing Workflow

```
Development → Create Story → Run pnpm test:visual (baseline)
     ↓
Make Changes → Run pnpm test:visual → Review Diffs
     ↓
   Fix Bug or Update Baseline → Commit Changes
```

## 🐛 Common Issues & Solutions

### 1. Tests are flaky
**Solution:** Increase wait times in `.storybook/test-runner.ts`

### 2. Fonts not loading
**Solution:** Already configured - waits for fonts to load

### 3. Animations causing failures
**Solution:** Disable visual tests for animated stories

### 4. CI tests slow
**Solution:** Use Chromatic or run tests in parallel

See `docs/VISUAL_TESTING_GUIDE.md` for detailed troubleshooting.

## 📁 File Structure

```
packages/reactui/
├── .storybook/
│   ├── main.ts                            # Added coverage addon
│   ├── preview.ts                         # Global parameters
│   └── test-runner.ts                     # Visual test config ✨
├── docs/
│   ├── VISUAL_TESTING_GUIDE.md            # Complete guide ✨
│   └── VISUAL_TESTING_QUICKSTART.md       # Quick reference ✨
├── __snapshots__/                         # Baseline images (commit)
│   └── __diff_output__/                   # Diff images (ignored)
├── src/stories/
│   └── Components/Basic/Button.stories.tsx # Example with config ✨
└── package.json                           # Scripts added ✨
```

## 🎯 Next Steps

1. ✅ Run `pnpm test:visual` to create baseline snapshots
2. ✅ Commit baseline snapshots to git
3. ✅ Make a test change to see diff detection
4. ✅ Sign up for Chromatic (optional, for cloud testing)
5. ✅ Add visual tests to CI/CD pipeline
6. ✅ Configure per-story visual test parameters as needed

## 📖 Resources

- [Storybook Test Runner](https://storybook.js.org/docs/writing-tests/test-runner)
- [Playwright Documentation](https://playwright.dev/)
- [Chromatic Platform](https://www.chromatic.com/)
- [Jest Image Snapshot](https://github.com/americanexpress/jest-image-snapshot)

---

**Status:** ✅ Visual testing fully configured and ready to use!
