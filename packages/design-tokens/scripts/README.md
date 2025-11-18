# Design Tokens Scripts

This directory contains scripts for generating design tokens and theme files.

## Scripts

### `generate-tokens.js`

Generates CSS files and JSON files from the design token sources.

**Usage:**
```bash
npm run generate-tokens
```

**Output:**
- `dist/tokens.css` - CSS custom properties
- `dist/tokens.theme.css` - Complete theme CSS with Tailwind v4 configuration
- `dist/primitives.json` - Primitive token values
- `dist/theme-variables.json` - Theme variable mappings

---

### `generate-theme-ts.js`

Generates TypeScript theme configuration from `tokens.theme.css`.

**Usage:**
```bash
npm run generate-theme
```

**Input:**
- `dist/tokens.theme.css` - Generated CSS theme file (must exist)

**Output:**
- `dist/theme.ts` - TypeScript theme configuration with light and dark theme objects
- `dist/types/theme.d.ts` - TypeScript type definitions for theme

**Features:**
- Parses `:root` (light theme) and `[data-theme="dark"]` (dark theme) CSS custom properties
- Extracts theme-specific variables (excludes common variables like fonts, shadows, radii)
- Generates strongly-typed TypeScript objects
- Includes default font configurations
- Creates type-safe theme interfaces

**Generated Structure:**
```typescript
import type { ThemeStyles } from './types/theme'

export const COMMON_STYLES: string[]
export const DEFAULT_FONT_SANS: string
export const DEFAULT_FONT_SERIF: string
export const DEFAULT_FONT_MONO: string

export const defaultLightThemeStyles: ThemeStyles['light']
export const defaultDarkThemeStyles: ThemeStyles['dark']
export const defaultThemeState: ThemeStyles
```

**Example Usage:**
```typescript
import { 
  defaultLightThemeStyles, 
  defaultDarkThemeStyles,
  defaultThemeState 
} from '@c4/design-tokens/theme'

// Use in React components
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(defaultThemeState)
  
  // Apply theme colors
  const colors = theme.light
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

// Access specific theme values
const primaryColor = defaultLightThemeStyles.primary
// => 'oklch(42.992% 0.23059 265.610)'
```

---

## Build Process

The complete build process runs both scripts in sequence:

```bash
npm run build
```

This executes:
1. `npm run build:ts` - Compiles TypeScript sources
2. `node scripts/generate-tokens.js` - Generates CSS and JSON tokens
3. `node scripts/generate-theme-ts.js` - Generates TypeScript theme from CSS

---

## Development Workflow

For active development with file watching:

```bash
npm run dev
# or
npm run watch:enhanced
```

This automatically rebuilds tokens and theme files when source files change.

---

## Configuration

### Common Styles

Variables defined in `COMMON_STYLES` (in `generate-theme-ts.js`) are excluded from theme-specific exports because they are shared across all themes:

- Font families (`font-sans`, `font-serif`, `font-mono`)
- Border radius values (`radius-*`)
- Shadow properties (`shadow-*`)
- Typography spacing (`letter-spacing`, `spacing`)

### Custom Fonts

Default font stacks can be customized by modifying the constants in `generate-theme-ts.js`:

```javascript
const DEFAULT_FONT_SANS = "..." 
const DEFAULT_FONT_SERIF = "..."
const DEFAULT_FONT_MONO = "..."
```

---

## Troubleshooting

**Error: Input file not found**
- Ensure `generate-tokens.js` has been run first to create `dist/tokens.theme.css`
- Run the full build: `npm run build`

**Missing theme variables**
- Check that CSS custom properties are properly formatted in source files
- Verify the CSS selector matches `:root` or `[data-theme="dark"]`

**Type errors in generated files**
- Ensure all CSS values are valid strings
- Check for special characters that need escaping
