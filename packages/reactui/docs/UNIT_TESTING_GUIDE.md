# Unit Testing Guide for @c4/reactui

This guide provides comprehensive documentation for writing and maintaining unit tests in the @c4/reactui package.

---

## Table of Contents

1. [Overview](#overview)
2. [Quick Start](#quick-start)
3. [Directory Structure](#directory-structure)
4. [Testing Framework](#testing-framework)
5. [Writing Tests](#writing-tests)
6. [Component Categories](#component-categories)
7. [Test Patterns](#test-patterns)
8. [Fixtures & Test Data](#fixtures--test-data)
9. [Accessibility Testing](#accessibility-testing)
10. [Running Tests](#running-tests)
11. [CI/CD Integration](#cicd-integration)
12. [Troubleshooting](#troubleshooting)

---

## Overview

### Goals

- **Quality Assurance**: Catch regressions before they reach production
- **Documentation**: Tests serve as living documentation of component behavior
- **Confidence**: Enable refactoring without fear of breaking changes
- **Accessibility**: Ensure components meet WCAG 2.1 AA standards

### Coverage Targets

| Component Type | Target Coverage |
|---------------|-----------------|
| UI Components (shadcn) | 80% |
| Custom Components | 75% |
| Component Variants | 75% |

---

## Quick Start

### Run All Tests
```bash
pnpm --filter @c4/reactui test
```

### Run Tests in Watch Mode
```bash
pnpm --filter @c4/reactui test:watch
```

### Run Tests with Coverage
```bash
pnpm --filter @c4/reactui test:coverage
```

### Run Specific Test File
```bash
pnpm --filter @c4/reactui test -- button.test.tsx
```

---

## Directory Structure

```
packages/reactui/
├── __tests__/                    # Test files
│   ├── components/
│   │   ├── ui/                   # shadcn component tests
│   │   │   ├── button.test.tsx
│   │   │   ├── input.test.tsx
│   │   │   └── ...
│   │   └── custom/               # Custom component tests
│   │       ├── date-picker.test.tsx
│   │       └── ...
│   ├── hooks/                    # Hook tests
│   └── utils/                    # Utility function tests
│
├── __fixtures__/                 # Shared test data
│   ├── index.ts                  # Central exports
│   ├── component-props-fixtures.ts
│   ├── state-builders.ts
│   ├── form-fixtures.ts
│   ├── theme-fixtures.ts
│   ├── accessibility-fixtures.ts
│   └── responsive-fixtures.ts
│
├── __mocks__/                    # Module mocks
│   ├── design-tokens.js
│   └── shad-icons.js
│
├── jest.config.js                # Jest configuration
└── jest.setup.js                 # Test environment setup
```

---

## Testing Framework

### Stack

| Tool | Purpose |
|------|---------|
| **Jest** | Test runner and assertion library |
| **@testing-library/react** | Component rendering and queries |
| **@testing-library/jest-dom** | Custom DOM matchers |
| **@testing-library/user-event** | User interaction simulation |

### Configuration

The Jest configuration (`jest.config.js`) includes:

- **Transform**: babel-jest for TypeScript/JSX
- **Module Aliases**: `@c4/reactui` maps to source
- **Test Patterns**: `*.test.tsx`, `*.integration.test.tsx`
- **Coverage Thresholds**: Enforced per directory

> **Note:** Visual regression testing is handled by Storybook Test Runner, not Jest snapshots. See [Visual Testing](#visual-testing-storybook) section.

### Setup File

The `jest.setup.js` includes:

- Browser API mocks (matchMedia, IntersectionObserver, ResizeObserver)
- React portal mocks for dialogs/popovers
- Custom matchers for accessibility testing

---

## Writing Tests

### Test File Template

```tsx
/**
 * ComponentName Unit Tests
 * 
 * Tests the ComponentName component from @c4/reactui.
 * 
 * Test Coverage:
 * - Rendering (props, children, className)
 * - Variants and sizes
 * - States (disabled, loading, error)
 * - Interactions (click, keyboard)
 * - Accessibility (ARIA, focus)
 * 
 * @see docs/UNIT_TESTING_GUIDE.md
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ComponentName } from '../../src/components/ui/ComponentName';
import { componentPropsFixtures } from '../../__fixtures__';

describe('ComponentName - Rendering', () => {
  it('renders with default props', () => {
    render(<ComponentName>Content</ComponentName>);
    expect(screen.getByRole('...')).toBeInTheDocument();
  });
});

describe('ComponentName - Interactions', () => {
  it('handles click events', async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();
    
    render(<ComponentName onClick={handleClick}>Click</ComponentName>);
    await user.click(screen.getByRole('...'));
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});

describe('ComponentName - Accessibility', () => {
  it('has correct ARIA attributes', () => {
    render(<ComponentName>Accessible</ComponentName>);
    expect(screen.getByRole('...')).toHaveAttribute('...');
  });
});
```

### Naming Conventions

| Type | Pattern | Example |
|------|---------|---------|
| Test file | `{component}.test.tsx` | `button.test.tsx` |
| Integration test | `{component}.integration.test.tsx` | `form.integration.test.tsx` |
| Describe block | `ComponentName - Category` | `Button - Interactions` |
| Test case | `{action} {expected result}` | `calls onClick when clicked` |

**Note:** A11y tests are included within the main `.test.tsx` file under a dedicated describe block (e.g., `Button - Accessibility`). Separate `.a11y.test.tsx` files are not required.

---

## Component Categories

### 1. shadcn UI Components (`src/components/ui/`)

Components sourced from shadcn/ui. These should NOT be modified directly.

**Testing Focus:**
- Wrapper behavior
- Prop forwarding
- Theme integration
- Custom className merging

**Example:**
```tsx
describe('Button - shadcn Integration', () => {
  it('forwards className to base component', () => {
    render(<Button className="custom">Test</Button>);
    expect(screen.getByRole('button')).toHaveClass('custom');
  });
});
```

### 2. Custom Components (`src/components/custom/`)

Custom-built components for i2c-specific needs.

**Testing Focus:**
- Full component logic
- Custom hooks usage
- State management
- Complex interactions

### 3. Component Variants (`@c4/component-variants`)

Extended components with additional variants/configurations.

**Testing Focus:**
- Extended variant support
- Override behavior
- Backward compatibility

---

## Test Patterns

### Pattern 1: Props Matrix Testing

Use `it.each()` to test multiple prop combinations:

```tsx
import { buttonPropsFixtures } from '../../__fixtures__';

describe('Button - Variants', () => {
  it.each(buttonPropsFixtures.variants)(
    'renders %s variant correctly',
    (variant) => {
      render(<Button variant={variant}>{variant}</Button>);
      expect(screen.getByRole('button')).toHaveAttribute('data-variant', variant);
    }
  );
});
```

### Pattern 2: State Builders

Use factory functions for consistent state testing:

```tsx
import { createDisabledState, createLoadingState } from '../../__fixtures__';

it('handles disabled state', () => {
  const disabledProps = createDisabledState();
  render(<Button {...disabledProps}>Disabled</Button>);
  expect(screen.getByRole('button')).toBeDisabled();
});

it('handles loading state', () => {
  const loadingProps = createLoadingState();
  render(<Button {...loadingProps}>Loading</Button>);
  expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
});
```

### Pattern 3: User Event Interactions

Always use `userEvent` over `fireEvent`:

```tsx
it('handles click interaction', async () => {
  const user = userEvent.setup();
  const handleClick = jest.fn();
  
  render(<Button onClick={handleClick}>Click</Button>);
  await user.click(screen.getByRole('button'));
  
  expect(handleClick).toHaveBeenCalledTimes(1);
});
```

### Pattern 4: Keyboard Navigation

Test keyboard accessibility:

```tsx
it('activates on Enter key', async () => {
  const user = userEvent.setup();
  const handleClick = jest.fn();
  
  render(<Button onClick={handleClick}>Enter Test</Button>);
  
  screen.getByRole('button').focus();
  await user.keyboard('{Enter}');
  
  expect(handleClick).toHaveBeenCalledTimes(1);
});
```

### Pattern 5: Focus Management

Test focus behavior for modal/dialog components:

```tsx
import { focusTrapScenarios } from '../../__fixtures__/accessibility-fixtures';

it('traps focus within dialog', async () => {
  const user = userEvent.setup();
  
  render(
    <Dialog open>
      <DialogContent>
        <button>First</button>
        <button>Last</button>
      </DialogContent>
    </Dialog>
  );
  
  // Tab from last to first (focus trap)
  screen.getByRole('button', { name: 'Last' }).focus();
  await user.tab();
  
  expect(screen.getByRole('button', { name: 'First' })).toHaveFocus();
});
```

---

## Fixtures & Test Data

### Central Imports

Import all fixtures from the central index:

```tsx
import {
  // Component props
  buttonPropsFixtures,
  inputPropsFixtures,
  
  // State builders
  createDisabledState,
  createLoadingState,
  createErrorState,
  
  // Form testing
  mockUsers,
  validFormValues,
  
  // Theme testing
  setupTheme,
  cleanupTheme,
  
  // Accessibility
  keyboardEvents,
  ariaRoles,
  
  // Responsive
  viewports,
  simulateViewport,
} from '../../__fixtures__';
```

### Props Fixtures

Each component has a props fixture with:

```tsx
export const buttonPropsFixtures = {
  // Array of valid variant values
  variants: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
  
  // Array of valid size values
  sizes: ['default', 'sm', 'lg', 'icon', 'icon-sm', 'icon-lg'],
  
  // Common state props
  states: { disabled: true },
  
  // Generate all combinations for regression testing
  getAllCombinations: () => [...],
};
```

### State Builders

Factory functions for common component states:

```tsx
// Returns { disabled: true, 'aria-disabled': true }
createDisabledState()

// Returns { disabled: true, 'aria-busy': true }
createLoadingState()

// Returns { 'aria-invalid': true, 'aria-errormessage': errorId }
createErrorState(errorId)

// Combine multiple states
createCompositeState(['disabled', 'loading'])
```

---

## Accessibility Testing

### Required A11y Tests

Every component must include these tests:

1. **Role Verification**: Correct ARIA role
2. **Keyboard Navigation**: Tab, Enter, Space, Escape
3. **Focus Management**: Visible focus indicator
4. **ARIA Attributes**: Labels, descriptions, states
5. **Screen Reader**: Announcements and live regions

### A11y Test Example

```tsx
describe('Button - Accessibility', () => {
  it('has button role', () => {
    render(<Button>Click</Button>);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('is focusable', () => {
    render(<Button>Focus</Button>);
    const button = screen.getByRole('button');
    button.focus();
    expect(button).toHaveFocus();
  });

  it('has accessible name', () => {
    render(<Button>Submit Form</Button>);
    expect(screen.getByRole('button', { name: /submit form/i })).toBeInTheDocument();
  });

  it('excludes disabled buttons from tab order', async () => {
    const user = userEvent.setup();
    render(
      <>
        <Button>First</Button>
        <Button disabled>Disabled</Button>
        <Button>Last</Button>
      </>
    );
    
    await user.tab();
    expect(screen.getByRole('button', { name: 'First' })).toHaveFocus();
    
    await user.tab();
    expect(screen.getByRole('button', { name: 'Last' })).toHaveFocus();
  });
});
```

### WCAG Scenarios Fixture

```tsx
import { wcagScenarios } from '../../__fixtures__/accessibility-fixtures';

// Use predefined WCAG test scenarios
describe.each(wcagScenarios.colorContrast)('Color Contrast - %s', (scenario) => {
  it(`meets ${scenario.level} contrast requirements`, () => {
    // Test implementation
  });
});
```

---

## Running Tests

### Commands

```bash
# Run all tests
pnpm --filter @c4/reactui test

# Watch mode (development)
pnpm --filter @c4/reactui test:watch

# Coverage report
pnpm --filter @c4/reactui test:coverage

# Run specific test file
pnpm --filter @c4/reactui test -- button.test.tsx

# Run tests matching pattern
pnpm --filter @c4/reactui test -- --testNamePattern="Accessibility"

# Update snapshots
pnpm --filter @c4/reactui test -- -u

# Run only changed files
pnpm --filter @c4/reactui test -- --onlyChanged
```

### VS Code Integration

Use the Jest extension for inline test running:

1. Install "Jest" extension (orta.vscode-jest)
2. Tests appear with ▶️ icons
3. Click to run individual tests
4. View inline coverage

---

## CI/CD Integration

### GitHub Actions Workflow

Tests run automatically on:
- Push to `main` or `develop`
- Pull request creation/update

### Pipeline Stages

```yaml
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v4
      - run: pnpm install
      - run: pnpm --filter @c4/reactui test:coverage
      - name: Upload Coverage
        uses: codecov/codecov-action@v3
```

### Pre-commit Hooks

Tests run via Husky on pre-push:

```bash
# .husky/pre-push
pnpm --filter @c4/reactui test --onlyChanged
```

---

## Visual Testing (Storybook)

Visual regression testing is handled by **Storybook Test Runner**, not Jest snapshots. This provides true pixel-by-pixel comparison of component rendering.

### Why Storybook for Visual Testing?

| Approach | Captures | Best For |
|----------|----------|----------|
| Jest Snapshots | HTML structure only | Detecting DOM changes |
| **Storybook Visual** | Actual pixels rendered | True visual regression |

### Running Visual Tests

```bash
# Navigate to storybook
cd apps/storybook

# Run visual tests locally (requires Storybook running)
pnpm test:visual

# Update baseline screenshots
pnpm test:visual:update

# Run in CI mode (auto-starts Storybook)
pnpm test:visual:ci

# Cloud-based visual testing (Chromatic)
pnpm chromatic
```

### How It Works

1. **Stories = Test Cases**: Each component story serves as a visual test
2. **Screenshot Capture**: Test runner captures pixel screenshots
3. **Baseline Comparison**: New screenshots compared to baselines
4. **Visual Diff**: Pixel differences highlighted on failure

### Story Configuration for Visual Tests

```tsx
// In Button.stories.tsx
export const Primary: Story = {
  args: {
    variant: 'default',
    children: 'Button',
  },
  parameters: {
    // Visual test settings
    chromatic: { 
      disableSnapshot: false,  // Enable/disable
      delay: 300,              // Wait for animations
    },
  },
};
```

### Visual Test Results

- **Local**: Screenshots saved to `apps/storybook/__snapshots__/`
- **CI**: Visual diffs shown in PR checks
- **Chromatic**: Web UI for reviewing visual changes

---

## Troubleshooting

### Common Issues

#### 1. "Cannot find module '@c4/design-tokens'"

**Solution**: Ensure mock exists at `__mocks__/design-tokens.js`

#### 2. "matchMedia is not a function"

**Solution**: Check `jest.setup.js` has matchMedia mock

#### 3. "Portal container not found"

**Solution**: Mock createPortal in `jest.setup.js`:
```js
jest.mock('react-dom', () => ({
  ...jest.requireActual('react-dom'),
  createPortal: (node) => node,
}));
```

#### 4. "act() warning"

**Solution**: Wrap state updates in act() or use userEvent.setup():
```tsx
const user = userEvent.setup();
await user.click(button);
```

#### 5. Tests timeout on dialogs

**Solution**: Ensure Dialog has `open={true}` prop:
```tsx
render(<Dialog open><DialogContent>...</DialogContent></Dialog>);
```

### Debug Tips

1. **Screen debug**: `screen.debug()` to print DOM
2. **Specific element**: `screen.debug(element)`
3. **Roles**: `screen.getByRole('button')` - use correct role
4. **Test IDs**: Fallback to `data-testid` when needed

---

## References

- [Testing Library Docs](https://testing-library.com/docs/)
- [Jest Docs](https://jestjs.io/docs/getting-started)
- [WAI-ARIA Practices](https://www.w3.org/WAI/ARIA/apg/)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

---

*Last updated: 2024*
