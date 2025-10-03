# 🚨 ThemeProvider Error Fix

If you're getting the error: **"useTheme must be used within a ThemeProvider"**

## ✅ Solutions:

### Option 1: Use Standalone Components (Recommended)
```tsx
// ✅ Works immediately - no provider needed
import { QuickThemeSwitcher, ThemeDemo, StandaloneThemeSwitcher } from '@i2c/dsm'

function App() {
  return (
    <div>
      <QuickThemeSwitcher />      {/* Toggle button */}
      <StandaloneThemeSwitcher /> {/* Dropdown select */}
      <ThemeDemo />               {/* Full demo */}
    </div>
  )
}
```

### Option 2: Use Provider-Based Components
```tsx
// ✅ Requires ThemeProvider wrapper
import { DSMThemeProvider, ThemeSwitcher, useTheme } from '@i2c/dsm'

function App() {
  return (
    <DSMThemeProvider defaultTheme="light">
      <ThemeSwitcher />    {/* Now works with provider */}
      <MyComponent />
    </DSMThemeProvider>
  )
}

function MyComponent() {
  const { currentTheme, setTheme } = useTheme(); // Now works
  return <div>Current: {currentTheme}</div>
}
```

### Option 3: Direct Theme Functions (Simple)
```tsx
// ✅ Use theme functions directly - no hooks needed
import { applyTheme } from '@i2c/dsm'

function App() {
  return (
    <div>
      <button onClick={() => applyTheme('light')}>Light</button>
      <button onClick={() => applyTheme('dark')}>Dark</button>
      <button onClick={() => applyTheme('contrast')}>Contrast</button>
    </div>
  )
}
```

## 🎯 Component Comparison:

| Component | Needs Provider? | Use Case |
|-----------|----------------|----------|
| `QuickThemeSwitcher` | ❌ No | Simple toggle button |
| `StandaloneThemeSwitcher` | ❌ No | Dropdown without provider |
| `ThemeDemo` | ❌ No | Full interactive demo |
| `ThemeSwitcher` | ✅ Yes | When using ThemeProvider |
| `useTheme()` hook | ✅ Yes | Custom components with provider |

## 🚀 Quick Fix:

Replace this:
```tsx
// ❌ Causes error
import { ThemeSwitcher } from '@i2c/dsm'
<ThemeSwitcher />
```

With this:
```tsx
// ✅ Works immediately
import { QuickThemeSwitcher } from '@i2c/dsm'
<QuickThemeSwitcher />
```

Your beautiful themes will work instantly! 🎨