# Testing Implementation Plan
## ReactUI & Component-Variants Packages

**Status:** Implementation Plan v1.0  
**Created:** January 2026  
**Target Packages:** @c4/reactui, @c4/component-variants  
**Total Components to Test:** 77  

---

## EXECUTIVE SUMMARY

This comprehensive testing plan outlines a structured 10-week rollout for implementing automated tests across the ReactUI package (57 components) and Component-Variants package (20 variant components). The plan establishes clear test types, workflow integration, and CI/CD automation while maintaining development velocity.

### Key Metrics
- **Components to Test:** 77 total
- **Test Coverage Target:** 80%+ initial, 90%+ by week 10
- **Timeline:** 10 weeks, phased approach
- **Team Size:** 2-3 developers
- **Automation Focus:** 89% average automation level
- **AI Assistance:** 50-70% code generation on unit tests

---

## PART 1: WHERE TESTS LIVE (Directory Structure)

### ReactUI Test Structure
```
packages/reactui/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   ├── custom/
│   │   └── theme/
│   ├── hooks/
│   ├── lib/
│   ├── utils/
│   └── types/
├── __tests__/                    # New: All test files
│   ├── components/
│   │   ├── ui/                   # 51 UI component tests
│   │   ├── custom/               # 6 custom component tests
│   │   └── theme/                # 1 theme component test
│   ├── hooks/                    # Hook tests
│   ├── lib/                      # Utility & helper tests
│   └── integration/              # Cross-component tests
├── __fixtures__/                 # Test data & builders
│   ├── form-fixtures.ts
│   ├── theme-fixtures.ts
│   ├── component-props-fixtures.ts
│   ├── state-builders.ts
│   ├── responsive-fixtures.ts
│   └── accessibility-fixtures.ts
├── jest.config.js                # Jest configuration
├── jest.setup.ts                 # Test environment setup
└── tsconfig.test.json            # TypeScript config for tests
```

### Component-Variants Test Structure
```
packages/component-variants/
├── components/
│   ├── avatar/
│   ├── badge/
│   ├── calendar/
│   ├── color-picker/
│   ├── combobox/
│   ├── confetti/
│   ├── copy-button/
│   ├── input/
│   ├── label/
│   ├── pagination/
│   ├── payment-card/
│   ├── sidebar/
│   ├── signature-pro/
│   └── tour/
├── __tests__/                    # New: All variant tests
│   ├── components/               # 20 variant tests
│   └── integration/              # Variant integration tests
├── __fixtures__/                 # Variant-specific fixtures
├── jest.config.js                # Jest configuration
└── jest.setup.ts                 # Test environment setup
```

### E2E Tests Structure
```
packages/reactui/
├── e2e/                          # End-to-End tests
│   ├── keyboard-navigation.spec.ts
│   ├── theme-persistence.spec.ts
│   └── fixtures/
│       ├── test-data.ts
│       └── page-objects.ts
├── playwright.config.ts
└── .env.test
```

### Shared Test Utilities
```
packages/internal/
├── src/
│   ├── testing/                  # Shared test utilities
│   │   ├── render-with-theme.tsx
│   │   ├── test-utils.ts
│   │   ├── mocks/
│   │   │   ├── window-matches-media.ts
│   │   │   └── intersection-observer.ts
│   │   └── fixtures/
│   │       └── sample-data.ts
```

---

## PART 2: WHAT GETS TESTED (77 Total Components Breakdown)

### ReactUI Components (57 total)

#### UI Components (51 total)

**Form Components (14)**
- Input Components: Input.tsx, Textarea.tsx, Input-Group.tsx
- Selection: Select.tsx, Checkbox.tsx, Radio-Group.tsx, Switch.tsx, Toggle.tsx, Toggle-Group.tsx, Native-Select.tsx
- Advanced: Form.tsx, Field.tsx, Input-OTP.tsx, Calendar.tsx

**Layout Components (12)**
- Containers: Card.tsx, Sheet.tsx, Drawer.tsx, Dialog.tsx, Popover.tsx, Hover-Card.tsx
- Navigation: Breadcrumb.tsx, Pagination.tsx, Navigation-Menu.tsx, Menubar.tsx
- Spacing: Separator.tsx, Resizable.tsx

