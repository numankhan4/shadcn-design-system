# Visual Testing Quick Start

## 🚀 Test Your First Component

### 1. Start Storybook

```bash
cd packages/reactui
pnpm storybook
```

Wait for: `http://localhost:6006`

### 2. Run Visual Tests (New Terminal)

```bash
cd packages/reactui
pnpm test:visual
```

**First Run Output:**
```
✓ Components/Basic/Button › Default (523 ms)
✓ Components/Basic/Button › Secondary (412 ms)
✓ Components/Basic/Button › Destructive (398 ms)

Test Suites: 5 passed
Tests:       23 passed
Snapshots:   23 written  ← Baselines created!
```

### 3. Make a Change

Edit `src/components/ui/Button.tsx`:

```tsx
// Change the button padding
className={cn(
  "px-8 py-4", // Changed from px-4 py-2
  buttonVariants({ variant, size, className })
)}
```


### 4. Run Tests Again

```bash
pnpm test:visual
```

**Output:**
```
✗ Components/Basic/Button › Default (612 ms)

  Expected image to match snapshot.
  
  See diff: __snapshots__/__diff_output__/button-default-diff.png
  
  1 test failed
```

### 5. Check the Diff

Open: `__snapshots__/__diff_output__/button-default-diff.png`

Visual differences are **highlighted in red**.

### 6. Update or Fix

**If change is intentional:**
```bash
pnpm test:visual:update
```

**If change is a bug:**
```bash
# Revert your change
git checkout src/components/ui/Button.tsx

# Test again
pnpm test:visual
```

---

## 📊 Understanding Results

### ✅ Pass
```
✓ Button › Default (412 ms)
```
**Meaning:** Visual output matches baseline exactly.

### ❌ Fail
```
✗ Button › Default (612 ms)
  Expected image to match snapshot.
```
**Meaning:** Visual output differs from baseline.

### 📸 Snapshot Created
```
Snapshots: 5 written
```
**Meaning:** Baseline images created (first run).

---

## 🔧 Common Commands

```bash
# Run all visual tests
pnpm test:visual

# Update all baselines
pnpm test:visual:update

# Test specific component
pnpm test:visual -- --testNamePattern="Button"

# Run in CI mode (auto-start Storybook)
pnpm test:visual:ci

# Use Chromatic (cloud service)
pnpm chromatic
```

---

## 📁 File Locations

```
packages/reactui/
├── __snapshots__/                           # Baseline images
│   ├── components-basic-button--default.png # ← Commit these
│   ├── components-basic-button--primary.png
│   └── __diff_output__/                     # Diff images
│       └── button-default-diff.png          # ← Don't commit
├── .storybook/
│   └── test-runner.ts                       # Visual test config
└── src/stories/
    └── Components/Basic/Button.stories.tsx  # Stories
```

---

## 🎯 Next Steps

1. ✅ Run `pnpm test:visual` on all stories
2. ✅ Review and commit baseline snapshots
3. ✅ Make a component change
4. ✅ See visual regression detection in action
5. ✅ Read full guide: `docs/VISUAL_TESTING_GUIDE.md`

---

## 🐛 Troubleshooting

### Tests fail randomly?
```typescript
// In .storybook/test-runner.ts, increase wait time:
await page.waitForTimeout(1000); // Was 500
```

### Fonts look different?
```bash
# Wait for fonts to load (already configured)
```

### Need help?
See `docs/VISUAL_TESTING_GUIDE.md` for detailed troubleshooting.
