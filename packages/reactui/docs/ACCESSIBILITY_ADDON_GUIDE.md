# Storybook Accessibility Addon Configuration Guide

## Overview

The `@storybook/addon-a11y` provides automated accessibility testing powered by **axe-core**, helping you catch and fix accessibility issues during development.

## Current Configuration

Located in `.storybook/preview.ts`

### Basic Structure

```typescript
a11y: {
  element: '#storybook-root',  // Element to test
  config: {},                  // Axe-core rule configuration
  options: {},                 // Axe-core run options
  manual: false,               // Auto-run tests
}
```

---

## Configuration Options

### 1. **element** (string)
The CSS selector for the element to run accessibility checks on.

**Default:** `'#storybook-root'`

```typescript
a11y: {
  element: '#storybook-root', // Test the entire story
  // OR
  element: '#my-component',   // Test specific component
}
```

---

### 2. **config** (object)
Configures axe-core rules and WCAG compliance levels.

#### WCAG Standards

```typescript
config: {
  // Check against specific WCAG standards
  rules: [
    { id: 'color-contrast', enabled: true },      // WCAG 2.1 AA contrast
    { id: 'label', enabled: true },               // Form labels
    { id: 'button-name', enabled: true },         // Button text
    { id: 'link-name', enabled: true },           // Link text
    { id: 'aria-required-attr', enabled: true },  // ARIA attributes
    { id: 'aria-valid-attr-value', enabled: true },
    { id: 'duplicate-id', enabled: true },        // Unique IDs
    { id: 'heading-order', enabled: true },       // H1, H2, H3 order
    
    // Disable page-level rules for components
    { id: 'html-has-lang', enabled: false },
    { id: 'landmark-one-main', enabled: false },
    { id: 'page-has-heading-one', enabled: false },
    { id: 'region', enabled: false },
  ],
}
```

#### Common Axe Rules

| Rule ID | Description | WCAG Level |
|---------|-------------|------------|
| `color-contrast` | Text contrast ratio (4.5:1 normal, 3:1 large) | AA |
| `color-contrast-enhanced` | Enhanced contrast (7:1 normal, 4.5:1 large) | AAA |
| `label` | Form elements must have labels | A |
| `button-name` | Buttons must have accessible names | A |
| `link-name` | Links must have accessible names | A |
| `image-alt` | Images must have alt text | A |
| `aria-required-attr` | ARIA attributes must be present | A |
| `aria-valid-attr-value` | ARIA attributes must have valid values | A |
| `duplicate-id` | IDs must be unique | A |
| `heading-order` | Headings must be in logical order | Best Practice |
| `html-has-lang` | HTML element must have lang attribute | A |
| `landmark-one-main` | Document must have one main landmark | Best Practice |

#### Custom Rule Configuration

```typescript
config: {
  rules: [
    // Disable a specific rule
    { id: 'color-contrast', enabled: false },
    
    // Configure rule with custom options
    {
      id: 'color-contrast',
      enabled: true,
      options: {
        noScroll: true, // Don't scroll to element
      },
    },
    
    // Set rule to different severity
    {
      id: 'link-name',
      enabled: true,
      impact: 'critical', // 'minor', 'moderate', 'serious', 'critical'
    },
  ],
}
```

---

### 3. **options** (object)
Additional axe-core runtime options.

#### Run Specific Tag Sets

```typescript
options: {
  runOnly: {
    type: 'tag',
    values: [
      'wcag2a',        // WCAG 2.0 Level A
      'wcag2aa',       // WCAG 2.0 Level AA (default)
      'wcag21a',       // WCAG 2.1 Level A
      'wcag21aa',      // WCAG 2.1 Level AA
      'wcag22aa',      // WCAG 2.2 Level AA
      'best-practice', // Best practices
      'section508',    // Section 508
      'experimental',  // Experimental rules
    ],
  },
}
```

#### Run Specific Rules

```typescript
options: {
  runOnly: {
    type: 'rule',
    values: [
      'color-contrast',
      'button-name',
      'link-name',
    ],
  },
}
```

#### Include/Exclude Elements

```typescript
options: {
  // Include specific elements
  include: [['#component']],
  
  // Exclude specific elements
  exclude: [['.excluded-class'], ['#excluded-id']],
  
  // Check iframes
  iframes: true,
  
  // Restore scroll position after test
  restoreScroll: false,
}
```

#### Result Options

```typescript
options: {
  // Return which elements passed
  resultTypes: ['violations', 'incomplete', 'passes'],
  
  // Include XPath selectors in results
  xpath: true,
  
  // Include absolute positioning
  absolutePaths: true,
}
```

---

### 4. **manual** (boolean)
Control when accessibility tests run.

**Default:** `false` (auto-run on story change)

```typescript
a11y: {
  manual: false, // Run automatically (recommended)
  // OR
  manual: true,  // Only run when manually triggered
}
```

**When to use `manual: true`:**
- Large components with performance issues
- During initial development
- When running custom test schedules

---

## Story-Level Configuration

Override global settings for specific stories:

