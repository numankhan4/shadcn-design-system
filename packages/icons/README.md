# @c4/icons

**Component4 Design System Icons** - A comprehensive icon library forked from Iconsax with multi-framework support, custom icon capabilities, and full shadcn/ui compatibility.

## ✨ Features

- 🎨 **Designer-Preferred Variants**: Linear, Outline, Bulk, Bold (Broken variant excluded)
- ⚛️ **Multi-Framework Support**: React, Vue, Web Components, and CSS
- 🔧 **shadcn/ui Compatible**: Seamless integration with shadcn/ui components
- 📦 **Tree-Shakable**: Only bundle the icons you use
- 🎯 **TypeScript Native**: Full type safety and IntelliSense
- 🔍 **Icon Explorer App**: Browse, search, and copy icons easily
- 🏗️ **Custom Icons**: Add your own brand icons alongside Iconsax
- ⚡ **Optimized Performance**: Minimal bundle impact

## 📦 Installation

```bash
# Install the icons package
pnpm add @c4/icons

# Peer dependencies (if not already installed)
pnpm add react react-dom @c4/design-tokens
```

## 🚀 Quick Start

### Method 1: Individual Components (Recommended - Best Performance)

```tsx
// Tree-shakeable imports - only bundles icons you use
import { Home, User, Search } from '@c4/icons/react/components';

export default function Navigation() {
  return (
    <nav className="flex gap-4">
      <Home variant="linear" className="h-5 w-5" />
      <User variant="outline" className="h-5 w-5" />
      <Search variant="bulk" className="h-5 w-5" />
    </nav>
  );
}
```

### Method 2: Generic Icon Component

```tsx
import { Icon } from '@c4/icons/react';
import { IconButton } from '@c4/icons/react';

// Dynamic usage with name prop
<Icon name="home" variant="linear" />

// With shadcn/ui Button
<Button>
  <Icon name="user" className="mr-2 h-4 w-4" />
  Profile
</Button>

// Icon Button component
<IconButton icon={<Icon name="settings" />} />
```

### Method 3: Static Assets (for SSG/CDN)

```tsx
// Individual SVG files
<img 
  src="/node_modules/@c4/icons/dist/assets/svg/home-linear.svg"
  className="h-5 w-5" 
  alt="Home"
/>

// CSS Sprites (import CSS first)
import '@c4/icons/css';
<i className="c4-icon c4-icon--home-linear c4-icon--md" />
```

### shadcn/ui Integration Examples

```tsx
// Works perfectly with shadcn/ui components
import { Button, Card, Dialog } from '@c4/reactui';
import { Icon } from '@c4/icons';

// Button with icon
<Button variant="outline">
  <Icon name="download" className="mr-2 h-4 w-4" />
  Download
</Button>

// Card with icon header
<Card>
  <CardHeader className="flex flex-row items-center space-y-0 pb-2">
    <CardTitle className="text-sm font-medium">
      Total Users
    </CardTitle>
    <Icon name="users" className="h-4 w-4 text-muted-foreground" />
  </CardHeader>
</Card>

// Dialog trigger with icon
<DialogTrigger asChild>
  <Button variant="ghost" size="sm">
    <Icon name="more-horizontal" className="h-4 w-4" />
  </Button>
</DialogTrigger>
```

## 🎨 Variants

Each icon supports multiple visual styles:

```tsx
<Icon name="heart" variant="linear" />   // Thin lines
<Icon name="heart" variant="outline" />  // Standard thickness  
<Icon name="heart" variant="bulk" />     // Filled with transparency
<Icon name="heart" variant="bold" />     // Thick strokes
```

## 📏 Sizing

### Design System Tokens

```tsx
// Using design system size tokens
<Icon name="home" size="sm" />    // 16px
<Icon name="home" size="md" />    // 20px (default)
<Icon name="home" size="lg" />    // 24px
<Icon name="home" size="xl" />    // 32px

// Custom sizes
<Icon name="home" size={28} />
```

