# Testing Guide for i2c Design System

## 📋 Table of Contents

1. [Overview](#overview)
2. [Testing Architecture](#testing-architecture)
3. [Running Tests](#running-tests)
4. [Writing Component Tests](#writing-component-tests)
5. [Visual Regression Testing](#visual-regression-testing)
6. [Accessibility Testing](#accessibility-testing)
7. [Coverage Requirements](#coverage-requirements)
8. [AI-Assisted Test Writing](#ai-assisted-test-writing)
9. [CI/CD Integration](#cicd-integration)
10. [Best Practices](#best-practices)

---

## Overview

The i2c Design System uses a comprehensive testing strategy with three layers:

1. **Unit/Component Tests** - Vitest + React Testing Library
2. **Visual Regression Tests** - Storybook Test Runner + Playwright + jest-image-snapshot
3. **Accessibility Tests** - Storybook a11y addon + axe-core

### Testing Stack

- **Test Runner**: Vitest 4.0
- **Browser Testing**: Playwright + happy-dom
- **Visual Testing**: Storybook Test Runner with jest-image-snapshot
- **Component Testing**: React Testing Library
- **Coverage**: Vitest Coverage (V8 provider)

---

## Testing Architecture

### Monorepo Structure

```
i2c-dsm-monorepo/
├── vitest.workspace.ts          # Workspace-wide test configuration
├── apps/
│   └── storybook/
│       ├── .storybook/
│       │   ├── vitest.config.ts # Storybook component tests
│       │   ├── vitest.setup.ts  # Test setup for stories
│       │   └── test-runner.ts   # Visual regression config
│       └── stories/             # Story files (test cases)
└── packages/
    ├── reactui/
    │   ├── vitest.config.ts     # ReactUI unit tests
    │   ├── vitest.setup.ts      # Test setup
    │   └── src/
    │       └── components/
    │           └── ui/
    │               ├── test/
    │               │   ├── button.test.tsx  # Unit tests
    │               │   └── input.test.tsx   # Unit tests
    │               └── button.tsx
    ├── cli/                     # Node.js tests
    ├── design-tokens/           # Token generation tests
    └── internal/                # Utility tests
```

### Test Organization

- **Unit Tests**: `*.test.tsx` or `*.spec.tsx` files next to components
- **Story Tests**: Storybook stories with `play` functions
- **Visual Tests**: Snapshot-based tests via test-runner
- **E2E Tests**: (Future) Playwright E2E tests

---

## Running Tests

### Root Level (All Packages)

```bash
# Run all tests across the monorepo
pnpm test

# Run tests with UI
pnpm test:ui

# Run tests once (CI mode)
pnpm test:run

# Run tests with coverage
pnpm test:coverage

# Run specific project tests
pnpm test:reactui
pnpm test:storybook
```

### Package Level

```bash
# ReactUI package
cd packages/reactui
pnpm test              # Watch mode
pnpm test:ui           # Interactive UI
pnpm test:run          # Run once
pnpm test:coverage     # With coverage

# Storybook
cd apps/storybook
pnpm test              # Vitest component tests
pnpm test:visual       # Visual regression tests
pnpm test:visual:update # Update visual snapshots
pnpm test:visual:ci    # Visual tests in CI mode
```

### Filtering Tests

```bash
# Run specific test file
pnpm test button.test

# Run tests matching pattern
pnpm test --grep "Button"

# Run tests in watch mode for specific file
pnpm test button --watch
```

---

## Writing Component Tests

### Test Structure

Follow the **Arrange-Act-Assert** pattern:

```tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ComponentName } from './component-name';

describe('ComponentName', () => {
  describe('Rendering', () => {
    it('renders with required props', () => {
      // Arrange
      render(<ComponentName />);
      
      // Act & Assert
      expect(screen.getByRole('...')).toBeInTheDocument();
    });
  });

  describe('Interactions', () => {
    it('handles user interactions', async () => {
      // Arrange
      const user = userEvent.setup();
      const handleClick = vi.fn();
      render(<ComponentName onClick={handleClick} />);
      
      // Act
      await user.click(screen.getByRole('button'));
      
      // Assert
      expect(handleClick).toHaveBeenCalledTimes(1);
    });
  });
});
```

### Test Categories

Every component should have tests for:

1. **Rendering** - Component renders correctly
2. **Variants** - All visual variants work
3. **States** - Disabled, loading, error, etc.
4. **Interactions** - User events (click, input, hover)
5. **Accessibility** - ARIA attributes, keyboard navigation
6. **Custom Styling** - className merging

### Example: Button Component

```tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './button';

describe('Button Component', () => {
  describe('Rendering', () => {
    it('renders with children text', () => {
      render(<Button>Click me</Button>);
      expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
    });
  });

  describe('Variants', () => {
    it('applies destructive variant classes', () => {
      render(<Button variant="destructive">Delete</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('bg-destructive');
    });
  });

  describe('States', () => {
    it('handles disabled state', () => {
      render(<Button disabled>Disabled</Button>);
      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
    });
  });

  describe('Interactions', () => {
    it('handles click events', async () => {
      const handleClick = vi.fn();
      render(<Button onClick={handleClick}>Click me</Button>);
      
      await userEvent.click(screen.getByRole('button'));
      
      expect(handleClick).toHaveBeenCalled();
    });
  });

  describe('Accessibility', () => {
    it('supports aria-label', () => {
      render(<Button aria-label="Custom label">Icon</Button>);
      expect(screen.getByRole('button')).toHaveAccessibleName('Custom label');
    });
  });
});
```

### Testing Form Components

```tsx
describe('Input Component', () => {
  it('handles text input', async () => {
    const user = userEvent.setup();
    render(<Input />);
    
    const input = screen.getByRole('textbox') as HTMLInputElement;
    await user.type(input, 'Hello World');
    
    expect(input.value).toBe('Hello World');
  });

  it('handles onChange event', async () => {
    const handleChange = vi.fn();
    render(<Input onChange={handleChange} />);
    
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'Test');
    
    expect(handleChange).toHaveBeenCalled();
  });
});
```

### Testing Dialog/Modal Components

```tsx
describe('Dialog Component', () => {
  it('opens dialog on trigger click', async () => {
    render(
      <Dialog>
        <DialogTrigger>Open</DialogTrigger>
        <DialogContent>
          <DialogTitle>Title</DialogTitle>
          <DialogDescription>Description</DialogDescription>
        </DialogContent>
      </Dialog>
    );
    
    await userEvent.click(screen.getByText('Open'));
    
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Title')).toBeVisible();
  });

  it('closes dialog with close button', async () => {
    render(/* ... */);
    
    await userEvent.click(screen.getByText('Open'));
    await userEvent.click(screen.getByRole('button', { name: /close/i }));
    
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
```

---

## Visual Regression Testing

### How It Works

1. **Storybook Stories** serve as test cases
2. **Playwright** renders each story
3. **jest-image-snapshot** compares screenshots
4. **Diffs** are generated when changes detected

### Creating Visual Test Snapshots

```bash
# First time: Create baseline snapshots
cd apps/storybook
pnpm test:visual:update

# Subsequent runs: Compare against baseline
pnpm test:visual

# Update snapshots after intentional changes
pnpm test:visual:update
```

### Configuring Visual Tests in Stories

```tsx
// stories/Components/Basic/button.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@c4/reactui';

const meta: Meta<typeof Button> = {
  title: 'Components/Basic/Button',
  component: Button,
  parameters: {
    // Visual test configuration
    visualTest: {
      disable: false,          // Enable visual testing
      threshold: 0.01,         // 1% difference threshold
      fullPage: false,         // Screenshot component only
      viewport: {              // Custom viewport
        width: 1280,
        height: 720,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    children: 'Button',
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-2">
      <Button variant="default">Default</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
};
```

### Skipping Visual Tests

```tsx
export const DynamicContent: Story = {
  parameters: {
    visualTest: {
      disable: true,  // Skip this story in visual tests
    },
  },
  tags: ['skip-test'],  // Alternative: use tags
};
```

### Visual Test Output

- **Snapshots**: `apps/storybook/__snapshots__/*.png`
- **Diffs**: `apps/storybook/__snapshots__/__diff_output__/`
- **Reports**: Test runner generates HTML report

---

## Accessibility Testing

### Automated A11y Checks

Every story is automatically checked for accessibility violations using axe-core.

### Viewing A11y Results

1. Open Storybook: `pnpm dev:storybook`
2. Select any story
3. Check **Accessibility** panel (bottom)
4. Review violations, passes, and incomplete checks

### A11y Test Configuration

```tsx
// .storybook/preview.ts
export const parameters = {
  a11y: {
    config: {
      rules: [
        {
          id: 'color-contrast',
          enabled: true,
        },
        {
          id: 'label',
          enabled: true,
        },
      ],
    },
    options: {
      runOnly: {
        type: 'tag',
        values: ['wcag2a', 'wcag2aa', 'wcag21aa'],
      },
    },
  },
};
```

### Writing Accessible Components

✅ **DO:**
- Use semantic HTML elements
- Provide ARIA labels for icon buttons
- Support keyboard navigation
- Ensure sufficient color contrast
- Add focus indicators

❌ **DON'T:**
- Use `<div>` for interactive elements
- Omit labels for form inputs
- Rely solely on color for information
- Remove focus outlines without replacement

### Example: Accessible Button

```tsx
// Icon button with aria-label
<Button size="icon" aria-label="Delete item">
  <TrashIcon />
</Button>

// Button with visible text (no aria-label needed)
<Button>
  <TrashIcon />
  Delete
</Button>

// Button with loading state
<Button disabled={loading} aria-busy={loading}>
  {loading ? 'Loading...' : 'Submit'}
</Button>
```

---

## Coverage Requirements

### Current Thresholds

- **Lines**: 70%
- **Functions**: 70%
- **Branches**: 70%
- **Statements**: 70%

### Viewing Coverage

```bash
# Generate coverage report
pnpm test:coverage

# Open HTML report
open packages/reactui/coverage/index.html
```

### Coverage Reports in CI

Coverage reports are:
- Uploaded to Codecov
- Stored as artifacts (7 days)
- Displayed in PR summary

### Excluding from Coverage

```ts
// vitest.config.ts
export default defineConfig({
  test: {
    coverage: {
      exclude: [
        'node_modules/**',
        'dist/**',
        '**/*.stories.tsx',
        '**/*.config.*',
        '**/scripts/**',
      ],
    },
  },
});
```

---

## AI-Assisted Test Writing

### AI Prompts for Developers

Use these prompts with GitHub Copilot, ChatGPT, or Claude to generate tests:

#### Prompt 1: Generate Complete Test Suite

```
Generate a comprehensive Vitest test suite for the following React component.
Include tests for:
1. Rendering with all props variations
2. All visual variants (if applicable)
3. All size variants (if applicable)
4. Disabled, loading, and error states
5. User interactions (clicks, inputs, keyboard events)
6. Accessibility (ARIA attributes, keyboard navigation, screen reader support)
7. Custom className merging
8. Edge cases

Use React Testing Library and @testing-library/user-event.
Follow the Arrange-Act-Assert pattern.
Group tests using describe blocks for: Rendering, Variants, States, Interactions, Accessibility.

Component code:
[PASTE YOUR COMPONENT CODE HERE]
```

#### Prompt 2: Add Missing Test Cases

```
Review this test file and suggest missing test cases based on the component implementation.
Focus on:
- Untested props and variants
- Edge cases and error handling
- Keyboard navigation
- Accessibility requirements
- State transitions

Current tests:
[PASTE CURRENT TEST FILE]

Component code:
[PASTE COMPONENT CODE]
```

#### Prompt 3: Convert Story to Test

```
Convert this Storybook story into a Vitest unit test.
Extract all assertions from the play function and convert to React Testing Library tests.

Story code:
[PASTE STORY CODE]
```

#### Prompt 4: Generate Accessibility Tests

```
Generate accessibility-focused tests for this component.
Include tests for:
- Proper ARIA roles and attributes
- Keyboard navigation (Tab, Enter, Escape, Arrow keys)
- Screen reader announcements
- Focus management
- Color contrast (if applicable)

Component code:
[PASTE COMPONENT CODE]
```

#### Prompt 5: Generate Visual Regression Story

```
Create a comprehensive Storybook story for visual regression testing that covers:
1. All variants and sizes in a single view
2. All states (default, hover, focus, disabled, loading, error)
3. Responsive breakpoints
4. Dark mode variants
5. With and without icons
6. Edge cases (very long text, empty state, etc.)

Component:
[PASTE COMPONENT NAME AND IMPORT PATH]
```

### Example AI Workflow

1. **Write component** → `button.tsx`
2. **Use AI Prompt 1** → Generate initial test suite
3. **Review and customize** → Adjust for your component's specifics
4. **Run tests** → `pnpm test button`
5. **Check coverage** → `pnpm test:coverage`
6. **Use AI Prompt 2** → Fill coverage gaps
7. **Commit tests** → Include with component PR

---

## CI/CD Integration

### GitHub Actions Workflow

Tests run automatically on every PR:

```yaml
# .github/workflows/pr-checks.yml

jobs:
  test-components:
    - Run unit tests with Vitest
    - Generate coverage reports
    - Upload to Codecov
  
  test-visual:
    - Build Storybook
    - Run Playwright visual tests
    - Upload diff images on failure
  
  test-accessibility:
    - Run a11y checks
    - Report violations
```

### Test Output in PRs

GitHub PR checks show:
- ✅ **Unit Tests** - Pass/fail status
- 👁️ **Visual Tests** - Screenshot diffs
- ♿ **Accessibility** - Violation count
- 📊 **Coverage** - Percentage change

### Local Pre-Push Hook (Optional)

Add to `.git/hooks/pre-push`:

```bash
#!/bin/sh
pnpm test:run
if [ $? -ne 0 ]; then
  echo "Tests failed. Push aborted."
  exit 1
fi
```

---

## Best Practices

### ✅ DO

1. **Write tests alongside components** - Same PR
2. **Test user behavior, not implementation** - Focus on what users see and do
3. **Use semantic queries** - `getByRole`, `getByLabelText` over `getByTestId`
4. **Test accessibility** - Screen reader support, keyboard navigation
5. **Keep tests simple and readable** - Future you will thank you
6. **Mock external dependencies** - APIs, timers, random values
7. **Use user-event for interactions** - More realistic than fireEvent
8. **Group related tests** - Use describe blocks
9. **Follow AAA pattern** - Arrange, Act, Assert
10. **Update snapshots intentionally** - Don't blindly update

### ❌ DON'T

1. **Don't test implementation details** - Internal state, class names
2. **Don't use `getByTestId` as first choice** - Use semantic queries
3. **Don't test third-party libraries** - Trust Radix, React Hook Form, etc.
4. **Don't write brittle tests** - Avoid specific class name assertions
5. **Don't skip accessibility** - It's not optional
6. **Don't test multiple things in one test** - Keep tests focused
7. **Don't forget to test error states** - Happy path isn't enough
8. **Don't ignore flaky tests** - Fix or remove them
9. **Don't commit `.only` or `.skip`** - Clean up before pushing
10. **Don't test generated/bundled code** - Test source files only

### Query Priority (React Testing Library)

```tsx
// 1. Accessible to everyone (BEST)
getByRole('button', { name: /submit/i })
getByLabelText('Username')
getByPlaceholderText('Enter email')
getByText('Welcome')

// 2. Semantic queries (GOOD)
getByAltText('Profile picture')
getByTitle('Close')

// 3. Test IDs (LAST RESORT)
getByTestId('submit-button')  // Only when no other option
```

### Async Testing

```tsx
// ✅ DO: Use user-event (async)
const user = userEvent.setup();
await user.click(button);
await user.type(input, 'text');

// ❌ DON'T: Use fireEvent for user interactions
fireEvent.click(button);  // Less realistic

// ✅ DO: Wait for elements
await screen.findByText('Loaded');  // Waits up to 1000ms
await waitFor(() => expect(callback).toHaveBeenCalled());

// ❌ DON'T: Use arbitrary timeouts
await new Promise(resolve => setTimeout(resolve, 1000));  // Flaky!
```

### Mocking

```tsx
import { vi } from 'vitest';

// Mock functions
const handleClick = vi.fn();

// Mock modules
vi.mock('@/utils/api', () => ({
  fetchData: vi.fn(() => Promise.resolve({ data: 'mock' })),
}));

// Mock timers
vi.useFakeTimers();
vi.advanceTimersByTime(1000);
vi.useRealTimers();
```

---

## Component Testing Checklist

Use this checklist when adding tests for a new component:

### Required Tests

- [ ] Component renders without crashing
- [ ] Component renders with all required props
- [ ] All variants render correctly
- [ ] All sizes render correctly
- [ ] Disabled state works
- [ ] Loading state works (if applicable)
- [ ] Error state works (if applicable)
- [ ] User interactions trigger expected behavior
- [ ] onChange/onClick handlers are called
- [ ] Custom className is applied
- [ ] Component is keyboard accessible
- [ ] Component has proper ARIA attributes
- [ ] Component works with screen readers
- [ ] Visual snapshot exists in Storybook

### Optional Tests (as needed)

- [ ] Form validation works
- [ ] Controlled vs uncontrolled modes
- [ ] API integration (mocked)
- [ ] Animation/transition behavior
- [ ] Responsive behavior
- [ ] Dark mode support
- [ ] RTL (right-to-left) support

---

## Troubleshooting

### Common Issues

#### "Cannot find module '@testing-library/react'"

```bash
cd packages/reactui
pnpm install
```

#### "Snapshot mismatch"

```bash
# Review the diff in __snapshots__/__diff_output__/
# If change is intentional:
pnpm test:visual:update
```

#### "Tests pass locally but fail in CI"

- Check for timezone differences
- Verify dependencies are installed
- Check for flaky async tests
- Review CI logs for environment differences

#### "Coverage threshold not met"

```bash
# Generate coverage report
pnpm test:coverage

# Open HTML report
open packages/reactui/coverage/index.html

# Identify untested code and add tests
```

---

## Resources

### Documentation

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
- [Playwright](https://playwright.dev/)
- [Storybook Testing](https://storybook.js.org/docs/writing-tests)
- [Jest Image Snapshot](https://github.com/americanexpress/jest-image-snapshot)

### Internal Docs

- [Developer Guide](./DEVELOPER_GUIDE.md)
- [Component Development](./DEVELOPER_GUIDE.md#component-development)
- [Storybook Testing Guide](../apps/storybook/stories/Developer/testing-guide.mdx)

### Examples

- [Button Tests](../packages/reactui/src/components/ui/test/button.test.tsx)
- [Input Tests](../packages/reactui/src/components/ui/test/input.test.tsx)
- [Visual Test Configuration](../apps/storybook/.storybook/test-runner.ts)

---

## Questions?

For questions or issues:
1. Check this guide
2. Review example tests
3. Ask in team chat
4. Create a GitHub discussion

Happy testing! 🧪
