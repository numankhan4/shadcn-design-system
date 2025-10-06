# C4 Icons Package - Update Workflow

## Overview

This package maintains the exact same structure as the upstream Iconsax repository while allowing for custom brand icons and multi-framework compatibility. The hybrid system ensures you can pull updates from Iconsax without conflicts while maintaining your custom icons.

## Structure

```
packages/icons/
├── iconsax/                    # Exact copy of upstream Iconsax structure
│   ├── Linear/
│   │   ├── Archive/
│   │   ├── Arrow/
│   │   └── [other categories]/
│   ├── Outline/
│   ├── Bulk/
│   ├── Bold/
│   └── meta-data.json
├── custom-icons/              # Your custom icons in same structure
│   ├── Linear/
│   │   └── Brand/
│   │       └── c4-logo.svg
│   ├── Outline/
│   ├── Bulk/
│   ├── Bold/
│   └── meta-data.json
├── iconsax-upstream/          # Git submodule pointing to upstream
└── src/icons/                 # Generated merged icons (build output)
```

## Updating from Upstream Iconsax

### Method 1: Automated Sync (Recommended)

```bash
# Pull latest from upstream and rebuild
pnpm sync
```

This command:
1. Updates the Git submodule to latest Iconsax
2. Syncs the icons to `/iconsax/` folder
3. Rebuilds the merged icon set

### Method 2: Manual Sync

```bash
# Update the submodule
git submodule update --remote

# Rebuild the icons
pnpm build
```

## Adding Custom Icons

### 1. Create SVG Files

Add your custom icons in the same variant structure:

```
custom-icons/
├── Linear/Brand/your-icon.svg
├── Outline/Brand/your-icon.svg  
├── Bulk/Brand/your-icon.svg
└── Bold/Brand/your-icon.svg
```

### 2. Update Custom Metadata

Edit `custom-icons/meta-data.json`:

```json
{
  "variants": ["Bold", "Bulk", "Linear", "Outline"],
  "categories": [
    {
      "name": "Brand", 
      "icons": ["YourIcon", "C4Logo"]
    }
  ]
}
```

### 3. SVG Guidelines for shadcn/ui Compatibility

```xml
<!-- ✅ Good: Use currentColor for theming -->
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
  <path stroke="currentColor" stroke-width="1.5" d="..."/>
</svg>

<!-- ❌ Avoid: Fixed colors -->
<path stroke="#000000" fill="#ff0000" d="..."/>
```

### 4. Rebuild

```bash
pnpm build
```

Your custom icons will be prefixed with `custom-` to avoid conflicts.

## Framework Usage

### React (shadcn/ui compatible)

```tsx
import { Icon, IconButton } from '@c4/icons/react';

// Iconsax icon
<Icon name="home" variant="linear" size="sm" />

// Custom icon  
<Icon name="custom-c4logo" variant="outline" />

// With shadcn/ui Button
<IconButton icon="settings" variant="bulk" size="lg" />
```

### Vue (planned)

```vue
<script setup>
import { Icon } from '@c4/icons/vue';
</script>

<template>
  <Icon name="home" variant="linear" />
</template>
```

### Web Components (planned)

```html
<c4-icon name="home" variant="linear"></c4-icon>
```

## Build Scripts

- `pnpm build` - Full build (icons + frameworks)
- `pnpm build:icons` - Hybrid icon build only
- `pnpm build:frameworks` - Framework components only
- `pnpm sync` - Update from upstream + rebuild
- `pnpm build:legacy` - Fallback to simple build

## Icon Naming Convention

### Iconsax Icons
- Original: `Home` → Generated: `home`
- Original: `ArrowLeft` → Generated: `arrowleft`

### Custom Icons  
- Original: `C4Logo` → Generated: `custom-c4logo`
- Original: `BrandIcon` → Generated: `custom-brandicon`

## Categories

### Iconsax Categories
- `archive`, `arrow`, `business`, `call`, etc.

### Custom Categories
- `custom-brand`, `custom-system`, etc.

## Variant Styles

- **Linear**: Thin stroke outlines (1.5px)
- **Outline**: Medium stroke outlines (2px) 
- **Bulk**: Filled backgrounds with outlined foregrounds
- **Bold**: Thick stroke outlines (3px)

*Note: Broken and TwoTone variants are excluded as requested.*

## Icon Explorer

The Icon Explorer app provides a searchable interface for all icons:

```bash
cd explorer
pnpm dev
```

Features:
- Search by name or tags
- Filter by category  
- Filter by variant
- Copy JSX/Vue/HTML code
- Preview all variants

## Troubleshooting

### Build Issues
1. Ensure Git submodule is initialized: `git submodule init`
2. Check that upstream icons exist: `ls iconsax-upstream/icons/`
3. Verify custom icon structure matches variants

### Missing Icons
1. Check if icon exists in upstream: `ls iconsax-upstream/icons/Linear/`
2. Verify icon name in `meta-data.json`
3. Rebuild: `pnpm build`

### shadcn/ui Compatibility
- All icons use `currentColor` for theming
- Size tokens: `xs`, `sm`, `md`, `lg`, `xl`
- Compatible with `className` prop for Tailwind CSS

## Best Practices

1. **Always use the sync command** for updates to avoid manual conflicts
2. **Prefix custom icons** with meaningful namespaces (brand, system, etc.)
3. **Test all variants** when adding custom icons
4. **Use semantic tags** for better searchability
5. **Follow shadcn/ui patterns** for consistency

## Migration from Old System

If you have existing icons in the old JSON format:

1. Convert to SVG files in the new structure
2. Update metadata format
3. Run hybrid build
4. Update import paths in components