**Data Display (10)**
- Tables & Lists: Table.tsx, Sortable.tsx, Carousel.tsx
- Feedback: Badge.tsx, Alert.tsx, Alert-Dialog.tsx, Progress.tsx, Slider.tsx
- Info: Tooltip.tsx, KBD.tsx

**Visual Components (10)**
- Buttons: Button.tsx, Button-Group.tsx
- Display: Avatar.tsx, Skeleton.tsx, Spinner.tsx
- Collections: Dropdown-Menu.tsx, Context-Menu.tsx, Command.tsx, Tabs.tsx
- Special: Accordion.tsx, Collapsible.tsx, Aspect-Ratio.tsx, Empty.tsx

**Other (5)**
- Label.tsx, Item.tsx, Sonner.tsx, Tour.tsx, Scroll-Area.tsx, Chart.tsx

#### Custom Components (6 total)
1. **FAB System** - 7 sub-components
2. **File-Tree** - 1 component
3. **Inline-Edit** - 1 component
4. **Multi-Step** - 1 component
5. **Phone-Input** - 1 component
6. **Theme Switcher** - 1 component

### Component-Variants (20 total)
Avatar, Badge, Calendar, Color-Picker, Combobox, Confetti, Copy-Button, Input, Label, Pagination, Payment-Card, Sidebar, Signature-Pro, Tour, + 6 extended variants

---

## PART 3: HOW TESTS WORK (4 Different Test Types with Examples)

### Test Type 1: Unit Tests (Jest)
Tests individual component rendering and props.

**Location:** `packages/reactui/__tests__/components/ui/button.test.tsx`

```typescript
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from '@c4/reactui'

describe('Button Component', () => {
  it('renders with text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument()
  })

  it('applies variant classes', () => {
    const { container } = render(<Button variant="destructive">Delete</Button>)
    expect(container.querySelector('button')).toHaveClass('bg-destructive')
  })

  it('calls onClick handler when clicked', async () => {
    const handleClick = jest.fn()
    render(<Button onClick={handleClick}>Click</Button>)
    await userEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('is disabled when disabled prop is true', () => {
    render(<Button disabled>Disabled</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('handles loading state', () => {
    render(<Button disabled isLoading>Loading</Button>)
    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true')
  })
})
```

### Test Type 2: Accessibility Tests (A11y)
Tests keyboard navigation, ARIA attributes, and screen reader support.

**Note:** A11y tests are included in the main test file (e.g., `button.test.tsx`) under a dedicated `ComponentName - Accessibility` describe block, rather than separate `.a11y.test.tsx` files. This keeps related tests together and simplifies maintenance.

**Location:** `packages/reactui/__tests__/components/ui/dialog.test.tsx` (Accessibility section)

```typescript
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Dialog, DialogTrigger, DialogContent, DialogTitle } from '@c4/reactui'

describe('Dialog Accessibility', () => {
  it('opens with keyboard (Enter/Space)', async () => {
    const user = userEvent.setup()
    render(
      <Dialog>
        <DialogTrigger>Open</DialogTrigger>
        <DialogContent>
          <DialogTitle>Test Dialog</DialogTitle>
        </DialogContent>
      </Dialog>
    )

    const trigger = screen.getByRole('button')
    trigger.focus()
    await user.keyboard('{Enter}')

    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeInTheDocument()
    })
  })

  it('closes on Escape key', async () => {
    const user = userEvent.setup()
    render(
      <Dialog open>
        <DialogContent>Content</DialogContent>
      </Dialog>
    )

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('has proper ARIA labels', () => {
    render(
      <Dialog open>
        <DialogContent>
          <DialogTitle>Dialog Title</DialogTitle>
        </DialogContent>
      </Dialog>
    )

    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAttribute('aria-labelledby')
  })

  it('traps focus within dialog', async () => {
    render(
      <Dialog open>
        <DialogContent>
          <button>Button 1</button>
          <button>Button 2</button>
        </DialogContent>
      </Dialog>
    )

    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveFocus()
  })
})
```

### Test Type 3: Integration Tests
Tests component interactions and workflows.

**File:** `packages/reactui/__tests__/components/integration/form-submission.integration.test.tsx`