### shadcn/ui Class Integration

```tsx
// Compatible with shadcn/ui sizing classes
<Icon name="home" className="h-4 w-4" />  // 16px
<Icon name="home" className="h-5 w-5" />  // 20px
<Icon name="home" className="h-6 w-6" />  // 24px
```

## 🔍 Icon Explorer

Launch the icon explorer to browse and copy icons:

```bash
cd packages/icons/explorer
pnpm dev
```

Visit `http://localhost:3001` to:
- 🔍 Search icons by name or tags
- 📋 Copy React component code
- 📱 Preview variants side-by-side
- 📂 Browse by categories
- 📥 Export icon packs

## 🏗️ Custom Icons

Add your own brand icons:

### 1. Add SVG to Custom Directory

```bash
# Add your custom SVG
packages/icons/src/custom/brand-logo.svg
```

### 2. Generate Custom Icon Component

```tsx
// packages/icons/src/custom/brand-logo.ts
export const BrandLogoSVG = `
<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
  <!-- Your brand SVG paths -->
  <path d="..." fill="currentColor"/>
</svg>
`;
```

### 3. Use Custom Icon

```tsx
<Icon name="brand-logo" variant="bulk" />
```

## 🔧 Build & Distribution

The build process generates multiple formats for different use cases:

```bash
# Complete build - generates all assets
pnpm run build

# Serve icon explorer  
pnpm run serve

# Watch mode for development
pnpm run dev
```

### Generated Distribution Structure

```
dist/
├── assets/                    # Static assets for consuming apps
│   ├── json/                 # JSON files (992 files) for dynamic loading
│   │   ├── metadata.json     # Icon metadata and search index
│   │   ├── home.json         # Individual icon data with all variants
│   │   └── ...
│   ├── svg/                  # Individual SVG files (2970 files)
│   │   ├── home-linear.svg   # Ready-to-use SVG assets
│   │   ├── home-outline.svg  # Each variant as separate file
│   │   └── ...
│   └── sprites/              # Optimized sprites and CSS
│       ├── icons.css         # Complete CSS sprite with classes
│       └── icons.svg         # SVG symbol definitions
├── react/                    # React framework support
│   ├── components/           # Tree-shakeable individual components (990 files)
│   │   ├── Home.js          # <Home variant="linear" />
│   │   ├── Home.d.ts        # TypeScript definitions
│   │   └── ...
│   └── index.js             # Generic <Icon name="home" /> component
```

## 📚 Available Icons

Current icon set includes:

### Core System Icons
`home`, `search`, `settings`, `menu`, `close`, `user`, `users`

### Navigation & Actions  
`arrow-right`, `arrow-left`, `arrow-up`, `arrow-down`, `plus`, `minus`, `edit`, `trash`, `copy`

### Communication
`mail`, `message`, `phone`, `video`, `bell`, `calendar`, `clock`

### Media & Files
`image`, `video-play`, `camera`, `file`, `folder`, `download`, `upload`

### Business & Commerce
`chart`, `analytics`, `money`, `shopping-cart`, `tag`, `receipt`

### Social & Engagement
`heart`, `star`, `bookmark`, `share`, `like`, `thumbs-up`

### Status & Feedback
`check`, `x`, `warning`, `info`, `success`, `danger`, `help`

