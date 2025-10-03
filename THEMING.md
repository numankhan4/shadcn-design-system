# Component4 Design System - Theming Documentation

## Overview

The Component4 Design System provides a powerful, enterprise-grade theming solution built on design tokens. It supports multiple themes (light, dark, high contrast), automatic CSS generation, and seamless integration with Tailwind CSS and React components.

## Architecture

```
@c4/design-tokens     # Source of truth for all design decisions
├── Core Tokens              # Semantic color definitions
├── Theme Variants           # Light, dark, contrast themes  
├── Platform Exports         # CSS, JS, SASS, Tailwind outputs
└── Enhanced Build System    # Hot-reload & validation

@c4/reactui  # Design token consumers
├── Auto-generated Tokens    # Synced from design-tokens
├── Tailwind Integration     # Shade variants & CSS custom properties
└── Theme-aware Components   # Button, ThemeProvider, etc.
```

## Quick Start

### 1. Installation

```bash
# Install the design system packages
npm install @c4/design-tokens @c4/reactui

# For Tailwind CSS integration
npm install tailwindcss class-variance-authority clsx tailwind-merge
```

### 2. Basic Setup

#### CSS Integration
```css
/* In your main CSS file */
@import '@c4/design-tokens/css';

/* Or import from reactui */
@import '@c4/reactui/dist/index.css';
```

#### Tailwind Configuration
```js
// tailwind.config.js
const { getTailwindTheme } = require('@c4/design-tokens');

module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  darkMode: ['class'],
  theme: {
    extend: {
      ...getTailwindTheme(),
    }
  }
};
```

#### React Setup
```tsx
// App.tsx
import '@c4/reactui/dist/index.css';
import { ThemeProvider, initializeTheme } from '@c4/reactui';

// Initialize default theme
initializeTheme('light');

function App() {
  return (
    <ThemeProvider defaultTheme="light">
      {/* Your app content */}
    </ThemeProvider>
  );
}
```

### 3. Using Components

```tsx
import { Button, ThemeSwitcher } from '@c4/reactui';

function MyComponent() {
  return (
    <div>
      <ThemeSwitcher />
      <Button variant="default">Themed Button</Button>
      <Button variant="destructive">Danger Button</Button>
    </div>
  );
}
```

## Available Themes

### Built-in Themes

| Theme | Description | Usage |
|-------|-------------|-------|
| `light` | Default light theme with brand colors | Professional, clean look |
| `dark` | Dark mode variant | Optimized for low-light environments |
| `contrast` | High contrast theme | Accessibility compliance (WCAG AA) |

### Theme Application

#### Programmatic Theme Switching
```tsx
import { applyTheme, getAvailableThemes } from '@c4/design-tokens';

// Apply a theme
applyTheme('dark');

// Get all available themes
const themes = getAvailableThemes(); // ['light', 'dark', 'contrast']

// Initialize with specific theme
initializeTheme('dark');
```

#### Theme Switcher Component
```tsx
import { ThemeSwitcher, QuickThemeSwitcher } from '@c4/reactui';

// Full theme switcher with dropdown
<ThemeSwitcher />

// Quick toggle button
<QuickThemeSwitcher />
```

#### Manual Theme Classes
```html
<!-- Default (light) theme -->
<div class="bg-background text-foreground">Content</div>

<!-- Dark theme -->
<div class="dark">
  <div class="bg-background text-foreground">Dark content</div>
</div>

<!-- High contrast theme -->
<div class="theme-contrast">
  <div class="bg-background text-foreground">High contrast content</div>
</div>
```

## Design Tokens

### Token Categories

#### Color Tokens
```css
/* Base colors */
--background: 0 0% 100%;
--foreground: 220 13% 18%;

/* Brand colors */
--primary: 224 100% 58%;
--primary-foreground: 0 0% 100%;
--secondary: 215 100% 95%;
--secondary-foreground: 220 13% 18%;

/* UI colors */
--muted: 215 100% 97%;
--muted-foreground: 220 8% 46%;
--accent: 224 100% 62%;
--accent-foreground: 0 0% 100%;

/* Status colors */
--destructive: 0 84% 60%;
--success: 142 76% 36%;
--warning: 38 92% 50%;
--info: 217 91% 60%;
--danger: 0 84% 60%;

/* Interactive elements */
--border: 215 100% 91%;
--input: 215 100% 91%;
--ring: 224 100% 58%;

/* Surfaces */
--card: 0 0% 100%;
--popover: 0 0% 100%;
--surface: 0 0% 98%;
--overlay: 0 0% 0%;
```

#### Layout Tokens
```css
--radius: 0.5rem;
```

### Using Tokens

#### In CSS
```css
.my-component {
  background-color: hsl(var(--primary));
  color: hsl(var(--primary-foreground));
  border-radius: var(--radius);
}
```

