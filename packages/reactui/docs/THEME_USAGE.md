# Enhanced Theme System Usage

This enhanced theme system provides comprehensive theme management with system theme detection and multiple theme options.

## Features

- ✅ **System Theme Detection** - Automatically detects user's OS theme preference
- ✅ **Multiple Themes** - Light, Dark, High Contrast variants
- ✅ **Persistence** - Saves theme preference to localStorage
- ✅ **SSR Safe** - Prevents hydration mismatches
- ✅ **TypeScript Support** - Full type safety
- ✅ **Utility Hooks** - Multiple hooks for different use cases

## Basic Setup

### 1. Wrap your app with ThemeProvider

```tsx
import { ThemeProvider } from '@c4/reactui';

function App() {
  return (
    <ThemeProvider defaultTheme="system" enableSystem>
      <YourAppContent />
    </ThemeProvider>
  );
}
```

### 2. Use theme components

```tsx
import { ThemeSwitcher, ThemeSelect, ThemeToggleButton } from '@c4/reactui';

function Header() {
  return (
    <div>
      {/* Option 1: Unified switcher (respects provider config) */}
      <ThemeSwitcher />
      
      {/* Option 2: Dropdown select */}
      <ThemeSelect />
      
      {/* Option 3: Toggle button */}
      <ThemeToggleButton />
    </div>
  );
}
```

## Available Hooks

### Main Theme Hook
```tsx
import { useTheme } from '@c4/reactui';

function Component() {
  const { 
    currentTheme,     // "light" | "dark" | "system" | "highContrast" 
    resolvedTheme,    // Actual theme being applied
    systemTheme,      // OS preference: "light" | "dark"
    setTheme,         // Function to change theme
    toggleTheme,      // Quick light/dark toggle
    mounted           // Ready state for SSR
  } = useTheme();
  
  return <div>Current theme: {resolvedTheme}</div>;
}
```

### Utility Hooks
```tsx
import { 
  useIsDarkMode,
  useIsLightMode, 
  useIsHighContrast,
  useSystemTheme,
  useThemeClass,
  useThemeMounted
} from '@c4/reactui';

function Component() {
  const isDark = useIsDarkMode();           // boolean
  const isLight = useIsLightMode();         // boolean  
  const isHighContrast = useIsHighContrast(); // boolean
  const systemTheme = useSystemTheme();     // "light" | "dark"
  const themeClass = useThemeClass();       // CSS class name
  const isMounted = useThemeMounted();      // SSR ready state
  
  return (
    <div className={`theme-${themeClass}`}>
      {isDark ? '🌙' : '☀️'} Theme: {themeClass}
    </div>
  );
}
```

### Standalone Usage (without Provider)
```tsx
import { useStandaloneTheme, useSystemTheme } from '@c4/reactui';

function Component() {
  // Works without ThemeProvider wrapper
  const { theme, setTheme, toggleTheme } = useStandaloneTheme();
  const systemTheme = useSystemTheme();
  
  return (
    <button onClick={toggleTheme}>
      Toggle Theme (current: {theme})
    </button>
  );
}
```

## Theme Provider Props

```tsx
interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: "light" | "dark" | "highContrast" | "highContrastDark" | "system";
  storageKey?: string;                    // localStorage key (default: "i2c-dsm-theme")
  switcherVariant?: 'select' | 'button';  // Default UI for ThemeSwitcher
  enableSystem?: boolean;                 // Enable system theme detection
}
```

## Available Themes

- `light` - Standard light theme
- `dark` - Standard dark theme  
- `highContrast` - High contrast light theme
- `highContrastDark` - High contrast dark theme
- `system` - Follow OS preference

## CSS Classes Applied

The theme system automatically applies CSS classes to `document.documentElement`:

```html
<!-- Light theme -->
<html data-theme="light" class="light">

<!-- Dark theme -->  
<html data-theme="dark" class="dark">

<!-- High contrast -->
<html data-theme="highContrast" class="highContrast">

<!-- System theme (resolves to actual theme) -->
<html data-theme="light" class="light"> <!-- if system prefers light -->
```

## TypeScript Types

```tsx
type Theme = "light" | "dark" | "highContrast" | "highContrastDark" | "system";
type ResolvedTheme = "light" | "dark" | "highContrast" | "highContrastDark";
```

## Best Practices

1. **Always use ThemeProvider** at the root of your app
2. **Check `mounted` state** for SSR safety when needed
3. **Use utility hooks** for specific theme checks
4. **Set `enableSystem={true}`** to respect user OS preferences
5. **Use `defaultTheme="system"`** for best UX