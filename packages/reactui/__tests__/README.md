# ReactUI Tests

This directory contains all tests for the @c4/reactui package.

## Directory Structure

```
__tests__/
├── components/
│   ├── ui/           # Tests for shadcn-based UI components (51 components)
│   ├── custom/       # Tests for custom components (FAB, MultiStep, etc.)
│   └── theme/        # Tests for theme-related components
├── hooks/            # Tests for React hooks
├── lib/              # Tests for utilities and helpers
├── integration/      # Cross-component integration tests
└── e2e/              # End-to-end tests (Playwright)
```

## Test File Naming Convention

- `component.test.tsx` - Unit tests (rendering, props, interactions)
- `component.a11y.test.tsx` - Accessibility tests (keyboard, ARIA)
- `component.integration.test.tsx` - Integration tests (multi-component)
- `component.visual.test.tsx` - Visual regression tests (snapshots)

## Running Tests

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test -- --watch

# Run with coverage
pnpm test -- --coverage

# Run specific test file
pnpm test -- button.test.tsx

# Run tests matching pattern
pnpm test -- --testNamePattern="Button"
```

## Writing Tests

See `docs/UNIT_TESTING_GUIDE.md` for detailed guidelines.

### Quick Example

```tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from '@c4/reactui'

describe('Button', () => {
  it('renders with text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument()
  })

  it('calls onClick when clicked', async () => {
    const onClick = jest.fn()
    render(<Button onClick={onClick}>Click</Button>)
    await userEvent.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
```

## Coverage Requirements

| Component Type | Minimum Coverage |
|----------------|------------------|
| UI Components  | 80% |
| Custom Components | 75% |
| Hooks | 85% |
| Utilities | 90% |

## Related Documentation

- [Unit Testing Guide](../docs/UNIT_TESTING_GUIDE.md)
- [Accessibility Testing Guide](../docs/ACCESSIBILITY_ADDON_GUIDE.md)
- [Visual Testing Guide](../docs/VISUAL_TESTING_GUIDE.md)
