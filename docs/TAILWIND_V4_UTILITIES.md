# Tailwind CSS v4 Auto-Generated Utilities

## Overview

Your design tokens now automatically generate Tailwind utility classes thanks to the CSS-first approach in Tailwind v4. This document explains how the system works and what utilities are available.

## How It Works

### 1. CSS Variables → Tailwind Utilities

Tailwind v4 scans your CSS for specific variable patterns and auto-generates utility classes:

```css
/* In tokens.theme.css */
:root {
  --font-size-h1: 36px;
  --radius-md: 8px;
  --shadow-xs: 0 1px 2px 0 oklch(...);
  --font-sans: Inter, ui-sans-serif, system-ui, sans-serif;
}
```

```jsx
// Auto-generated utilities you can use:
<h1 className="text-h1">Large Heading</h1>
<div className="rounded-md">Medium corners</div>
<div className="shadow-xs">Small shadow</div>
<p className="font-sans">Sans-serif text</p>
```

## Available Utility Classes

### Typography (`--font-size-*` → `text-*`)

| Variable | Utility Class | Generated CSS |
|----------|--------------|---------------|
| `--font-size-h1: 36px` | `text-h1` | `font-size: 36px` |
| `--font-size-h2: 30px` | `text-h2` | `font-size: 30px` |
| `--font-size-h3: 24px` | `text-h3` | `font-size: 24px` |
| `--font-size-h4: 20px` | `text-h4` | `font-size: 20px` |
| `--font-size-lead: 20px` | `text-lead` | `font-size: 20px` |
| `--font-size-large: 18px` | `text-large` | `font-size: 18px` |
| `--font-size-paragraph: 16px` | `text-paragraph` | `font-size: 16px` |
| `--font-size-small: 14px` | `text-small` | `font-size: 14px` |
| `--font-size-muted: 14px` | `text-muted` | `font-size: 14px` |
| `--font-size-inline-code: 14px` | `text-inline-code` | `font-size: 14px` |

**Example:**
```jsx
<h1 className="text-h1 font-bold">Main Heading</h1>
<p className="text-lead">Lead paragraph with larger text</p>
<small className="text-small text-muted-foreground">Helper text</small>
```

### Border Radius (`--radius-*` → `rounded-*`)

| Variable | Utility Class | Generated CSS |
|----------|--------------|---------------|
| `--radius-none: 0px` | `rounded-none` | `border-radius: 0px` |
| `--radius-xs: 2px` | `rounded-xs` | `border-radius: 2px` |
| `--radius-sm: 6px` | `rounded-sm` | `border-radius: 6px` |
| `--radius-md: 8px` | `rounded-md` | `border-radius: 8px` |
| `--radius-lg: 10px` | `rounded-lg` | `border-radius: 10px` |
| `--radius-xl: 14px` | `rounded-xl` | `border-radius: 14px` |
| `--radius-rounded: 9999px` | `rounded-rounded` | `border-radius: 9999px` |

**Example:**
```jsx
<Button className="rounded-md">Medium corners</Button>
<Card className="rounded-lg">Large corners</Card>
<Avatar className="rounded-rounded">Fully rounded</Avatar>
```

### Box Shadow (`--shadow-*` → `shadow-*`)

| Variable | Utility Class | Generated CSS |
|----------|--------------|---------------|
| `--shadow-2xs: 0 1px 0 0 oklch(...)` | `shadow-2xs` | Full box-shadow value |
| `--shadow-xs: 0 1px 2px 0 oklch(...)` | `shadow-xs` | Full box-shadow value |
| `--shadow-sm-1: 0 1px 3px 0 oklch(...)` | `shadow-sm-1` | Full box-shadow value |
| `--shadow-md-1: 0 4px 6px -1px oklch(...)` | `shadow-md-1` | Full box-shadow value |
| `--shadow-lg-1: 0 10px 15px -3px oklch(...)` | `shadow-lg-1` | Full box-shadow value |
| `--shadow-xl-1: 0 20px 25px -5px oklch(...)` | `shadow-xl-1` | Full box-shadow value |
| `--shadow-2xl: 0 25px 50px -12px oklch(...)` | `shadow-2xl` | Full box-shadow value |

