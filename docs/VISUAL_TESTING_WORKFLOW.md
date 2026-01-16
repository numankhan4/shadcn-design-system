# Visual Testing Workflow

## 🎯 Quick Start

### 1. Start Storybook

```bash
cd "d:\I2c Projects\DS Project\i2c-dsm-monorepo"
pnpm dev:storybook
```

Wait for: `Storybook ready! - Local: http://localhost:6006/`

### 2. Create Visual Baselines

In a **new terminal**:

```bash
cd "d:\I2c Projects\DS Project\i2c-dsm-monorepo\apps\storybook"

# Create baselines for ALL components
pnpm test:visual:update

# OR test specific component
pnpm test:visual:update -- -t "Button"
```

### 3. View Created Snapshots

```bash
cd apps/storybook/__snapshots__
dir  # Windows
ls   # Mac/Linux
```

You'll see PNG files like:
- `components-basic-button--default-chromium-win32.png`
- `components-basic-input--default-chromium-win32.png`

---

## 📝 Testing Individual Components

### Method 1: Filter by File Path

```bash
# Test only Button stories
pnpm test:visual -- --url http://localhost:6006 stories/Components/Basic/Button.stories.tsx

# Test only Dialog stories  
pnpm test:visual -- --url http://localhost:6006 stories/Components/Basic/Dialog.stories.tsx

# Test only Form components
pnpm test:visual -- --url http://localhost:6006 stories/Components/Basic/Input.stories.tsx

# Test multiple components with pattern
pnpm test:visual -- --url http://localhost:6006 "stories/Components/Basic/{Button,Dialog,Input}.stories.tsx"
```

### Method 2: Filter by Story Path

```bash
# Test all "Basic" components
pnpm test:visual -- -t "Components/Basic"

# Test all "Variants" components
pnpm test:visual -- -t "Components/Variants"
```

### Method 3: Test Specific Story

```bash
# Test only the "Default" story of Button
pnpm test:visual -- -t "Button.*Default"

# Test only "Primary" variant
pnpm test:visual -- -t "Primary"
```

---

## 🔄 Update Workflow

When you **intentionally change UI**:

```bash
# 1. Make your component changes

# 2. Review diffs visually in Storybook
pnpm dev:storybook

# 3. Run visual tests (will fail - showing diffs)
pnpm test:visual

# 4. Review diff images
cd apps/storybook/__snapshots__/__diff_output__
# Open PNG files to see differences

# 5. If changes are correct, update baselines
pnpm test:visual:update

# 6. Commit new snapshots
git add apps/storybook/__snapshots__
git commit -m "chore: update visual snapshots for Button changes"
```

---

## 🎨 Creating Baselines for New Component

### Step 1: Create Story File

```tsx
// apps/storybook/stories/Components/Basic/my-component.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { MyComponent } from '@c4/reactui';

const meta: Meta<typeof MyComponent> = {
  title: 'Components/Basic/MyComponent',
  component: MyComponent,
  parameters: {
    visualTest: {
      disable: false,       // Enable visual testing
      threshold: 0.01,      // 1% pixel difference allowed
    },
  },
};

export default meta;
type Story = StoryObj<typeof MyComponent>;

// Create multiple test cases
export const Default: Story = {
  args: {},
};

export const WithContent: Story = {
  args: {
    children: 'Content here',
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-4">
      <MyComponent variant="default">Default</MyComponent>
      <MyComponent variant="primary">Primary</MyComponent>
      <MyComponent variant="secondary">Secondary</MyComponent>
    </div>
  ),
};
```

### Step 2: Generate Baselines

```bash
# Start Storybook
pnpm dev:storybook

# In new terminal - create baseline for your component
cd apps/storybook
pnpm test:visual:update -- --url http://localhost:6006 stories/Components/Basic/MyComponent.stories.tsx
```

### Step 3: Verify Snapshots

```bash
# Check created files
ls __snapshots__/*my-component*.png

# Should see:
# components-basic-mycomponent--default-chromium-win32.png
# components-basic-mycomponent--with-content-chromium-win32.png
# components-basic-mycomponent--all-variants-chromium-win32.png
```

---

## 🔍 Troubleshooting

### "Storybook instance is not running"

```bash
# Make sure Storybook is running:
pnpm dev:storybook

# Wait for: "Storybook ready!"
# Then run tests in new terminal
```