```typescript
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useForm } from 'react-hook-form'
import { Form, FormField, FormItem, FormLabel, FormControl } from '@c4/reactui'
import { Input } from '@c4/reactui'
import { Button } from '@c4/reactui'

describe('Form Submission Integration', () => {
  const TestForm = ({ onSubmit }: { onSubmit: jest.Mock }) => {
    const form = useForm({
      defaultValues: { email: '', password: '' }
    })

    return (
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input {...field} type="email" />
              </FormControl>
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    )
  }

  it('submits form with valid data', async () => {
    const user = userEvent.setup()
    const handleSubmit = jest.fn()
    render(<TestForm onSubmit={handleSubmit} />)

    const emailInput = screen.getByRole('textbox')
    await user.type(emailInput, 'test@example.com')
    await user.click(screen.getByRole('button', { name: /submit/i }))

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith(
        expect.objectContaining({ email: 'test@example.com' })
      )
    })
  })

  it('validates email format', async () => {
    const user = userEvent.setup()
    const handleSubmit = jest.fn()
    render(<TestForm onSubmit={handleSubmit} />)

    const emailInput = screen.getByRole('textbox')
    await user.type(emailInput, 'invalid-email')
    await user.click(screen.getByRole('button', { name: /submit/i }))

    await waitFor(() => {
      expect(handleSubmit).not.toHaveBeenCalled()
    })
  })
})
```

### Test Type 4: Visual Regression Tests (Storybook)
Tests component styling and visual consistency using **pixel-by-pixel screenshot comparison** in Storybook.

**Location:** Visual tests run against Storybook stories via `@storybook/test-runner`

**How it works:**
1. Each component story in Storybook serves as a visual test case
2. Storybook Test Runner captures screenshots of each story
3. Screenshots are compared against baseline images
4. Any pixel differences are flagged as failures

**Configuration:** `apps/storybook/.storybook/test-runner.ts`

```typescript
// Visual test configuration in Storybook
const config: TestRunnerConfig = {
  async postVisit(page, context) {
    // Take screenshot for visual regression
    const screenshot = await page.screenshot({
      fullPage: false,
      animations: 'disabled', // Disable CSS animations for consistency
    });
    
    // Compare with baseline snapshot
    expect(screenshot).toMatchImageSnapshot({
      customSnapshotsDir: `${process.cwd()}/__snapshots__`,
      customSnapshotIdentifier: context.id,
      failureThreshold: 0.01, // 1% pixel difference allowed
      failureThresholdType: 'percent',
    });
  },
};
```

**Running Visual Tests:**
```bash
# Run visual tests locally
pnpm --filter @c4/storybook test:visual

# Update baseline snapshots
pnpm --filter @c4/storybook test:visual:update

# Run in CI mode (starts Storybook + runs tests)
pnpm --filter @c4/storybook test:visual:ci

# Run Chromatic (cloud-based visual testing)
pnpm --filter @c4/storybook chromatic
```

**Story Parameters for Visual Tests:**
```typescript
// In component.stories.tsx
export const Default: Story = {
  parameters: {
    visualTest: {
      disable: false,        // Enable/disable visual test
      threshold: 0.01,       // Custom threshold (default 1%)
      fullPage: false,       // Capture full page vs component
      viewport: { width: 1280, height: 720 }, // Custom viewport
    },
  },
};
```

**Benefits of Storybook Visual Testing:**
- ✅ True pixel-by-pixel comparison (not just HTML structure)
- ✅ Tests actual rendered appearance (colors, fonts, spacing)
- ✅ Stories already exist = no duplicate test files
- ✅ Cloud option with Chromatic for PR reviews
- ✅ Visual diff viewer shows exact changes

---

## PART 4: WHO WRITES TESTS & HOW (Developer Workflow)

### Developer Test Writing Process

#### Step 1: Select Component
```bash
# Pick a component from the tier list
# Example: Button (Tier 1 - Simple)
```

#### Step 2: Create Test File
```bash
packages/reactui/__tests__/components/ui/button.test.tsx
```

#### Step 3: Use AI to Generate Tests
1. Go to `docs/TESTING_PROMPTS.md`
2. Find: "Shadcn Wrapper Test Prompts → Button"
3. Copy prompt:

```
"Generate comprehensive unit tests for Button component in React Testing Library.

Coverage areas:
1. Basic rendering with different texts
2. All variant props: primary, secondary, destructive, outline, ghost
3. All size props: sm, md, lg
4. Disabled state
5. Loading state with isLoading prop
6. onClick handler verification
7. Custom className handling
8. A11y: proper button role, aria attributes
9. Keyboard interactions (Space/Enter)

Use:
- @testing-library/react for rendering
- jest.fn() for mocks
- Fixtures from @c4/reactui/__fixtures__
- Test file location: packages/reactui/__tests__/components/ui/button.test.tsx

Include at least 15 test cases."
```

