# 🎨 Beautiful Brand Themes - Usage Guide

Your design system now includes three professionally crafted themes using your brand colors:

## 🌟 Available Themes

### 1️⃣ **Light Theme** (Default)
- **Background:** Pure white with subtle brand blue tints
- **Primary:** Your brand-500 (#1336EF) 
- **Accent:** Your brand-300 (#3F71FF)
- **Perfect for:** Daytime use, professional interfaces

### 2️⃣ **Dark Theme** 
- **Background:** Deep brand navy (#041145 area)
- **Primary:** Lighter brand blue for visibility
- **Accent:** Enhanced brand colors
- **Perfect for:** Night mode, developer tools, media apps

### 3️⃣ **High Contrast Theme**
- **Background:** Pure white
- **Text:** Pure black  
- **Primary:** Very dark brand (#020923)
- **Perfect for:** Accessibility, vision impairments, WCAG AAA compliance

## 🚀 Quick Start

### Option 1: Zero Configuration (Automatic)
```tsx
// Just import DSM - automatically gets beautiful light theme
import '@i2c/dsm/dist/index.css'

function App() {
  return <Button>Beautiful by default!</Button>
}
```

### Option 2: Theme Switching
```tsx
import { applyTheme, QuickThemeSwitcher } from '@i2c/dsm'

function App() {
  return (
    <div>
      <QuickThemeSwitcher />  {/* ☀️ Light 🌙 Dark ⚡ Contrast */}
      <Button>Theme switches instantly!</Button>
    </div>
  )
}
```

### Option 3: Manual Theme Control
```tsx
import { applyTheme } from '@i2c/dsm'

// Switch to any theme programmatically
applyTheme('light')      // Beautiful light theme
applyTheme('dark')       // Professional dark theme  
applyTheme('contrast')   // High accessibility contrast
```

## 🎯 Your Brand Colors in Action

### Tailwind Classes Available:
```tsx
// Primary brand colors (your #1336EF palette)
<div className="bg-primary text-primary-foreground">
<div className="bg-primary-50">     {/* Very light brand */}
<div className="bg-primary-500">    {/* Your brand-500 */}
<div className="bg-primary-900">    {/* Full intensity */}

// Secondary brand colors (your light blues)
<div className="bg-secondary text-secondary-foreground">

// Accent colors (your #3F71FF palette)  
<div className="bg-accent text-accent-foreground">

// Full highlight scale
<div className="bg-highlight-50">   {/* 5% opacity */}
<div className="bg-highlight-900">  {/* Full color */}
```

### All Your Brand Scales:
Every color in `colorTokens` automatically gets:
- `bg-[color]-50` through `bg-[color]-900`
- `text-[color]-50` through `text-[color]-900`  
- `border-[color]-50` through `border-[color]-900`

## 📱 Theme Demo Component

```tsx
import { ThemeDemo } from '@i2c/dsm'

function DemoPage() {
  return <ThemeDemo />  // Interactive theme showcase
}
```

Shows:
- ✅ All theme switching
- ✅ Color palette display  
- ✅ Component examples
- ✅ Typography samples
- ✅ Brand color scales

## 🎨 Color Mapping

| Your HEX | HSL Value | Usage |
|----------|-----------|-------|
| #1336EF | `224 100% 58%` | Primary buttons, links |
| #3F71FF | `224 100% 62%` | Accent elements, hover states |
| #F4FAFF | `215 100% 97%` | Subtle backgrounds |
| #E5F3FF | `215 100% 95%` | Secondary surfaces |
| #041145 | `223 47% 11%` | Dark theme backgrounds |

## 🔧 Advanced Customization

### Add New Themes:
```typescript
// In themes.ts
export const themes = {
  // Your existing themes...
  
  myCustom: createTheme("My Custom", {
    primary: "350 100% 50%",     // Custom red
    accent: "280 100% 60%",      // Custom purple
    // Override any color...
  })
}
```

### System Theme Detection:
```tsx
// Auto-detect user's system preference
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
applyTheme(prefersDark ? 'dark' : 'light')
```

## ✨ What Changed

### Before:
- Single generic theme
- Manual color definitions
- Limited customization

### After:
- 🎨 Three professional themes using your brand
- 🔄 Instant theme switching  
- 🎯 Full Tailwind integration
- ♿ Accessibility-first contrast theme
- 📱 React components included
- 🚀 Zero-config beautiful defaults

Your design system now reflects your brand perfectly across all themes! 🎉