**Example:**
```jsx
<Card className="shadow-md-1">Medium shadow</Card>
<Popover className="shadow-xl-1">Large shadow</Popover>
<Button className="hover:shadow-lg-1">Hover shadow</Button>
```

### Font Families (`--font-*` → `font-*`)

| Variable | Utility Class | Generated CSS |
|----------|--------------|---------------|
| `--font-sans: Inter, ...` | `font-sans` | Full font-family stack |
| `--font-serif: Inter, ...` | `font-serif` | Full font-family stack |
| `--font-mono: Inter, ...` | `font-mono` | Full font-family stack |

**Example:**
```jsx
<p className="font-sans">Body text in sans-serif</p>
<blockquote className="font-serif">Quoted text in serif</blockquote>
<code className="font-mono">Monospace code</code>
```

## Semantic Color Utilities

Colors follow the `--color-*` pattern (already mapped in `@theme inline`):

```jsx
<div className="bg-primary text-primary-foreground">Primary</div>
<div className="bg-secondary text-secondary-foreground">Secondary</div>
<div className="bg-destructive text-destructive-foreground">Error</div>
<div className="bg-success text-success-foreground">Success</div>
```

## Usage in Your Components

### Before (Hardcoded Tailwind values)
```jsx
<h1 className="text-4xl font-bold">Heading</h1>
<Card className="rounded-lg shadow-lg">Content</Card>
```

### After (Design token utilities)
```jsx
<h1 className="text-h1 font-bold">Heading</h1>
<Card className="rounded-lg shadow-lg-1">Content</Card>
```

## Benefits

1. **Design System Consistency**: All utilities reference your design tokens
2. **Theme-Aware**: Values change automatically with theme switching
3. **Type-Safe**: Variables are defined in CSS, caught at build time
4. **Maintainable**: Update tokens in one place, utilities update everywhere
5. **IntelliSense**: Editor autocomplete for all generated utilities

## Viewing the Demo

Visit `/themes` in your demo app and click the **"Design Tokens"** tab to see:
- Border radius previews with generated utilities
- Shadow examples with different elevations
- Typography samples using design token font sizes
- Font family demonstrations

## Generating New Utilities

To add new utilities:

1. Add variables to Figma tokens (💨 Tailwind collection)
2. Run token generation:
   ```bash
   cd packages/design-tokens
   node scripts/generate-tokens.js
   ```
3. Use the auto-generated utility classes in your components

## Technical Details

### Token Generation Pipeline

```
Figma Variables (variables.json)
    ↓
generate-tokens.js
    ↓
tokens.theme.css
    ↓
Tailwind v4 Parser
    ↓
Auto-Generated Utilities
```

### CSS Variable Naming Conventions

Tailwind v4 requires specific prefixes:
- `--font-size-*` → generates `text-*` utilities
- `--radius-*` → generates `rounded-*` utilities  
- `--shadow-*` → generates `shadow-*` utilities
- `--font-*` (not `--font-family-*`) → generates `font-*` utilities
- `--color-*` → generates color utilities

### @theme inline Block

The `@theme inline` block in `tokens.theme.css` maps your semantic tokens to Tailwind's expected format:

```css
@theme inline {
  --font-sans: var(--font-sans);
  --radius-md: var(--radius-md);
  --shadow-xs: var(--shadow-xs);
  /* ... all design tokens ... */
}
```

This ensures Tailwind can find and generate utilities from your custom tokens.

## Troubleshooting

**Q: My utilities aren't working**
- Check that CSS variables have correct units (`px`, `rem`, etc.)
- Verify the prefix matches Tailwind's conventions
- Ensure `@import "tailwindcss"` is at the top of `tokens.theme.css`

**Q: How do I see all available utilities?**
- Visit `/themes` → "Design Tokens" tab
- Inspect `tokens.theme.css` for variable definitions
- Check your editor's IntelliSense for `text-*`, `rounded-*`, etc.

**Q: Can I mix design token utilities with standard Tailwind?**
- Yes! `text-h1 text-center font-bold` combines both

## Resources

- [Tailwind CSS v4 Documentation](https://tailwindcss.com/docs)
- Design Tokens Package: `packages/design-tokens/`
- Demo Examples: `apps/demo/app/themes/page.tsx`
