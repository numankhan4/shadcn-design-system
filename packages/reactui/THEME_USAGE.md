# Default Theme Usage Patterns

## 🎯 Option 1: Zero Configuration (Uses DSM Defaults)

```tsx
// Just import and use - defaults work out of the box!
import { Button } from '@i2c/dsm';

function App() {
  return <Button>Click me</Button>; // Uses default blue theme
}
```

## 🎨 Option 2: Simple Theme Override

```css
/* your-app/globals.css */
@import '@i2c/dsm/dist/index.css';

/* Override just your brand colors */
:root {
  --primary: 280 100% 70%;        /* Purple instead of blue */
  --brand-primary: 280 100% 70%;  /* Match your brand */
}
```

## ⚡ Option 3: JavaScript Theme Switching

```tsx
import { applyTheme, initializeTheme } from '@i2c/dsm';

// Initialize with default theme
initializeTheme('default');

// Switch themes programmatically
function switchToSlate() {
  applyTheme('slate');
}
```

## 🚀 Option 4: Full Theme Provider (Recommended)

```tsx
// app.tsx
import { DSMThemeProvider, ThemeSwitcher } from '@i2c/dsm';

function App() {
  return (
    <DSMThemeProvider defaultTheme="default">
      <header>
        <ThemeSwitcher /> {/* Automatic theme switcher */}
      </header>
      <main>
        <YourContent />
      </main>
    </DSMThemeProvider>
  );
}

// any-component.tsx
import { useTheme, Button } from '@i2c/dsm';

function MyComponent() {
  const { currentTheme, setTheme } = useTheme();
  
  return (
    <div>
      <p>Current theme: {currentTheme}</p>
      <Button onClick={() => setTheme('slate')}>
        Switch to Slate
      </Button>
    </div>
  );
}
```

## 📋 Available Themes

- `default` - Professional blue theme (DSM default)
- `slate` - Dark professional theme  
- `green` - Nature/eco theme

## 🎯 CSS Variable Reference

Your design system includes these CSS variables that you can override:

### Core Colors
- `--primary` - Main brand color
- `--secondary` - Secondary brand color
- `--background` - Page background
- `--foreground` - Main text color

### Semantic Colors  
- `--success` - Success states
- `--warning` - Warning states
- `--destructive` - Error states
- `--info` - Information states

### Brand Colors
- `--brand-primary` - Primary brand color
- `--brand-secondary` - Secondary brand color
- `--brand-accent` - Accent brand color

## 🛠️ Customization Examples

### Corporate Blue Theme
```css
:root {
  --primary: 220 90% 56%;
  --brand-primary: 220 90% 56%;
  --brand-accent: 220 70% 70%;
}
```

### Healthcare Green Theme  
```css
:root {
  --primary: 142 76% 36%;
  --brand-primary: 142 76% 36%;
  --success: 142 76% 36%;
}
```

### E-commerce Orange Theme
```css
:root {
  --primary: 25 95% 53%;
  --brand-primary: 25 95% 53%;
  --brand-accent: 45 100% 60%;
}
```