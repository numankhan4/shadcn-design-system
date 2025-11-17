# Component Variants Development Guide

> 📖 **Complete guide for creating, modifying, and maintaining component variants in the C4 Design System**

## 🎯 Overview

Component variants are enhanced versions of base shadcn/ui components that provide additional features, improved UX, and extended functionality while maintaining full compatibility with the design system.

## 🚀 Quick Start

### Creating a New Component Variant

Use the CLI generator to create a new component variant:

```bash
cd packages/component-variants
npm run create-component
```

The CLI will guide you through:
1. Component name and variant type
2. Base shadcn components to extend
3. Component description
4. Automatic file generation

### Manual Setup

If you prefer manual setup, follow the [Manual Component Creation](#manual-component-creation) section.

## 📋 Component Variants Principles

### ✅ Core Principles

1. **Extend, Don't Replace**: Always build on top of existing shadcn components
2. **Maintain API Compatibility**: Keep the same props interface when possible
3. **Follow Naming Convention**: Use `ComponentPro`, `ComponentAsync`, etc.
4. **Provide Multiple Usage Patterns**: Support options-based, compositional, and atomic usage
5. **Export Atomic Components**: Always export enhanced sub-components (e.g., `ComponentTriggerPro`)
6. **Accessibility First**: Always include proper ARIA attributes and semantic HTML
7. **TypeScript Strict**: Full type safety with proper interfaces and discriminated unions
8. **Consistent Styling**: Use the same size variants and styling patterns
9. **Backward Compatibility**: Ensure existing usage patterns continue to work

### ✅ Required Features

Every component variant MUST include:

- **Multiple Usage Patterns**: Options-based, compositional, and atomic patterns
- **Atomic Components**: Enhanced sub-components with size variants (e.g., `ComponentTriggerPro`)
- **Error Handling**: `error` prop with proper validation states
- **Size Variants**: `size?: 'sm' | 'md' | 'lg'` prop using `sizeVariants` constant
- **Accessibility**: Proper ARIA attributes and semantic markup
- **TypeScript**: Complete type definitions with discriminated unions
- **Display Name**: Set `ComponentName.displayName` for all components
- **Usage Examples**: Code comments showing all three usage patterns
- **Storybook Stories**: Complete story coverage for all patterns
- **Proper Exports**: Export both main component and atomic sub-components

## 🏗️ Component Structure

### File Organization

```
packages/component-variants/
├── components/
│   └── [component-name]/
│       └── [component-name]-[variant].tsx
├── scripts/
│   └── create-component.js
└── docs/
    └── COMPONENT_GUIDELINES.md
```

### Component Template Structure

```tsx
import * as React from 'react';
import { 
  BaseComponent,
  BaseComponentTrigger,
  BaseComponentContent 
} from '@c4/reactui';

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

// Size variant styles
const sizeVariants = {
  sm: "h-8 px-2 text-xs",
  md: "h-9 px-3 text-sm", 
  lg: "h-11 px-4 text-base",
} as const;

// Enhanced atomic components with size variants
interface ComponentTriggerProProps 
  extends Omit<React.ComponentPropsWithoutRef<typeof BaseComponentTrigger>, 'size'> {
  size?: keyof typeof sizeVariants;
  error?: boolean;
}

const ComponentTriggerPro = React.forwardRef<
  React.ComponentRef<typeof BaseComponentTrigger>,
  ComponentTriggerProProps
>(({ className, size = 'md', error, ...props }, ref) => (
  <BaseComponentTrigger
    ref={ref}
    className={cn(
      sizeVariants[size],
      error && "border-destructive focus:ring-destructive",
      className
    )}
    aria-invalid={error}
    {...props}
  />
));
ComponentTriggerPro.displayName = "ComponentTriggerPro";

// Option interface for convenience
export interface ComponentOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

// High-level convenience component (options-based usage)
export interface ComponentProProps {
  options: ComponentOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  error?: string;
  size?: keyof typeof sizeVariants;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  children?: never; // Prevent children when using options prop
}

// Compositional interface (for atomic usage)
export interface ComponentProComposableProps 
  extends Omit<React.ComponentPropsWithoutRef<typeof BaseComponent>, 'children'> {
  error?: string;
  size?: keyof typeof sizeVariants;
  children: React.ReactNode;
  className?: string;
  options?: never; // Prevent options when using children
}

// Union type for both usage patterns  
type ComponentProAllProps = ComponentProProps | ComponentProComposableProps;

export const ComponentPro = React.forwardRef<
  HTMLButtonElement, 
  ComponentProAllProps
>((props, ref) => {
  const hasError = Boolean(props.error);
  
  // Options-based usage (convenience pattern)
  if ('options' in props && props.options) {
    const {
      options,
      value,
      onValueChange,
      placeholder = "Select an option...",
      error,
      size = 'md',
      disabled,
      required,
      className,
    } = props;

    return (
      <div className="w-full space-y-2">
        <BaseComponent
          value={value}
          onValueChange={onValueChange}
          disabled={disabled}
          required={required}
        >
          <ComponentTriggerPro
            ref={ref}
            size={size}
            error={hasError}
            className={className}
            aria-describedby={hasError ? 'component-error' : undefined}
          >
            {/* Component-specific content */}
          </ComponentTriggerPro>
          <BaseComponentContent>
            {/* Render options */}
          </BaseComponentContent>
        </BaseComponent>

        {hasError && (
          <p 
            id="component-error"
            className="text-destructive text-sm"
            role="alert"
            aria-live="polite"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
  
  // Compositional usage (atomic pattern)
  const {
    error,
    size = 'md',
    children,
    className,
    ...componentProps
  } = props as ComponentProComposableProps;

  return (
    <div className="w-full space-y-2">
      <BaseComponent {...componentProps}>
        {React.Children.map(children, (child) => {
          if (React.isValidElement(child) && child.type === ComponentTriggerPro) {
            const childProps = child.props as ComponentTriggerProProps;
            return (
              <ComponentTriggerPro
                {...childProps}
                ref={ref}
                size={size}
                error={hasError}
                aria-describedby={hasError ? 'component-error' : undefined}
              />
            );
          }
          return child;
        })}
      </BaseComponent>

      {hasError && (
        <p 
          id="component-error"
          className="text-destructive text-sm"
          role="alert"
          aria-live="polite"
        >
          {error}
        </p>
      )}
    </div>
  );
});

ComponentPro.displayName = "ComponentPro";

// Export the enhanced atomic components too
export { ComponentTriggerPro };

// Usage Examples:

// 1. Options-based pattern (convenience):
// <ComponentPro
//   options={[
//     { value: 'option1', label: 'Option 1', description: 'First option' },
//     { value: 'option2', label: 'Option 2', description: 'Second option' },
//   ]}
//   value={selectedValue}
//   onValueChange={setSelectedValue}
//   size="lg"
//   error="Please select an option"
// />

// 2. Atomic composition pattern (more flexible):
// <ComponentPro size="lg" error="Please select an option">
//   <ComponentTriggerPro>
//     {/* Component content */}
//   </ComponentTriggerPro>
//   <BaseComponentContent>
//     {/* Additional content */}
//   </BaseComponentContent>
// </ComponentPro>

// 3. Direct atomic components (maximum flexibility):
// <BaseComponent>
//   <ComponentTriggerPro size="lg" error={hasError}>
//     {/* Component content */}
//   </ComponentTriggerPro>
//   <BaseComponentContent>
//     {/* Content */}
//   </BaseComponentContent>
// </BaseComponent>
```

## 📝 Manual Component Creation

### 1. Create Component File

```bash
# Create component directory
mkdir -p components/[component-name]

# Create component file
touch components/[component-name]/[component-name]-[variant].tsx
```

### 2. Implement Component

Follow the [Component Template Structure](#component-template-structure) above.

### 3. Create Storybook Story

```bash
# Create story directory in reactui package
mkdir -p ../reactui/src/stories/Components/Variants/[component-name]

# Create story file
touch ../reactui/src/stories/Components/Variants/[component-name]/[ComponentVariant].stories.tsx
```

### 4. Story Template

```tsx
import type { Meta, StoryObj } from '@storybook/react';
import { ComponentPro } from '../../../../components/variants/[component-name]/[component-name]-pro';

const meta: Meta<typeof ComponentPro> = {
  title: 'Variants/ComponentPro',
  component: ComponentPro,
  parameters: {
    docs: {
      description: {
        component: 'Enhanced component with additional features'
      }
    }
  },
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg']
    },
    error: {
      control: { type: 'text' }
    }
  }
};

export default meta;
type Story = StoryObj<typeof ComponentPro>;

export const Default: Story = {
  args: {}
};

export const WithError: Story = {
  args: {
    error: 'This is an error message'
  }
};

export const Small: Story = {
  args: {
    size: 'sm'
  }
};

export const Large: Story = {
  args: {
    size: 'lg'
  }
};
```

## 🔄 Modifying Existing Components

### Safe Modification Guidelines

1. **Check Dependencies**: Search for component usage across the codebase
2. **Maintain Backwards Compatibility**: Don't remove or change existing props
3. **Add New Features Progressively**: Use optional props with sensible defaults
4. **Update Stories**: Ensure all new features are demonstrated
5. **Test Thoroughly**: Test in Storybook and real applications

### Finding Component Usage

```bash
# Search for component usage
grep -r "ComponentPro" packages/reactui/src/
grep -r "component-name-pro" packages/reactui/src/
```

### Adding New Props

```tsx
export interface ComponentProProps {
  // Existing props...
  
  /** New optional feature */
  newFeature?: boolean;
  /** New configuration */
  config?: ConfigType;
}

export const ComponentPro = React.forwardRef<HTMLElement, ComponentProProps>(
  (props, ref) => {
    const {
      newFeature = false,
      config,
      // existing props...
    } = props;
    
    // Implementation with backwards compatibility
  }
);
```

## 🧪 Testing & Quality Assurance

### Before Committing

1. **Build Check**: Run `pnpm run build` in component-variants
2. **Type Check**: Ensure no TypeScript errors
3. **Storybook Test**: Verify stories render correctly
4. **Accessibility Test**: Check with screen readers
5. **Visual Test**: Test all size variants and states

### Testing Checklist

- [ ] Component builds without errors
- [ ] All props are properly typed
- [ ] Stories cover all use cases
- [ ] Accessibility attributes are present
- [ ] Error states work correctly
- [ ] Size variants render properly
- [ ] Responsive behavior is correct
- [ ] Dark mode compatibility

## 📚 Component Variant Types

### Current Variants

1. **Pro Variants**: Enhanced functionality (`ComponentPro`)
   - Additional features
   - Better UX
   - Enhanced accessibility

2. **Async Variants**: Asynchronous operations (`ComponentAsync`)
   - Loading states
   - Error handling
   - Promise-based interactions

### Future Variant Ideas

- **Lite Variants**: Simplified versions
- **Max Variants**: Feature-rich versions
- **Mobile Variants**: Touch-optimized versions

## 🔧 Development Tools

### Available Scripts

```bash
# Create new component
npm run create-component

# Build registry
npm run build

# Validate components
npm run validate

# Watch for changes
npm run dev
```

### VSCode Extensions

Recommended extensions for development:
- TypeScript React code snippets
- Tailwind CSS IntelliSense
- Auto Rename Tag
- Bracket Pair Colorizer

## 📖 Best Practices

### Do's ✅

- Always extend base shadcn components
- Use consistent naming conventions
- Include comprehensive TypeScript types
- Add proper accessibility attributes
- Write descriptive prop documentation
- Include usage examples
- Test all variants and states
- Follow the existing code style

### Don'ts ❌

- Don't create components from scratch without base components
- Don't break backwards compatibility
- Don't skip accessibility features
- Don't ignore TypeScript errors
- Don't forget to update stories
- Don't use hardcoded values instead of props
- Don't skip error handling

## 🚀 Deployment

### Publishing Process

1. **Create Component**: Use CLI or manual process
2. **Implement & Test**: Complete implementation with stories
3. **Build Registry**: Run `pnpm run build` to update registry.json
4. **Test Integration**: Test in consuming applications
5. **Update Documentation**: Update any relevant docs
6. **Version Bump**: Update version in package.json
7. **Publish**: Publish to npm registry

### Version Guidelines

- **Patch**: Bug fixes, small improvements
- **Minor**: New components, new features
- **Major**: Breaking changes, API changes

## 🆘 Troubleshooting

### Common Issues

**TypeScript Errors**
```bash
# Check for type issues
npx tsc --noEmit
```

**Import Issues**
```bash
# Verify exports in package.json
# Check component-variants index.ts
```

**Storybook Issues**
```bash
# Clear Storybook cache
rm -rf node_modules/.cache/storybook
```

### Getting Help

1. Check existing components for examples
2. Review this documentation
3. Search codebase for similar patterns
4. Ask team members for guidance
5. Create detailed issue with reproduction steps

## 📋 Component Checklist

Use this checklist when creating or modifying components:

- [ ] Component extends base shadcn component
- [ ] Follows naming convention (ComponentPro, etc.)
- [ ] Includes proper TypeScript types
- [ ] Has error handling with `error` prop
- [ ] Includes size variants (sm/md/lg)
- [ ] Has proper accessibility attributes
- [ ] Includes displayName
- [ ] Has usage examples in comments
- [ ] Has comprehensive Storybook stories
- [ ] Builds without errors
- [ ] Tests pass
- [ ] Documentation is updated

---

> 💡 **Remember**: The goal is to create consistent, accessible, and maintainable component variants that enhance the developer experience while maintaining design system integrity.