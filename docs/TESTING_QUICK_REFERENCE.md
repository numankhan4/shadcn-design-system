# Testing Quick Reference

## 🚀 Common Commands

```bash
# Run all tests
pnpm test

# Run tests with UI
pnpm test:ui

# Run tests once (CI mode)
pnpm test:run

# Run with coverage
pnpm test:coverage

# Run specific package
pnpm test:reactui
pnpm test:storybook

# Run visual tests (Storybook must be running on port 6006)
pnpm --filter storybook test:visual -- --url http://localhost:6006

# Update visual snapshots
pnpm --filter storybook test:visual:update -- --url http://localhost:6006

# Filter by file name
pnpm test button

# Filter visual tests by file path
pnpm test:visual -- --url http://localhost:6006 stories/Components/Basic/Button.stories.tsx

# Watch mode
pnpm test:watch
```

---

## ✍️ Writing Tests - Quick Template

```tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { YourComponent } from './your-component';

describe('YourComponent', () => {
  it('renders correctly', () => {
    render(<YourComponent />);
    expect(screen.getByRole('...')).toBeInTheDocument();
  });

  it('handles interactions', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<YourComponent onClick={handleClick} />);
    
    await user.click(screen.getByRole('button'));
    
    expect(handleClick).toHaveBeenCalled();
  });
});
```

---

## 🤖 AI Prompt (Copy & Paste)

```
Generate a comprehensive Vitest test suite for this React component.
Include tests for:
1. Rendering with all props
2. All variants and sizes
3. States (disabled, loading, error)
4. User interactions
5. Accessibility (ARIA, keyboard)
6. Custom className

Use React Testing Library, @testing-library/user-event, and Vitest.
Follow Arrange-Act-Assert pattern.

Component:
[PASTE CODE HERE]
```

---

## 🔍 Query Cheat Sheet

```tsx
// Best (by accessibility)
getByRole('button', { name: /submit/i })
getByLabelText('Username')
getByPlaceholderText('Email')

// Good (semantic)
getByText('Welcome')
getByAltText('Logo')

// Last resort
getByTestId('custom-id')
```

---

## ✅ Test Checklist

- [ ] Component renders
- [ ] All variants work
- [ ] Handles interactions
- [ ] Accessible (ARIA, keyboard)
- [ ] Coverage ≥ 70%
- [ ] Visual story exists
- [ ] No a11y violations

---

## 🎯 Coverage Requirements

- **Lines**: 70%
- **Functions**: 70%
- **Branches**: 70%
- **Statements**: 70%

View report: `pnpm test:coverage` then open `coverage/index.html`

---

## 📁 Where to Put Tests

```
packages/reactui/src/components/ui/
├── button.tsx
└── button.test.tsx  ← Put test here
```

---

## 🐛 Common Issues

**"Cannot find module"**
```bash
pnpm install
```

**"Snapshot mismatch"**
```bash
# Review diff, then if intentional:
pnpm --filter storybook test:visual:update
```

**"Tests pass locally but fail in CI"**
- Check for flaky async tests
- Add proper waits: `await waitFor(...)`, `await screen.findBy...`

---

## 📚 Full Documentation

See [TESTING_GUIDE.md](./TESTING_GUIDE.md) for comprehensive guide.

---

## 💡 Pro Tips

1. **Use AI** - Let Copilot/ChatGPT generate test scaffolding
2. **Test behavior, not implementation** - Focus on what users see/do
3. **Use semantic queries** - `getByRole` > `getByTestId`
4. **Keep tests simple** - One assertion per test when possible
5. **Run tests before pushing** - `pnpm test:run`

---

**Need help?** Check the [full testing guide](./TESTING_GUIDE.md) or ask in chat!