4. Paste into ChatGPT/Claude/Copilot
5. AI generates ~70% of code

#### Step 4: Review & Enhance
- Review generated code (15-30 min)
- Add 2-3 custom edge cases (developer work)
- Verify accessibility tests included

#### Step 5: Run Tests
```bash
npm test -- button.test.tsx
# Expected output: ✅ 15 tests passed, 89% coverage
```

#### Step 6: Commit & Push
```bash
git add packages/reactui/__tests__/components/ui/button.test.tsx
git commit -m "test: add Button component tests (89% coverage)"
git push origin feature/button-tests
```

#### Step 7: Create PR
- PR shows: ✅ All checks passed
- Coverage delta: Button 0% → 89%
- Ready for merge!

**Total Time Per Component:** 1 hour (vs. 4 hours without AI)

### Code Review Checklist
- [ ] Test file created: `__tests__/components/.../component.test.tsx`
- [ ] All tests pass: `npm test`
- [ ] Coverage ≥ 80%: `npm test -- --coverage`
- [ ] A11y tests included (keyboard, ARIA)
- [ ] Edge cases covered
- [ ] No console errors/warnings
- [ ] File naming follows convention
- [ ] Imports correctly resolved
- [ ] Comments on complex logic
- [ ] Ready for merge!

---

## PART 5: WHEN TESTS RUN (CI/CD Automation)

### Local Development Commands
```bash
# Watch mode (during development)
npm test -- --watch

# Single run (pre-commit)
npm test

# With coverage
npm test -- --coverage

# Specific test file
npm test -- button.test.tsx

# Debug mode
npm test -- --debug

# CI mode (no watch)
npm test -- --ci --coverage
```

### GitHub Actions Workflow

**File:** `.github/workflows/test.yml`

```yaml
name: Test Suite

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: 20.x
          
      - name: Install pnpm
        uses: pnpm/action-setup@v2
        
      - name: Install dependencies
        run: pnpm install
        
      - name: Run Jest Tests - ReactUI
        run: pnpm --filter @c4/reactui test -- --coverage --ci
        
      - name: Run Jest Tests - Variants
        run: pnpm --filter @c4/component-variants test -- --coverage --ci
        
      - name: Run E2E Tests
        run: pnpm --filter @c4/reactui run test:e2e
        
      - name: Upload coverage
        uses: codecov/codecov-action@v3
        
      - name: Comment PR
        if: github.event_name == 'pull_request'
        uses: romeovs/lcov-reporter-action@v0.3.1
```

### Automated Test Execution Flow

```
Developer pushes code
        ↓
GitHub Actions triggered
        ↓
┌────────────────────────────────────┐
│ 1. Jest Unit Tests (2 min)         │
│    - 850+ tests run in parallel    │
│    - Output: ✅ 850 passed         │
│    - Coverage: 89%                 │
└────────────────────────────────────┘
        ↓
┌────────────────────────────────────┐
│ 2. Storybook Visual Tests (3 min)  │
│    - 81+ stories checked           │
│    - Pixel-perfect diffs compared  │
│    - Output: ✅ All baselines ok   │
└────────────────────────────────────┘
        ↓
┌────────────────────────────────────┐
│ 3. Accessibility Tests (1 min)     │
│    - axe-core violations scanned   │
│    - WCAG 2.1 AA checked           │
│    - Output: ✅ 0 violations       │
└────────────────────────────────────┘
        ↓
┌────────────────────────────────────┐
│ 4. E2E Tests (2 min, parallel)     │
│    - Keyboard navigation tested    │
│    - Theme persistence verified    │
│    - Output: ✅ 12 tests passed    │
└────────────────────────────────────┘
        ↓
TOTAL TIME: ~8 minutes (all parallel)
        ↓
┌─ SUCCESS ─────────────────────────┐
│ ✅ 850 unit tests passed          │
│ ✅ 81 visual checks ok            │
│ ✅ 0 a11y violations              │
│ ✅ 12 E2E workflows passed        │
│ ✅ PR can be merged!              │
└───────────────────────────────────┘
```

---