### "Snapshot mismatch"

```bash
# View the diffs
cd apps/storybook/__snapshots__/__diff_output__
# Open PNG files to see what changed

# If change is intentional:
pnpm test:visual:update

# If change is a bug, fix your component and retest
```

### Port Already in Use

```bash
# Storybook will ask to use different port (6007, 6008, etc.)
# Say "Yes" and update test command:
pnpm test:visual -- --url http://localhost:6007
```

---

## 🎯 Common Patterns

### Test All Button Variants

```tsx
// button.stories.tsx
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4 p-8">
      <div className="flex gap-2">
        <Button variant="default">Default</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
      </div>
      <div className="flex gap-2">
        <Button size="sm">Small</Button>
        <Button size="default">Default</Button>
        <Button size="lg">Large</Button>
      </div>
      <div className="flex gap-2">
        <Button disabled>Disabled</Button>
        <Button>Enabled</Button>
      </div>
    </div>
  ),
};
```

### Test Responsive Layouts

```tsx
export const Responsive: Story = {
  parameters: {
    viewport: {
      viewports: {
        mobile: { width: 375, height: 667 },
        tablet: { width: 768, height: 1024 },
        desktop: { width: 1280, height: 720 },
      },
    },
    visualTest: {
      viewport: { width: 1280, height: 720 },
    },
  },
};
```

### Test Dark Mode

```tsx
export const DarkMode: Story = {
  parameters: {
    backgrounds: { default: 'dark' },
  },
  decorators: [
    (Story) => (
      <div className="dark">
        <Story />
      </div>
    ),
  ],
};
```

---

## 📊 Snapshot Organization

```
apps/storybook/__snapshots__/
├── components-basic-button--default-chromium-win32.png
├── components-basic-button--all-variants-chromium-win32.png
├── components-basic-input--default-chromium-win32.png
└── __diff_output__/                    # Created on test failure
    ├── components-basic-button--default-chromium-win32-diff.png
    └── components-basic-button--default-chromium-win32-actual.png
```

### Naming Pattern

`[title-path]--[story-name]-[browser]-[os].png`

Examples:
- `components-basic-button--default-chromium-win32.png`
- `components-form-input--with-error-chromium-win32.png`
- `components-variants-button-duplicate--primary-chromium-win32.png`

---

## ✅ Best Practices

### 1. One Visual Test Per Variant

```tsx
// ✅ Good - Each variant is testable
export const Primary: Story = { args: { variant: 'primary' } };
export const Secondary: Story = { args: { variant: 'secondary' } };

// ❌ Avoid - Hard to identify which variant failed
export const All: Story = { /* renders all variants */ };
```

### 2. Include State Variations

```tsx
export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Button>Normal</Button>
      <Button className="hover:bg-accent">Hover (simulate)</Button>
      <Button disabled>Disabled</Button>
      <Button aria-invalid>Invalid</Button>
    </div>
  ),
};
```

### 3. Use Consistent Sizing

```tsx
export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      {/* Consistent spacing for comparison */}
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};
```

### 4. Skip Dynamic Content

```tsx
// Skip stories with animations, timers, random data
export const LoadingAnimation: Story = {
  parameters: {
    visualTest: {
      disable: true,  // Skip visual test
    },
  },
};
```

---

## 🚀 CI Integration

Visual tests run automatically in CI:

```yaml
# .github/workflows/pr-checks.yml
test-visual:
  steps:
    - run: pnpm --filter storybook test:visual:ci
```

The `test:visual:ci` script:
1. Starts Storybook in CI mode
2. Waits for it to be ready
3. Runs visual tests
4. Uploads diff images if tests fail

---

## 📚 Examples

See existing visual tests:
- [Button Stories](../apps/storybook/stories/Components/Basic/button.stories.tsx)
- [Input Stories](../apps/storybook/stories/Components/Basic/input.stories.tsx)
- [Dialog Stories](../apps/storybook/stories/Components/Basic/dialog.stories.tsx)

---

## 🆘 Need Help?

- Check [TESTING_GUIDE.md](./TESTING_GUIDE.md) for complete testing documentation
- Review [test-runner.ts](../apps/storybook/.storybook/test-runner.ts) for configuration
- See [Storybook Test Runner docs](https://github.com/storybookjs/test-runner)
