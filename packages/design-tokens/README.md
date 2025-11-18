# @c4/design-tokens

[![npm version](https://badge.fury.io/js/%40c4%2Fdesign-tokens.svg)](https://www.npmjs.com/package/@c4/design-tokens)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Enterprise-grade design tokens for the Component4 Design System. Provides a single source of truth for all design decisions with multi-platform exports and automatic theme generation.

## Features

- 🎨 **Multi-Theme Support** - Light, dark, and high-contrast themes
- � **TypeScript Theme Generation** - Auto-generated type-safe theme objects from CSS
- �🔄 **Hot-Reload Development** - File watching with automatic regeneration  
- ✅ **Token Validation** - HSL format checking and theme completeness
- 🚀 **Platform Exports** - CSS, JavaScript, TypeScript, SASS, and Tailwind outputs
- 🎯 **Type Safety** - Full TypeScript support with generated types
- 📦 **Enhanced Build System** - Automated distribution to consuming packages

## 🎯 Purpose

This package serves as the **single source of truth** for all design decisions in the Component4 design system. It generates platform-specific outputs that can be consumed by:

- **React Components** (CSS custom properties + Tailwind integration)
- **CSS/SCSS Projects** (CSS variables and SASS variables)
- **JavaScript Applications** (JS objects for programmatic use)

## 📦 Installation

```bash
# In a monorepo workspace
pnpm add @c4/design-tokens

# Or with npm
npm install @c4/design-tokens
```

## 🚀 Usage

### CSS Custom Properties
```css
@import '@c4/design-tokens/css';

.my-component {
  background-color: hsl(var(--primary));
  color: hsl(var(--primary-foreground));
}
```

### TypeScript Theme Objects (New! ✨)
```typescript
import { 
  defaultLightThemeStyles, 
  defaultDarkThemeStyles,
  defaultThemeState 
} from '@c4/design-tokens/theme';
import type { ThemeStyles } from '@c4/design-tokens/theme';

// Access theme colors with full type safety
const primaryColor = defaultLightThemeStyles.primary;
// => 'oklch(42.992% 0.23059 265.610)'

// Use in React components
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState<ThemeStyles>(defaultThemeState);
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  
  return (
    <ThemeContext.Provider value={{ theme: theme[mode], mode }}>
      {children}
    </ThemeContext.Provider>
  );
}
```

See [THEME_TYPESCRIPT.md](./THEME_TYPESCRIPT.md) for complete TypeScript theme usage examples.

### JavaScript/TypeScript
```typescript
import { themes, applyTheme } from '@c4/design-tokens';

// Apply a theme programmatically
applyTheme('dark');

// Access theme data
const lightTheme = themes.light;
```

### SASS Variables
```scss
@import '@c4/design-tokens/sass';

.my-component {
  background-color: hsl($primary);
  color: hsl($primary-foreground);
}
```

## 🎨 Available Themes

- **Light** (`light`) - Default light theme with your brand colors
- **Dark** (`dark`) - Professional dark mode optimized for low-light environments  
- **Contrast** (`contrast`) - High contrast theme for accessibility (WCAG AAA)

## 🏗️ Architecture

```
@c4/design-tokens/
├── src/
│   ├── core/
│   │   ├── tokens.ts          # Base design tokens
│   │   └── utils.ts           # Theme utilities
│   ├── themes/
│   │   └── index.ts           # Theme definitions
│   └── index.ts               # Main API
├── scripts/
│   └── build-tokens.js        # Platform generation
│   
└── dist/
    ├── platforms/
    │   ├── css/tokens.css     # CSS custom properties
    │   ├── js/tokens.js       # JavaScript objects
    │   └── sass/tokens.scss   # SASS variables
    └── *.js, *.d.ts           # Compiled TypeScript
```

## 🛠️ Development

### Updating Colors (Manual Build Required)

**⚠️ Current Limitation:** Color updates require manual builds due to workspace permission issues.

**To update colors:**

1. **Edit source tokens:**
   ```typescript
   // src/core/tokens.ts
   export const colorTokens = {
     primary: "224 100% 58%",  // 🔵 Change this
     // Use space-separated HSL format: "H S% L%"
   };
   ```

2. **Run complete build:**
   ```bash
   npm run build  # Includes TypeScript + platform + enhanced build
   ```

3. **Verify changes** in consuming packages and refresh browser

### Build Commands

```bash
# Complete build (recommended after color changes)
npm run build

# Individual build steps
npm run build:ts        # TypeScript compilation only
npm run build:tokens    # Platform outputs only  
npm run build:enhanced  # Copy to consuming packages

# Watch for changes (when workspace permissions work)
npm run dev
```

### Color Format Guidelines

Always use **space-separated HSL** format:
```typescript
// ✅ Correct
primary: "224 100% 58%",
accent: "25 95% 55%",

// ❌ Wrong - breaks CSS custom properties
primary: "224, 100%, 58%",        // Commas not allowed
primary: "hsl(224, 100%, 58%)",   // Function wrapper not needed
primary: "224 100% 58% / 1.0",    // Alpha values not supported
```

## 🎯 Design Philosophy

### Semantic Tokens
All tokens are **semantic** rather than literal:
- ✅ `--primary` (semantic - means "brand color")
- ❌ `--blue-500` (literal - means "specific blue shade")

### Theme Flexibility
- **Base tokens** define the default (light) theme
- **Theme overrides** modify specific tokens for dark/contrast modes
- **Apps can override** any token at the CSS level for branding

### Platform Agnostic
- **CSS** - For vanilla CSS and other frameworks
- **JS** - For React, Vue, Angular programmatic access
- **SASS** - For legacy SASS workflows

## 📋 Token Categories

### Colors
- **Base**: `background`, `foreground`, `border`
- **Interactive**: `primary`, `secondary`, `accent`
- **Status**: `success`, `warning`, `destructive`, `info`
- **Semantic**: `muted`, `card`, `popover`
- **Brand**: `brand-primary`, `brand-secondary`, etc.

### Layout
- **Spacing**: Border radius, padding scales
- **Typography**: Font families, sizes, weights (future)
- **Animation**: Duration, easing (future)

## 🔄 Integration with React Components

The `@component4/react-components` package automatically consumes these tokens:

```typescript
// Tailwind classes automatically use design tokens
<Button className="bg-primary text-primary-foreground">
  Click me
</Button>

// Theme switching works automatically
<ThemeProvider theme="dark">
  <App /> {/* All components automatically use dark theme */}
</ThemeProvider>
```

## 🎨 Customization for Apps

Apps can override tokens for branding without forking:

```css
/* app-branding.css */
:root {
  --primary: 220 100% 45%;     /* Override to company blue */
  --brand-logo: url('/logo.svg');
  --font-family: 'Company Sans', sans-serif;
}
```

This approach maintains design system consistency while allowing brand customization.

## 🚀 Future Enhancements

- [ ] **Figma Token Sync** - Automatic sync with Figma design files
- [ ] **Token Validation** - Automated contrast and accessibility checks  
- [ ] **More Platforms** - Native mobile (iOS/Android) token formats
- [ ] **Typography Tokens** - Comprehensive type scale and font definitions
- [ ] **Animation Tokens** - Motion and timing definitions

## 📄 License

MIT