#### With Tailwind CSS
```tsx
// Using semantic tokens
<div className="bg-primary text-primary-foreground">
  
// Using shade variants (generated automatically)
<Button className="bg-primary-900 hover:bg-primary-800">

// Using opacity modifiers
<div className="bg-primary/20 border-primary/50">
```

#### In JavaScript/TypeScript
```ts
import { colorTokens, layoutTokens } from '@c4/design-tokens';

// Access token values
const primaryColor = colorTokens.primary; // "224 100% 58%"
const borderRadius = layoutTokens.radius; // "0.5rem"
```

## Tailwind CSS Integration

### Automatic Shade Generation

The system automatically generates Tailwind-compatible shade variants:

```tsx
// These classes are automatically available:
<div className="bg-primary-50">    {/* 5% opacity */}
<div className="bg-primary-100">   {/* 10% opacity */}
<div className="bg-primary-200">   {/* 20% opacity */}
// ...
<div className="bg-primary-900">   {/* 90% opacity */}
<div className="bg-primary-950">   {/* 95% opacity */}

// Available for: primary, secondary, destructive
```

### CSS Custom Properties Integration

All classes use CSS custom properties for theme-aware styling:

```css
/* Generated Tailwind classes use our tokens */
.bg-primary {
  background-color: hsl(var(--primary) / <alpha-value>);
}

.bg-primary-900 {
  background-color: hsl(var(--primary) / 0.9);
}
```

## Advanced Usage

### Creating Custom Themes

#### 1. Extend the Design Tokens Package
```ts
// In @c4/design-tokens/src/themes/index.ts
export const myCustomTheme = createTheme("custom", {
  // Override specific tokens
  primary: "120 100% 40%",        // Green primary
  background: "120 20% 98%",      // Light green background
  // ... other overrides
});

// Add to themes registry
export const themes = {
  light: lightTheme,
  dark: darkTheme,  
  contrast: contrastTheme,
  custom: myCustomTheme,  // Add your theme
} as const;
```

#### 2. Update TypeScript Types
```ts
// Update ThemeName type to include new theme
export type ThemeName = 'light' | 'dark' | 'contrast' | 'custom';
```

#### 3. Rebuild and Use
```bash
# Rebuild design tokens
cd packages/design-tokens
npm run build

# Your new theme is now available
applyTheme('custom');
```

### Component Development

#### Creating Theme-Aware Components
```tsx
import { cva } from 'class-variance-authority';
import { cn } from '../utils/cn';

const alertVariants = cva(
  "relative w-full rounded-lg border p-4",
  {
    variants: {
      variant: {
        default: "bg-background text-foreground border-border",
        destructive: "bg-destructive/10 text-destructive border-destructive/20",
        success: "bg-success/10 text-success border-success/20",
      }
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export function Alert({ className, variant, ...props }) {
  return (
    <div
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  );
}
```

#### Using Theme Context
```tsx
import { useTheme } from '@c4/reactui';

function MyComponent() {
  const { theme, setTheme } = useTheme();
  
  return (
    <div>
      <p>Current theme: {theme}</p>
      <button onClick={() => setTheme('dark')}>
        Switch to Dark
      </button>
    </div>
  );
}
```

### Development Workflow

#### Color Updates - Manual Build Process

**⚠️ Important:** Due to workspace permission issues, color updates require manual builds after changes.

**To update colors:**

1. **Edit the source file:**
   ```typescript
   // packages/design-tokens/src/core/tokens.ts
   export const colorTokens = {
     primary: "224 100% 58%",  // 🔵 Change this value
     // Use space-separated HSL: "H S% L%"
   };
   ```

2. **Run the build chain:**
   ```bash
   cd packages/design-tokens
   npm run build
   ```

3. **Refresh your browser** to see changes in demo app

**Quick test colors:**
```typescript
primary: "25 95% 55%",   // 🧡 Bright Orange  
primary: "220 100% 50%", // 🔵 Bright Blue
primary: "120 60% 45%",  // 🟢 Forest Green
primary: "300 70% 60%",  // 🟣 Purple
primary: "0 85% 60%",    // 🔴 Red
primary: "50 100% 50%",  // 🟡 Gold
```

#### Hot-Reload Development (When Working)

When workspace permissions are resolved, use automatic watch modes:

```bash
# 🚀 Complete development mode (recommended)
npm run dev:demo        # Demo app with auto-watching
npm run dev:storybook   # Storybook with auto-watching

# 🎯 Individual watch modes
npm run dev:tokens      # Design tokens only
npm run dev:components  # React components only
```

**Automatic processes (when watch mode works):**
1. **Token validation** - HSL format and theme completeness checking
2. **Multi-platform generation** - CSS, JS, SASS, and Tailwind outputs
3. **File distribution** - Auto-copy to consuming packages
4. **Hot-reload triggers** - Update running development servers