## PART 6: 10-WEEK TIMELINE WITH CLEAR DELIVERABLES

### Week 1: Foundation & Setup
**Deliverable:** Test infrastructure ready, first component tested

**Tasks:**
- Configure Jest, Babel, testing-library
- Create `__tests__` directories
- Set up shared test utilities
- Configure TypeScript for tests
- Create test template/boilerplate
- Document testing guidelines

**Testing Focus:**
- Button.tsx (primary)
- Input.tsx (form)
- Badge.tsx (simple)

**Metrics:**
- Tests Written: 20
- Coverage: 45%
- ✅ Foundation complete

---

### Week 2: Form Components
**Deliverable:** All form components tested (14 components)

**Components:**
- Input, Textarea, Input-Group
- Select, Checkbox, Radio-Group, Switch, Toggle, Toggle-Group, Native-Select
- Form, Field, Input-OTP, Calendar

**Metrics:**
- Tests Written: 50-60
- Coverage: 62%
- ✅ Form testing complete

---

### Week 3: Layout & Container Components
**Deliverable:** All layout components tested (12 components)

**Components:**
- Card, Sheet, Drawer, Dialog, Popover, Hover-Card
- Breadcrumb, Pagination, Navigation-Menu, Menubar
- Separator, Resizable

**Metrics:**
- Tests Written: 48-60
- Coverage: 74%
- ✅ Layout testing complete

---

### Week 4: Data Display & Tables
**Deliverable:** Data display components tested (10 components)

**Components:**
- Table, Sortable, Carousel
- Badge, Alert, Alert-Dialog, Progress, Slider
- Tooltip, KBD

**Metrics:**
- Tests Written: 45-55
- Coverage: 81%
- ✅ Data display testing complete

---

### Week 5: Visual Components & Buttons
**Deliverable:** All visual components tested (10 components)

**Components:**
- Button, Button-Group, Avatar, Skeleton, Spinner
- Dropdown-Menu, Context-Menu, Command, Tabs
- Accordion, Collapsible, Aspect-Ratio, Empty

**Metrics:**
- Tests Written: 55-65
- Coverage: 86%
- ✅ Visual testing complete

---

### Week 6: Custom Components - Part 1
**Deliverable:** Complex custom components tested (FAB, File-Tree)

**Components:**
- FAB system (Root, Trigger, Menu, Item, Label, Badge)
- File-Tree

**Metrics:**
- Tests Written: 30-40
- Coverage: 88%
- ✅ Custom components Part 1 complete

---

### Week 7: Custom Components - Part 2
**Deliverable:** Remaining custom components tested

**Components:**
- Inline-Edit
- Multi-Step
- Phone-Input
- ThemeSwitcher

**Metrics:**
- Tests Written: 25-35
- Coverage: 89%
- ✅ Custom components Part 2 complete

---

### Week 8: Component-Variants
**Deliverable:** All 20 variant components tested

**Components:**
- Avatar, Badge, Calendar, Color-Picker, Combobox
- Confetti, Copy-Button, Input, Label, Pagination
- Payment-Card, Sidebar, Signature-Pro, Tour
- Extended variants (6)

**Metrics:**
- Tests Written: 80-100
- Coverage: 91%
- ✅ Variants testing complete

---

### Week 9: Integration & E2E Testing
**Deliverable:** Complete integration test suite

**Focus:**
- Multi-component workflows
- Theme persistence
- Form submission with validation
- Keyboard navigation a11y
- Responsive layout behavior

**Metrics:**
- E2E Tests: 15-20
- Coverage: 92%
- ✅ Integration testing complete

---

### Week 10: Documentation & Finalization
**Deliverable:** Testing framework complete and documented

**Tasks:**
- Complete all documentation
- Performance optimization
- Coverage finalization report
- Team training materials
- Launch to team

**Final Metrics:**
- Total Tests: 380-480
- Coverage: 92%+
- ✅ Framework ready for production

---

## PART 7: Quick Reference

### Test File Naming Convention
```
✅ Correct:
- button.test.tsx              # Unit tests + A11y tests (combined)
- button.integration.test.tsx  # Integration tests (if needed)
- Button.stories.tsx           # Visual tests (via Storybook)

❌ Incorrect:
- button_test.tsx
- test_button.tsx
- buttonTest.tsx
- button.visual.test.tsx       # No longer used - use Storybook instead
```

