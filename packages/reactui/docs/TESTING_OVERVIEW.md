# Testing Infrastructure Overview

This document provides a quick overview of the testing infrastructure for `@c4/reactui`.

## Quick Start

### From Monorepo Root

```bash
# Run unit tests
pnpm test

# Run unit tests in watch mode
pnpm test:watch

# Run unit tests with coverage
pnpm test:coverage

# Run visual tests (Storybook)
pnpm test:visual:ci

# Run ALL tests (unit + visual)
pnpm test:all

# Development mode (watch + Storybook)
pnpm test:dev
```

### From ReactUI Package

```bash
cd packages/reactui

# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage
pnpm test:coverage

# Run specific component tests
pnpm test -- button.test.tsx
```

## VS Code Tasks

Use `Ctrl+Shift+P` → "Tasks: Run Task" to access:

| Task | Description |
|------|-------------|
| 🧪 Run Unit Tests | Run all Jest unit tests |
| 🧪 Unit Tests (Watch) | Watch mode for development |
| 🧪 Unit Tests (Coverage) | Generate coverage report |
| 🎨 Visual Tests (Storybook) | Run Storybook visual regression |
| 🎨 Visual Tests (Update Baselines) | Update visual snapshots |
| 🧪🎨 Run All Tests | Run unit + visual tests |
| 🔄 Test Dev Mode | Watch + Storybook together |

## Documentation

| Document | Description |
|----------|-------------|
| [UNIT_TESTING_GUIDE.md](./UNIT_TESTING_GUIDE.md) | Comprehensive testing guidelines |
| [TESTING_PROMPTS.md](./TESTING_PROMPTS.md) | AI-assisted test generation prompts |

## Directory Structure

```
packages/reactui/
├── __tests__/                    # Test files
│   ├── components/
│   │   ├── ui/                   # shadcn component tests
│   │   │   └── button.test.tsx   # ✅ Complete
│   │   └── custom/               # Custom component tests
│   └── README.md                 # Test directory documentation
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
├── babel.config.json             # Babel configuration
├── jest.config.js                # Jest configuration
└── jest.setup.js                 # Test environment setup
```

## Test Categories

### Component Tests (`*.test.tsx`)
Standard unit tests for component behavior, props, interactions, and accessibility.
- Includes a11y tests in dedicated describe block (e.g., `Button - Accessibility`)

### Integration Tests (`*.integration.test.tsx`)
Multi-component workflow tests and form integration.

### Visual Tests (Storybook)
Visual regression testing is handled by **Storybook Test Runner** in `apps/storybook`.

```bash
# Run visual tests
pnpm --filter @c4/storybook test:visual

# Update baselines
pnpm --filter @c4/storybook test:visual:update
```

## Coverage Targets

| Area | Target |
|------|--------|
| UI Components (`ui/`) | 80% |
| Custom Components (`custom/`) | 75% |
| Hooks | 75% |
| Utilities | 85% |

## Fixtures

All fixtures are centralized in `__fixtures__/` and exported from the index:

```tsx
import {
  // Component props
  buttonPropsFixtures,
  inputPropsFixtures,
  
  // State builders
  createDisabledState,
  createLoadingState,
  createErrorState,
  
  // Other utilities
  keyboardEvents,
  setupTheme,
  viewports,
} from '../../../__fixtures__';
```

## Adding New Component Tests

1. Create file: `__tests__/components/ui/{component}.test.tsx`
2. Import component and fixtures
3. Follow the test structure in `button.test.tsx` as reference
4. Include: Rendering, Variants, States, Interactions, Accessibility
5. Run tests to verify

## CI/CD Integration

Tests run automatically on:
- Push to `main` or `develop`
- Pull request creation/update

---

*For detailed documentation, see [UNIT_TESTING_GUIDE.md](./UNIT_TESTING_GUIDE.md)*