#### Adding New Tokens
```ts
// 1. Add to design-tokens/src/themes/index.ts
export const lightTheme = createTheme("light", {
  // Add your new token
  "custom-brand": "280 100% 60%",
  // ...existing tokens
});

// 2. Add to Tailwind platform (if needed)
// design-tokens/src/platforms/tailwind.ts
const colorTokens = [
  // ...existing tokens
  'custom-brand',
];

// 3. Build will automatically:
// - Validate the new token
// - Generate CSS custom property: --custom-brand
// - Create Tailwind class: bg-custom-brand
// - Generate shade variants: custom-brand-50, custom-brand-100, etc.
```

## Build System

### Enhanced Build Pipeline

The design system includes an advanced build system with:

- **Token Validation**: Ensures HSL format and theme completeness
- **Platform Generation**: Creates CSS, JS, SASS, and Tailwind outputs
- **Hot-Reload**: File watching with automatic regeneration
- **Distribution**: Copies tokens to consuming packages

### Available Scripts

```json
{
  "build": "Full build with all platforms and enhanced features",
  "build:tokens": "Generate platform outputs (CSS, JS, SASS)",
  "build:enhanced": "Run enhanced build with validation and distribution",
  "build:enhanced:watch": "Start file watcher for development"
}
```

### Platform Outputs

| Platform | Path | Usage |
|----------|------|-------|
| CSS | `dist/css/tokens.css` | Direct CSS import |
| JavaScript | `dist/js/tokens.js` | JS/TS token access |
| SASS | `dist/sass/tokens.scss` | SASS variable imports |
| Tailwind | `dist/platforms/tailwind.js` | Tailwind theme config |

## Best Practices

### 1. Token Naming
- Use semantic names: `primary`, `secondary`, `destructive`
- Avoid implementation details: ❌ `blue-500` ✅ `primary`
- Include foreground pairs: `primary` + `primary-foreground`

### 2. Theme Consistency  
- Always provide all tokens in every theme
- Test with high contrast theme for accessibility
- Use consistent opacity levels (10%, 20%, 50%, 90%)

### 3. Component Development
- Use design tokens instead of hardcoded colors
- Leverage Tailwind shade variants for hover states
- Test components across all themes

### 4. Performance
- Import CSS tokens once at the app root
- Use enhanced build system for development
- Prefer CSS custom properties over JavaScript theme switching

## Migration Guide

### From Custom CSS Variables
```css
/* Old approach */
:root {
  --my-primary: #3b82f6;
  --my-secondary: #64748b;
}

/* New approach - use our generated tokens */
@import '@c4/design-tokens/css';

/* Your custom overrides (if needed) */
:root {
  /* Tokens are already defined, just use them */
}
```

### From Tailwind Default Colors
```js
// Old tailwind.config.js
module.exports = {
  theme: {
    colors: {
      primary: {
        500: '#3b82f6',
        600: '#2563eb',
      }
    }
  }
};

// New tailwind.config.js
const { getTailwindTheme } = require('@c4/design-tokens');

module.exports = {
  theme: {
    extend: {
      ...getTailwindTheme(), // Includes all shades automatically
    }
  }
};
```

## Troubleshooting

### Common Issues

#### "Cannot resolve @c4/design-tokens"
```bash
# Ensure packages are built
cd packages/design-tokens && npm run build
cd packages/reactui && npm run build

# Check workspace dependencies
npm install
```

#### Tailwind Classes Not Working
```js
// Ensure Tailwind config includes the theme
const { getTailwindTheme } = require('@c4/design-tokens');

module.exports = {
  theme: {
    extend: {
      ...getTailwindTheme(), // This is required
    }
  }
};
```

#### Themes Not Switching
```tsx
// Ensure ThemeProvider wraps your app
import { ThemeProvider } from '@c4/reactui';

function App() {
  return (
    <ThemeProvider defaultTheme="light">
      {/* Your app */}
    </ThemeProvider>
  );
}
```

### Debug Mode
```bash
# Run enhanced build to see validation output
npm run build:enhanced

# Check generated files
ls packages/reactui/src/tokens-generated/
```

## API Reference

### Design Tokens Package

#### Functions
- `applyTheme(themeName: ThemeName)` - Apply a theme globally
- `getAvailableThemes()` - Get array of available theme names  
- `getCurrentTheme()` - Get current theme from DOM
- `initializeTheme(themeName?)` - Initialize with default theme
- `getTailwindTheme()` - Get Tailwind configuration object

#### Types
- `ThemeName` - Union of available theme names
- `ColorToken` - Union of color token names
- `LayoutToken` - Union of layout token names

### React Components Package

#### Components
- `<ThemeProvider>` - Context provider for theme management
- `<ThemeSwitcher>` - Dropdown theme selector
- `<QuickThemeSwitcher>` - Button-based theme toggle
- `<Button>` - Theme-aware button component

#### Hooks  
- `useTheme()` - Access current theme and setter

## Contributing

See the main repository README for development setup and contribution guidelines.

## License

MIT License - see LICENSE file for details.