*See the [Icon Explorer](http://localhost:3001) for the complete list*

## 🎯 Framework Support

### React (Primary)

```tsx
import { Icon } from '@c4/icons';
import { Home } from '@c4/icons/react';

<Icon name="home" variant="bulk" />
<Home variant="linear" size={24} />
```

### Vue (Planned)

```vue
<script setup>
import { Icon } from '@c4/icons/vue';
</script>

<template>
  <Icon name="home" variant="bulk" />
</template>
```

### Web Components (Planned)

```html
<script type="module">
  import '@c4/icons/web-components';
</script>

<c4-icon name="home" variant="bulk"></c4-icon>
```

## ⚙️ Configuration

Customize the icon system:

```tsx
// Configure enabled variants
const config = {
  enabledVariants: ['linear', 'outline', 'bulk'], // Exclude bold
  defaultVariant: 'linear',
  defaultSize: 20,
};
```

## � Next.js Integration

### App Router Setup

```tsx
// app/layout.tsx
import '@c4/icons/css'; // Optional: for CSS sprites

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

### Usage Examples

```tsx
// app/components/Navigation.tsx
import { Home, User, Settings } from '@c4/icons/react/components';

export function Navigation() {
  return (
    <nav className="flex gap-4">
      <Home variant="linear" className="h-5 w-5" />
      <User variant="outline" className="h-5 w-5" />  
      <Settings variant="bulk" className="h-5 w-5" />
    </nav>
  );
}

// app/components/DynamicIcon.tsx
import { Icon } from '@c4/icons/react';

export function DynamicIcon({ name }: { name: string }) {
  return <Icon name={name} variant="linear" className="h-4 w-4" />;
}

// With shadcn/ui Button
import { Button } from '@/components/ui/button';
import { Icon } from '@c4/icons/react';

<Button>
  <Icon name="download" className="mr-2 h-4 w-4" />
  Download
</Button>
```

## �🏃‍♂️ Performance

### Bundle Size Impact

```
Individual Icon: ~2KB
Typical Usage (20 icons): ~40KB  
Full Icon Library: ~2.8MB (not recommended)
Recommended: Use individual imports for optimal bundle size
```

### Tree-Shaking Optimization

```tsx
// ✅ Excellent - Only bundles specific icons (2KB each)
import { Home, User } from '@c4/icons/react/components';

// ✅ Good - Runtime icon loading (~15KB base + icons used)
import { Icon } from '@c4/icons/react';

// ❌ Avoid - Bundles entire library (~2.8MB)
import * as Icons from '@c4/icons/react/components';
```

## 🔄 Migration Guide

### From Lucide React

```tsx
// Before (Lucide)
import { Home, User } from 'lucide-react';
<Home size={24} />

// After (C4 Icons)  
import { Home, User } from '@c4/icons/react';
<Home size={24} variant="linear" />
```

### From React Icons

```tsx
// Before (React Icons)
import { FaHome } from 'react-icons/fa';
<FaHome size={24} />

// After (C4 Icons)
import { Home } from '@c4/icons/react';
<Home size={24} variant="bulk" />
```

## 🤝 Contributing

### Adding New Icons

1. Add icon name to `SELECTED_ICONS` in `scripts/build-icons.js`
2. Run `pnpm run build`
3. Test in Icon Explorer
4. Submit PR

### Custom Variants

1. Update `VARIANT_CONFIG` in `src/core/config.ts`
2. Modify SVG attributes
3. Rebuild components

## 📖 API Reference

### Icon Component Props

```tsx
interface IconProps {
  name: string;                    // Icon name
  variant?: 'linear' | 'outline' | 'bulk' | 'bold';
  size?: number | IconSize;        // Size in pixels or token
  className?: string;              // CSS classes
  color?: string;                  // Icon color
  onClick?: (e: MouseEvent) => void;
  'aria-label'?: string;          // Accessibility
  'data-testid'?: string;         // Testing
}
```

### IconButton Component

```tsx
interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'ghost' | 'outline';
}
```

## 📄 License

MIT License - See [LICENSE](./LICENSE) for details.

---

## 🔗 Related Packages

- [@c4/design-tokens](../design-tokens) - Design system tokens
- [@c4/reactui](../reactui) - React UI components with shadcn/ui
- [Iconsax](https://github.com/lusaxweb/iconsax) - Original icon library

---

**Built with ❤️ for the Component4 Design System**