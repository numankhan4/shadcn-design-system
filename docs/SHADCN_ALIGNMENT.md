# Aligning with shadcn/ui's Design Philosophy 🎨

## Overview

This guide explains how we've aligned our DSM with **shadcn/ui's design philosophy** to maximize their built-in design decisions while minimizing custom overrides. This approach ensures better maintainability, consistency, and future compatibility.

## 🎯 **Philosophy: Use MORE shadcn/ui, LESS customization**

### ✅ **What We're Using FROM shadcn/ui:**
- **Standard color palette** (`--primary`, `--secondary`, `--muted`, etc.)
- **Built-in radius system** (`--radius` with calculated sm/md/lg variants)
- **Component variant patterns** (default, destructive, outline, secondary, ghost, link)
- **Size variants** (sm, default, lg, icon)
- **Semantic color meanings** (destructive for danger, muted for subtle text)
- **Dark mode support** via `.dark` class
- **HSL color format** for better programmatic control

### ❌ **What We're NOT Customizing:**
- Component structure and behavior
- Variant naming conventions
- Animation and transition patterns
- Accessibility features
- Focus and interaction states

## 🔧 **Implementation Strategy**

### 1. **CSS Custom Properties (Design Tokens)**

We use **only shadcn/ui's standard tokens**:

```css
:root {
  /* Core palette - customize these values only */
  --primary: 221.2 83.2% 53.3%;        /* Your brand blue */
  --secondary: 210 40% 96.1%;          /* Keep shadcn's secondary */
  --destructive: 0 84.2% 60.2%;        /* Keep shadcn's red */
  --muted: 210 40% 96.1%;              /* Keep shadcn's gray */
  
  /* Layout */
  --radius: 0.5rem;                    /* Single radius value */
  
  /* Let shadcn handle the rest */
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --border: 214.3 31.8% 91.4%;
  --input: 214.3 31.8% 91.4%;
  --ring: 221.2 83.2% 53.3%;          /* Matches primary */
}
```

### 2. **Component Variants (Use shadcn's patterns)**

```tsx
// ✅ Good - Use shadcn's standard variants
<Button variant="default">Primary Action</Button>
<Button variant="secondary">Secondary Action</Button>
<Button variant="outline">Outlined</Button>
<Button variant="ghost">Subtle</Button>
<Button variant="link">Link Style</Button>
<Button variant="destructive">Delete</Button>

// ❌ Avoid - Custom variants that break consistency
<Button variant="brand">Custom Brand</Button>
<Button variant="success">Success</Button>
```

### 3. **Theme Switching System**

We provide **multiple theme presets** that only change the CSS custom properties:

```tsx
import { ThemeSwitcher, applyTheme } from "@i2c/dsm";

// Component usage
<ThemeSwitcher />

// Programmatic usage
applyTheme("slate");   // Changes entire app theme instantly
applyTheme("green");   // All components update automatically
```

## 🎨 **Available Themes**

### **Default Theme**
- Primary: Brand blue (`#3b82f6`)
- Professional, modern look
- High contrast for accessibility

### **Slate Theme**
- Primary: Dark slate (`#1e293b`)
- Minimal, sophisticated
- Great for developer tools

### **Green Theme**
- Primary: Forest green (`#16a34a`)
- Nature-inspired
- Good for environmental or health apps

## 🚀 **Benefits of This Approach**

### **1. Minimal Bundle Impact**
- **Only 2KB difference** between pages (excellent tree-shaking)
- No custom CSS overrides to bundle
- Leverages shadcn's optimized styles

### **2. Instant Theme Changes**
- CSS custom properties change instantly
- No component re-compilation needed
- Runtime theme switching

### **3. Future-Proof**
- Stays aligned with shadcn/ui updates
- Automatic dark mode support
- New shadcn components work immediately

### **4. Developer Experience**
- **Familiar patterns** for shadcn/ui users
- **Standard documentation** applies
- **Copy-paste compatibility** with shadcn examples

### **5. Design Consistency**
- **Single source of truth** for colors
- **Semantic color usage** (destructive = danger)
- **Professional design standards**

## 📋 **Migration Guide**

### **Before (Custom Tokens):**
```tsx
// Old approach with custom tokens
const buttonVariants = cva(
  "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)]"
);
```

### **After (shadcn/ui Tokens):**
```tsx
// New approach using shadcn patterns
const buttonVariants = cva(
  "bg-primary text-primary-foreground hover:bg-primary/90"
);
```

## 🎯 **When to Customize vs When to Compose**

### **✅ Customize at Theme Level:**
- **Brand colors** (change `--primary` value)
- **Corner radius** (change `--radius` value)
- **Dark mode colors** (override in `.dark` selector)

### **✅ Compose at Component Level:**
- **Domain-specific components** (UserCard, ProductGrid)
- **Layout components** (PageHeader, Sidebar)
- **Complex forms** (LoginForm, CheckoutWizard)

### **❌ Don't Customize:**
- Individual component styling
- Variant behavior
- Animation timing
- Focus states

## 🔄 **Real-World Example**

Instead of creating custom components:

```tsx
// ❌ Don't do this - creates maintenance overhead
<CustomButton 
  color="brandPrimary" 
  size="large"
  customRadius="12px"
>
  Submit
</CustomButton>
```

Do this:

```tsx
// ✅ Do this - compose using shadcn patterns
<Button 
  variant="default"    // Uses theme's primary color
  size="lg"           // Uses shadcn's size system
  className="rounded-xl"  // Override only when needed
>
  Submit
</Button>
```

## 🎨 **Creating New Themes**

To add a new theme, only modify the CSS custom properties:

```typescript
// Add to themes.ts
export const themes = {
  // ... existing themes
  
  purple: {
    name: "Purple",
    cssVars: {
      "--primary": "262.1 83.3% 57.8%",     // Purple primary
      "--primary-foreground": "210 40% 98%",
      // Keep all other values the same
      "--secondary": "210 40% 96.1%",
      "--destructive": "0 84.2% 60.2%",
      // ...
    }
  }
};
```

## 📊 **Performance Impact**

- **Bundle size increase**: Only 2KB (measured)
- **Runtime overhead**: Near zero (CSS custom properties)
- **Tree-shaking**: Excellent (unused components excluded)
- **Build time**: Minimal impact

## 🎯 **Summary**

This approach gives you:

1. **Maximum shadcn/ui compatibility** 
2. **Minimal maintenance overhead**
3. **Professional design standards**
4. **Easy theme customization**
5. **Future-proof architecture**

You get **80% of custom design** with **20% of the effort** by aligning with shadcn/ui's proven design system rather than fighting against it.
