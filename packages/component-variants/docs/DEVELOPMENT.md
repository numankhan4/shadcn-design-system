# Development Guide for Component Variants

## Overview

This guide covers how to develop, test, and maintain component variants for the C4 design system.

## Architecture

### Package Structure
```
packages/
├── reactui/                    # Core design system
├── component-variants/         # Installable variants
└── cli/                       # Installation tool
```

### Workflow

1. **Core Development**: Develop base components in `reactui`
2. **Variant Creation**: Create enhanced versions in `component-variants`
3. **Documentation**: Demonstrate variants in Storybook (but don't bundle them)
4. **Distribution**: Publish variants as installable components

## Creating New Variants

### 1. Create Component File

```bash
# Navigate to variants package
cd packages/component-variants

# Create new component
mkdir -p components/button
touch components/button/button-with-icon.tsx
```

### 2. Component Template

```tsx
import React from 'react';
import { Button } from '@c4/reactui';
import { cn } from '@c4/reactui/lib/utils';
import { LucideIcon } from '@c4/shad-icons';

export interface ButtonWithIconProps {
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  children: React.ReactNode;
  // ... extend from Button props
}

export const ButtonWithIcon: React.FC<ButtonWithIconProps> = ({
  icon: Icon,
  iconPosition = 'left',
  children,
  className,
  ...props
}) => {
  return (
    <Button className={cn('flex items-center gap-2', className)} {...props}>
      {Icon && iconPosition === 'left' && <Icon className="h-4 w-4" />}
      {children}
      {Icon && iconPosition === 'right' && <Icon className="h-4 w-4" />}
    </Button>
  );
};
```

### 3. Update Registry

Add entry to `registry.json`:

```json
{
  "button-with-icon": {
    "name": "button-with-icon",
    "description": "Button component with configurable icon placement",
    "type": "components:ui",
    "dependencies": ["@c4/reactui"],
    "files": [
      {
        "name": "button-with-icon.tsx",
        "content": ""
      }
    ],
    "meta": {
      "importMap": {
        "@c4/reactui": ["Button"],
        "lucide-react": ["LucideIcon"]
      }
    }
  }
}
```

### 4. Build Registry

```bash
npm run build
```

### 5. Sync to Storybook

```bash
npm run sync:storybook
```

## Testing Variants

### Local Testing

```bash
# In a test project
npx @c4/cli add button-with-icon

# Verify the component was installed correctly
```

### Storybook Testing

1. Variants are automatically synced to Storybook for documentation
2. Stories are generated in `reactui/src/stories/Components/Variants/`
3. Use Storybook to test visual appearance and behavior

## Best Practices

### Component Design

1. **Composition over Inheritance**: Always compose existing core components
2. **Prop Forwarding**: Forward all props to the underlying component
3. **TypeScript**: Use strict typing with proper interfaces
4. **Accessibility**: Maintain ARIA attributes and keyboard navigation

### Code Quality

```tsx
// ✅ Good - Composes core components
export const AlertWithAvatar = ({ ...props }) => {
  return (
    <Alert>
      <Avatar />
      <AlertTitle />
    </Alert>
  );
};

// ❌ Bad - Reimplements functionality
export const AlertWithAvatar = ({ ...props }) => {
  return (
    <div className="border rounded-lg">
      {/* Custom implementation */}
    </div>
  );
};
```

### Dependencies

- **Required**: Only depend on `@c4/reactui` and `lucide-react`
- **Peer Dependencies**: React, TypeScript utilities
- **No Additional**: Avoid adding extra dependencies

## Performance Guidelines

### Bundle Impact

- Variants are **never** included in core bundle
- Each variant is installed individually
- Tree-shaking works naturally
- No performance impact on core package

### File Size

- Keep variants focused and small
- Split complex variants into multiple components
- Use dynamic imports for heavy dependencies

## Documentation

### Component Documentation

Each variant should include:

```tsx
/**
 * Alert with user avatar for personalized notifications
 * 
 * @example
 * ```tsx
 * <AlertWithAvatar
 *   title="New message"
 *   description="You have a new message from John"
 *   avatarSrc="/john.jpg"
 *   avatarFallback="JD"
 * />
 * ```
 */
```

### Storybook Stories

- Include installation instructions
- Show multiple use cases
- Document props thoroughly
- Provide interactive examples

## Publishing

### Automated Publishing

```bash
# Build and test
npm run build
npm run validate

# Publish variants package
npm publish

# Publish CLI tool
cd ../cli
npm run build
npm publish
```

### Version Management

- Variants package can be versioned independently
- CLI tool should be compatible with multiple variant versions
- Core package maintains its own versioning

## Troubleshooting

### Common Issues

1. **Import Errors**: Check path aliases in consumer projects
2. **Style Conflicts**: Ensure Tailwind classes are properly configured
3. **TypeScript Errors**: Verify peer dependency versions

### Debugging

```bash
# Test variant installation
npx @c4/cli add component-name --dry-run

# Validate registry
npm run validate

# Check component builds
npm run build
```