**Notes:**
- A11y tests are included within the main `.test.tsx` file under a dedicated describe block (e.g., `Button - Accessibility`)
- Visual regression tests are handled by Storybook Test Runner, not Jest snapshots

### Required Coverage by Component Type

| Component Type | Unit | Integration | A11y | Visual (Storybook) | Min Coverage |
|---|---|---|---|---|---|
| Form Input | ✅ | ✅ | ✅ | ✅ | 85% |
| Container/Modal | ✅ | ✅ | ✅ | ✅ | 85% |
| Data Display | ✅ | ✅ | ⚠️ | ✅ | 80% |
| Visual/Button | ✅ | ⚠️ | ✅ | ✅ | 80% |
| Utility | ✅ | ⚠️ | ❌ | ❌ | 75% |

### NPM Scripts for Testing

**Monorepo Root (Automation Commands):**
```bash
# Unit Tests
pnpm test                  # Run all unit tests
pnpm test:watch            # Watch mode for development
pnpm test:coverage         # Generate coverage report

# Visual Tests (Storybook)
pnpm test:visual           # Run visual tests (requires Storybook running)
pnpm test:visual:update    # Update baseline screenshots
pnpm test:visual:ci        # Auto-start Storybook + run tests

# Combined
pnpm test:all              # Run unit + visual tests
pnpm test:dev              # Watch mode + Storybook (development)
```

**ReactUI Package:**
```json
{
  "test": "jest",
  "test:watch": "jest --watch",
  "test:coverage": "jest --coverage",
  "test:ci": "jest --ci --coverage --reporters=default --reporters=jest-junit"
}
```

**Storybook Package:**
```json
{
  "test:visual": "test-storybook",
  "test:visual:update": "test-storybook --updateSnapshot",
  "test:visual:ci": "concurrently ... \"pnpm test:visual\"",
  "chromatic": "chromatic --exit-zero-on-changes"
}
```

### VS Code Tasks

Access via `Ctrl+Shift+P` → "Tasks: Run Task":

| Task | Command |
|------|---------|
| 🧪 Run Unit Tests | `pnpm test` |
| 🧪 Unit Tests (Watch) | `pnpm test:watch` |
| 🧪 Unit Tests (Coverage) | `pnpm test:coverage` |
| 🎨 Visual Tests (Storybook) | `pnpm test:visual:ci` |
| 🎨 Visual Tests (Update Baselines) | Update snapshots |
| 🧪🎨 Run All Tests | `pnpm test:all` |
| 🔄 Test Dev Mode | Watch + Storybook |

### Common Testing Patterns

#### Testing Props
```typescript
describe('Component Props', () => {
  test('accepts and applies custom className', () => {
    const { container } = render(<Component className="custom" />)
    expect(container.firstChild).toHaveClass('custom')
  })

  test('accepts all variants', () => {
    (['primary', 'secondary', 'outline'] as const).forEach(variant => {
      const { container } = render(<Component variant={variant} />)
      expect(container).toMatchSnapshot()
    })
  })
})
```

#### Testing Events
```typescript
describe('Component Events', () => {
  test('calls onChange when value changes', async () => {
    const handleChange = jest.fn()
    render(<Component onChange={handleChange} />)
    
    await userEvent.type(screen.getByRole('textbox'), 'test')
    expect(handleChange).toHaveBeenCalled()
  })
})
```

#### Testing A11y
```typescript
describe('Accessibility', () => {
  test('has proper ARIA labels', () => {
    render(<Component />)
    expect(screen.getByRole('button', { name: /label/i })).toBeInTheDocument()
  })

  test('keyboard navigation works', async () => {
    const user = userEvent.setup()
    render(<Component />)
    
    await user.keyboard('{Tab}')
    expect(screen.getByRole('button')).toHaveFocus()
  })
})
```

### Troubleshooting Guide

| Issue | Solution |
|---|---|
| "act" warnings | Wrap async in `waitFor()` or use `userEvent` |
| Portal not found | Use `screen.getByRole()` instead of `container.querySelector()` |
| Focus issues | Use `userEvent` instead of `fireEvent` |
| Snapshot fails | Review carefully, use `-u` to update |
| Coverage gaps | Run `npm test -- --coverage` to identify |
| Flaky tests | Use `waitFor()` for async, avoid fixed timeouts |

---

## SUCCESS METRICS & VALIDATION

