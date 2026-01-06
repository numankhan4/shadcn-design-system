# AI-Assisted Testing Prompts

This document contains optimized prompts for generating test cases using AI coding assistants (GitHub Copilot, Claude, ChatGPT, etc.).

---

## Table of Contents

1. [How to Use These Prompts](#how-to-use-these-prompts)
2. [Component Test Generation](#component-test-generation)
3. [Test Category Prompts](#test-category-prompts)
4. [Accessibility Test Prompts](#accessibility-test-prompts)
5. [Integration Test Prompts](#integration-test-prompts)
6. [Edge Case Prompts](#edge-case-prompts)
7. [Fixture Generation Prompts](#fixture-generation-prompts)

---

## How to Use These Prompts

### Best Practices

1. **Provide Context**: Always share relevant file contents
2. **Be Specific**: Include component name, category, and scope
3. **Iterate**: Start with basic tests, then add complexity
4. **Review**: Always review and adjust generated tests

### Prompt Structure

```
[CONTEXT]
- Component file content
- Existing tests (if any)
- Related fixtures

[REQUEST]
- Specific testing requirement
- Coverage expectations

[CONSTRAINTS]
- Testing patterns to follow
- Fixtures to use
```

---

## Component Test Generation

### 🎯 Full Component Test Generation

```
Generate comprehensive unit tests for the following React component:

**Component**: {ComponentName}
**Location**: packages/reactui/src/components/{category}/{ComponentName}.tsx
**Type**: {shadcn | custom | variant}

**Component Code**:
```tsx
{paste component code here}
```

**Requirements**:
1. Use Jest + @testing-library/react
2. Import component from '../../src/components/{category}/{ComponentName}'
3. Import fixtures from '../../__fixtures__'
4. Follow this test structure:
   - Rendering tests
   - Variant/size tests (if applicable)
   - State tests (disabled, loading, error)
   - Interaction tests (click, keyboard)
   - Accessibility tests (role, ARIA, focus)
   - Snapshot tests for visual regression

**Testing Patterns**:
- Use `userEvent.setup()` for interactions
- Use `screen.getByRole()` over `getByTestId()`
- Use fixtures from __fixtures__/component-props-fixtures.ts
- Use state builders from __fixtures__/state-builders.ts

**Output Format**:
Complete test file with JSDoc documentation header.
```

---

### 🔄 Incremental Test Addition

```
Add tests for {specific feature} to the existing {ComponentName} test file.

**Current Tests**:
```tsx
{paste current test file}
```

**New Feature to Test**:
{Describe the feature, prop, or behavior}

**Requirements**:
- Add to existing describe blocks if appropriate
- Create new describe block if needed
- Follow existing patterns in the file
- Ensure no duplicate test cases
```

---

## Test Category Prompts

### 📦 Rendering Tests

```
Generate rendering tests for {ComponentName}:

**Component Props**:
- children: ReactNode
- className: string
- variant: {list variants}
- size: {list sizes}
- {other props}

**Tests Needed**:
1. Renders with default props
2. Renders children correctly
3. Applies custom className
4. Passes through HTML attributes
5. Renders with data-slot attribute

Use this fixture:
```tsx
import { {component}PropsFixtures } from '../../__fixtures__';
```
```

---

### 🎨 Variant Tests

```
Generate variant tests for {ComponentName} using it.each():

**Variants**: {list all variants}
**Sizes**: {list all sizes}

**Tests Needed**:
1. Each variant renders with correct data-variant attribute
2. Each variant applies correct CSS classes
3. Each size renders with correct data-size attribute
4. Each size applies correct dimension classes

**Pattern**:
```tsx
it.each(variants)('renders %s variant correctly', (variant) => {
  render(<{ComponentName} variant={variant}>Test</{ComponentName}>);
  expect(screen.getByRole('...')).toHaveAttribute('data-variant', variant);
});
```
```

---

### 🔘 State Tests

```
Generate state tests for {ComponentName}:

**States to Test**:
- disabled: boolean
- loading: boolean (optional)
- error: boolean (optional)

**Tests Needed**:
1. Disabled state: aria-disabled, visual indication, no interaction
2. Loading state: aria-busy, loading indicator, disabled interaction
3. Error state: aria-invalid, error styling

**Use State Builders**:
```tsx
import { createDisabledState, createLoadingState, createErrorState } from '../../__fixtures__';
```
```

---

### 👆 Interaction Tests

```
Generate interaction tests for {ComponentName}:

**Interactions**:
- onClick handler
- onFocus/onBlur handlers
- Keyboard events (Enter, Space, Escape)
- {other specific interactions}

**Pattern**:
```tsx
it('calls onClick when clicked', async () => {
  const user = userEvent.setup();
  const handleClick = jest.fn();
  
  render(<{ComponentName} onClick={handleClick}>Test</{ComponentName}>);
  await user.click(screen.getByRole('...'));
  
  expect(handleClick).toHaveBeenCalledTimes(1);
});
```

**Additional Tests**:
- Multiple rapid clicks
- Click while disabled
- Keyboard activation (Enter, Space)
```

---

## Accessibility Test Prompts

### ♿ Basic A11y Tests

```
Generate accessibility tests for {ComponentName}:

**ARIA Role**: {expected role}
**Required ARIA Attributes**: {list attributes}

**Tests Needed**:
1. Has correct ARIA role
2. Is keyboard accessible (focusable)
3. Has accessible name (text content or aria-label)
4. Supports aria-describedby
5. Has visible focus indicator
6. Excluded from tab order when disabled

**Use A11y Fixtures**:
```tsx
import { keyboardEvents, ariaRoles, ariaAttributes } from '../../__fixtures__/accessibility-fixtures';
```
```

---

### 🔒 Focus Management Tests

```
Generate focus management tests for {ComponentName}:

**Focus Behavior**:
- Initial focus: {where focus should go on open}
- Focus trap: {yes/no}
- Return focus: {where focus should return on close}

**Tests Needed**:
1. Focus moves to {element} when opened
2. Tab cycles within component (if focus trap)
3. Shift+Tab reverse cycles
4. Focus returns to trigger on close
5. Escape key closes and returns focus

**Pattern for Focus Trap**:
```tsx
it('traps focus within component', async () => {
  const user = userEvent.setup();
  render(<{ComponentName} open />);
  
  // Tab to last focusable
  // Tab again should go to first focusable
});
```
```

---

### 📢 Screen Reader Tests

```
Generate screen reader announcement tests for {ComponentName}:

**Announcements Needed**:
- State changes (open/closed, checked/unchecked)
- Error messages
- Loading states
- Dynamic content updates

**Live Regions**:
- aria-live: {polite | assertive}
- aria-atomic: {true | false}

**Tests Needed**:
1. Uses correct aria-live region
2. Announces state changes
3. Error messages are announced
4. Loading state announced
```

---

## Integration Test Prompts

### 🔗 Form Integration

```
Generate form integration tests for {ComponentName}:

**Component Role in Form**: {input | button | fieldset | etc.}

**Tests Needed**:
1. Works within a form element
2. Submits value correctly
3. Validates input
4. Shows validation errors
5. Clears on form reset

**Use Form Fixtures**:
```tsx
import { validFormValues, invalidFormValues, validationErrors } from '../../__fixtures__/form-fixtures';
```
```

---

### 🎨 Theme Integration

```
Generate theme integration tests for {ComponentName}:

**Theme Variables Used**:
- --primary
- --secondary
- {other CSS variables}

**Tests Needed**:
1. Renders correctly in light theme
2. Renders correctly in dark theme
3. Responds to theme changes
4. Uses correct CSS variables

**Use Theme Fixtures**:
```tsx
import { setupTheme, cleanupTheme, lightThemeVariables, darkThemeVariables } from '../../__fixtures__/theme-fixtures';
```
```

---

## Edge Case Prompts

### 🧪 Edge Case Generation

```
Generate edge case tests for {ComponentName}:

**Edge Cases to Test**:
1. Empty children
2. Very long text content
3. Special characters in content
4. Null/undefined props
5. Rapid state changes
6. Unmounting during async operations

**Pattern**:
```tsx
describe('{ComponentName} - Edge Cases', () => {
  it('handles empty children gracefully', () => {
    render(<{ComponentName}></{ComponentName}>);
    // Assert no errors
  });

  it('handles very long text content', () => {
    const longText = 'A'.repeat(1000);
    render(<{ComponentName}>{longText}</{ComponentName}>);
    // Assert truncation or overflow handling
  });
});
```
```

---

### 🔄 Async Edge Cases

```
Generate async edge case tests for {ComponentName}:

**Async Behaviors**:
- Loading data
- Debounced input
- Delayed state updates

**Tests Needed**:
1. Handles race conditions
2. Cancels pending operations on unmount
3. Shows loading state correctly
4. Handles errors during async operations

**Pattern**:
```tsx
it('handles component unmount during async operation', async () => {
  const { unmount } = render(<{ComponentName} />);
  
  // Trigger async operation
  // Unmount before completion
  unmount();
  
  // Assert no errors, no warnings
});
```
```

---

## Fixture Generation Prompts

### 📋 Props Fixture Generation

```
Generate a props fixture for {ComponentName}:

**Component Props**:
```tsx
{paste TypeScript interface/type}
```

**Required Fixture Structure**:
```tsx
export const {component}PropsFixtures = {
  // All valid variant values
  variants: [...],
  
  // All valid size values  
  sizes: [...],
  
  // Common state combinations
  states: {
    disabled: {...},
    loading: {...},
    error: {...}
  },
  
  // Generate all prop combinations for regression testing
  getAllCombinations: () => [...],
};
```
```

---

### 🏭 State Builder Generation

```
Generate state builder functions for {ComponentName}:

**States Needed**:
- {list component states}

**Output Format**:
```tsx
export const create{State}State = (overrides = {}) => ({
  // Default state props
  ...overrides,
});
```
```

---

## Quick Reference

### Common Imports

```tsx
// Testing libraries
import React from 'react';
import { render, screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

// Component
import { ComponentName } from '../../src/components/{category}/ComponentName';

// Fixtures
import {
  componentPropsFixtures,
  createDisabledState,
  createLoadingState,
  createErrorState,
  keyboardEvents,
  setupTheme,
  cleanupTheme,
} from '../../__fixtures__';
```

### Common Matchers

```tsx
// Presence
expect(element).toBeInTheDocument();
expect(element).toBeVisible();

// State
expect(element).toBeDisabled();
expect(element).toHaveFocus();
expect(element).toBeChecked();

// Attributes
expect(element).toHaveAttribute('aria-label', 'value');
expect(element).toHaveClass('class-name');
expect(element).toHaveStyle({ color: 'red' });

// Content
expect(element).toHaveTextContent('text');
expect(element).toHaveValue('value');
```

### Query Priority

1. `getByRole` - most accessible
2. `getByLabelText` - form inputs
3. `getByPlaceholderText` - when no label
4. `getByText` - text content
5. `getByDisplayValue` - current input value
6. `getByAltText` - images
7. `getByTestId` - last resort

---

*These prompts are optimized for generating consistent, comprehensive tests that follow our testing patterns.*