```typescript
// Button.stories.tsx
export const Primary: Story = {
  args: {
    children: 'Primary Button',
  },
  parameters: {
    a11y: {
      // Disable a11y for this story
      disable: true,
      
      // OR override config
      config: {
        rules: [
          // Allow contrast issues for this story only
          { id: 'color-contrast', enabled: false },
        ],
      },
      
      // OR change element to test
      element: '#specific-button',
    },
  },
};
```

---

## Usage Examples

### Example 1: Strict WCAG 2.1 AA Compliance

```typescript
a11y: {
  element: '#storybook-root',
  config: {
    rules: [
      // Enable all WCAG 2.1 AA rules
      { id: 'color-contrast', enabled: true },
      { id: 'label', enabled: true },
      { id: 'button-name', enabled: true },
      { id: 'link-name', enabled: true },
      { id: 'image-alt', enabled: true },
      { id: 'aria-required-attr', enabled: true },
      { id: 'aria-valid-attr-value', enabled: true },
      { id: 'duplicate-id', enabled: true },
      { id: 'heading-order', enabled: true },
    ],
  },
  options: {
    runOnly: {
      type: 'tag',
      values: ['wcag2a', 'wcag21aa'],
    },
  },
  manual: false,
}
```

### Example 2: Component Library (Relaxed)

```typescript
a11y: {
  element: '#storybook-root',
  config: {
    rules: [
      // Focus on component-level issues
      { id: 'color-contrast', enabled: true },
      { id: 'button-name', enabled: true },
      { id: 'label', enabled: true },
      
      // Disable page-level rules
      { id: 'html-has-lang', enabled: false },
      { id: 'landmark-one-main', enabled: false },
      { id: 'page-has-heading-one', enabled: false },
      { id: 'region', enabled: false },
    ],
  },
  manual: false,
}
```

### Example 3: Enhanced Contrast (WCAG AAA)

```typescript
a11y: {
  element: '#storybook-root',
  config: {
    rules: [
      // Use enhanced contrast ratios (7:1)
      { id: 'color-contrast-enhanced', enabled: true },
      { id: 'color-contrast', enabled: false }, // Disable standard
    ],
  },
  options: {
    runOnly: {
      type: 'tag',
      values: ['wcag2aaa'], // AAA level
    },
  },
  manual: false,
}
```

### Example 4: Performance Mode

```typescript
a11y: {
  element: '#storybook-root',
  config: {
    rules: [
      // Only check critical issues
      { id: 'button-name', enabled: true },
      { id: 'link-name', enabled: true },
      { id: 'image-alt', enabled: true },
    ],
  },
  options: {
    runOnly: {
      type: 'rule',
      values: ['button-name', 'link-name', 'image-alt'],
    },
  },
  manual: true, // Only run when needed
}
```

---

## Reading Results

The a11y panel shows three tabs:

### 1. **Violations** (Red)
Issues that violate accessibility standards.

**Example:**
```
Button name (button-name) - Critical
→ Buttons must have discernible text
→ Element: <button></button>
→ Fix: Add text content or aria-label
```

### 2. **Passes** (Green)
Checks that passed successfully.

**Example:**
```
Color contrast (color-contrast) - Passed
→ Elements must have sufficient color contrast
→ 4.52:1 ratio (WCAG AA requires 4.5:1)
```

### 3. **Incomplete** (Yellow)
Checks that need manual verification.

**Example:**
```
Image alt (image-alt) - Needs Review
→ Images must have alt text
→ Alt text present but may need improvement
→ Manual review required
```

---

## Best Practices

### 1. **Component Libraries**
- Disable page-level rules (`html-has-lang`, `landmark-one-main`)
- Focus on component-specific issues
- Enable `manual: false` for automatic testing

### 2. **Applications**
- Enable all relevant WCAG rules
- Include page-level checks
- Target specific WCAG level (AA or AAA)

### 3. **Performance**
- Use `manual: true` for complex components
- Run only specific rules with `runOnly`
- Exclude decorative elements

### 4. **Testing Strategy**
- Start with critical issues (button-name, link-name)
- Gradually enable more rules
- Use story-level overrides for edge cases
- Document intentional violations

---

## Automated Testing

Integrate a11y checks into CI/CD:

```typescript
// Button.stories.test.tsx
import { composeStories } from '@storybook/react';
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import * as stories from './Button.stories';

expect.extend(toHaveNoViolations);

const { Primary } = composeStories(stories);

test('Primary button has no a11y violations', async () => {
  const { container } = render(<Primary />);
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});
```

---

## Resources

- [Axe-core Rules Documentation](https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Storybook a11y Addon Docs](https://storybook.js.org/addons/@storybook/addon-a11y)
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)

---

## Quick Reference

```typescript
// .storybook/preview.ts
a11y: {
  element: '#storybook-root',           // What to test
  config: { rules: [...] },             // Which rules
  options: { runOnly: {...} },          // How to run
  manual: false,                        // When to run
}

// Story-level override
parameters: {
  a11y: {
    disable: true,                      // Disable for story
    config: { rules: [...] },           // Override rules
    element: '#specific-element',       // Override element
  },
}
```