### Weekly Validation Checkpoints
- [ ] All scheduled components have passing tests
- [ ] Coverage metrics meet weekly targets
- [ ] Zero test-related PR blocks
- [ ] Team feedback collected
- [ ] Documentation updated

### Final Success Criteria (Week 10)
- ✅ 77/77 components tested (100%)
- ✅ 380+ tests in test suite
- ✅ 92%+ code coverage across packages
- ✅ All tests passing in CI/CD
- ✅ A11y tests for interactive components
- ✅ Integration tests for workflows
- ✅ Performance baselines established
- ✅ Team trained on testing
- ✅ Documentation complete
- ✅ Zero critical coverage gaps

---

## DECISION POINTS & TRADEOFFS

### Decision 1: Testing Library vs Enzyme
**Decision:** React Testing Library
**Rationale:** 
- Tests user behavior, not implementation
- Better a11y focus
- Smaller bundle
- Wider adoption

### Decision 2: Snapshot Scope
**Decision:** Limited snapshots (visual only)
**Rationale:**
- Snapshots break easily on refactoring
- Use for visual regression only
- Behavior tested via assertions
- Easier PR reviews

### Decision 3: Test Organization
**Decision:** Colocate in `__tests__` folders
**Rationale:**
- Easy to find related tests
- Clearer organization
- Reduced import confusion
- Scales well

### Decision 4: Mocking Strategy
**Decision:** Mock external dependencies, not React components
**Rationale:**
- Tests focus on integration
- Less brittle
- More realistic scenarios
- Easier maintenance

---

## RISK MITIGATION

### Risk: Timeline Slippage
**Mitigation:**
- Weekly progress reviews
- Buffer week (week 10)
- Parallel testing by devs
- Clear prioritization

### Risk: Test Brittleness
**Mitigation:**
- User-centric testing
- Regular snapshot review
- Integration tests
- Code review process

### Risk: Coverage Gaps
**Mitigation:**
- Automated gates in CI/CD
- Weekly coverage reviews
- Gap analysis in week 9
- Clear requirements

### Risk: Team Knowledge
**Mitigation:**
- Week 1 workshop
- Documentation with examples
- Code review feedback
- Pair programming

---

## APPENDIX: Testing Library Reference

### Common Queries (Priority Order)

```typescript
// Most specific
screen.getByRole('button', { name: /text/i })
screen.getByLabelText(/label/i)
screen.getByPlaceholderText(/placeholder/i)

// Less specific
screen.getByText(/text/i)
screen.getByTestId('test-id')

// Query variants
screen.queryByRole()  // returns null if not found
screen.findByRole()   // async, waits for element
```

### Async Patterns

```typescript
// Wait for element to appear
await waitFor(() => {
  expect(screen.getByText('Loaded')).toBeInTheDocument()
})

// Wait for element to disappear
await waitFor(() => {
  expect(screen.queryByText('Loading')).not.toBeInTheDocument()
})

// Find element (async)
const element = await screen.findByText('Async Content')
```

### User Events

```typescript
const user = userEvent.setup()

await user.type(element, 'text')
await user.click(element)
await user.keyboard('{Enter}')
await user.keyboard('{Tab}')
await user.keyboard('{Escape}')
await user.selectOptions(select, ['option1', 'option2'])
```

### Jest Configuration Template

```javascript
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/src'],
  testMatch: ['**/__tests__/**/*.test.ts?(x)'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy'
  },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/index.ts'
  ],
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 80,
      lines: 80,
      statements: 80
    },
    './src/components/': {
      branches: 80,
      functions: 85,
      lines: 85,
      statements: 85
    }
  }
}
```

---

## CONCLUSION

This 10-week testing implementation plan provides a structured, achievable roadmap for achieving comprehensive test coverage across 77 components in the ReactUI and Component-Variants packages. By following this phased approach with clear deliverables, success metrics, and team responsibilities, the development team can establish a robust testing culture while maintaining development velocity.

With automation as the primary focus (89% average) and AI-assisted code generation (50-70% on unit tests), developers can write tests 75% faster while maintaining quality standards. The CI/CD integration ensures every change is validated automatically, and the comprehensive documentation enables team adoption at scale.

---

**Document Version:** 1.0  
**Last Updated:** January 2026  
**Status:** Ready for Implementation  
**Next Step:** Schedule Week 1 kickoff meeting
