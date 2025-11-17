# Component Patterns Guide

## Overview

The Component Variants CLI generates different patterns based on the type of component you're creating. Each pattern follows specific conventions and provides appropriate templates.

## Pattern Types

### 1. Simple Pattern

**Best for**: Single components that enhance existing shadcn components with additional features.

**Examples**: Button, Input, Badge, Checkbox, Switch

**Generated Structure**:
```tsx
export interface ComponentProProps extends ... {
  error?: string;
  size?: 'sm' | 'md' | 'lg';
  // component-specific props
}

export const ComponentPro = React.forwardRef<...>(...);
```

**Usage Patterns**:
```tsx
// Basic usage
<ComponentPro />

// With size and error
<ComponentPro size="lg" error="Required field" />

// Component-specific props
<CheckboxPro label="Accept terms" />
```

### 2. Composite Pattern

**Best for**: Components that consist of multiple related sub-components that work together.

**Examples**: Select, Dialog, Accordion, Dropdown, Command

**Generated Structure**:
```tsx
// Enhanced atomic components
const ComponentTriggerPro = React.forwardRef<...>(...);
const ComponentContentPro = React.forwardRef<...>(...);

// Main component with convenience and compositional interfaces
export const ComponentPro = React.forwardRef<...>(...);

// Export atomic components
export { ComponentTriggerPro, ComponentContentPro };
```

**Usage Patterns**:
```tsx
// Convenience pattern
<DialogPro 
  title="Confirmation" 
  description="Are you sure?"
  open={isOpen}
  onOpenChange={setIsOpen}
/>

// Compositional pattern (shadcn-style)
<DialogPro>
  <DialogProTrigger>Open</DialogProTrigger>
  <DialogProContent>
    <DialogProHeader>
      <DialogProTitle>Title</DialogProTitle>
    </DialogProHeader>
  </DialogProContent>
</DialogPro>

// Direct atomic components
<Dialog>
  <DialogProTrigger size="lg">Open</DialogProTrigger>
  <DialogProContent size="lg">...</DialogProContent>
</Dialog>
```

### 3. Wrapper Pattern

**Best for**: Container components that wrap and enhance child content.

**Examples**: Card, Alert, Container, Section

**Generated Structure**:
```tsx
export interface ComponentProProps extends ... {
  error?: string;
  size?: 'sm' | 'md' | 'lg';
  children?: React.ReactNode;
  // component-specific props
}

export const ComponentPro = React.forwardRef<...>(...);
```

**Usage Patterns**:
```tsx
// Basic wrapper
<CardPro>
  <h3>Title</h3>
  <p>Content</p>
</CardPro>

// With size and error
<CardPro size="lg" error="Invalid content">
  <CustomContent />
</CardPro>
```

## Component Features

### Standard Features (All Patterns)

All generated components include:

- **Error Handling**: `error` prop with proper validation states
- **Size Variants**: `size` prop with `sm`, `md`, `lg` options
- **Accessibility**: Proper ARIA attributes and semantic markup
- **TypeScript**: Complete type definitions with proper interfaces
- **Display Name**: Set for debugging and dev tools
- **Usage Examples**: Comprehensive code comments

### Pattern-Specific Features

#### Simple Pattern
- Direct component enhancement
- Component-specific props (e.g., `label` for CheckboxPro)
- Straightforward interface extension

#### Composite Pattern  
- Enhanced atomic sub-components with size variants
- Multiple usage patterns (convenience + compositional)
- Discriminated union types for different usage modes
- Automatic prop inheritance for atomic components

#### Wrapper Pattern
- Children content support
- Container-appropriate size variants
- Flexible content handling

## Component Examples

### CheckboxPro (Simple Pattern)

```tsx
interface CheckboxProProps extends ... {
  error?: string;
  size?: 'sm' | 'md' | 'lg';
  label?: string; // Component-specific
}

// Usage
<CheckboxPro 
  label="Accept terms and conditions"
  size="lg"
  error="This field is required"
/>
```

### SelectPro (Composite Pattern)

```tsx
// Options-based (convenience)
<SelectPro
  options={[
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' }
  ]}
  value={selectedValue}
  onValueChange={setSelectedValue}
/>

// Compositional (flexible)  
<SelectPro>
  <SelectTriggerPro>Choose option</SelectTriggerPro>
  <SelectContentPro>
    <SelectItemPro value="option1">Option 1</SelectItemPro>
    <SelectItemPro value="option2">Option 2</SelectItemPro>
  </SelectContentPro>
</SelectPro>
```

## Best Practices

### Choosing the Right Pattern

1. **Use Simple** when enhancing a single component
2. **Use Composite** when working with shadcn components that have multiple parts
3. **Use Wrapper** when creating container/layout components

### Development Guidelines

1. **Start with Generated Template**: The CLI provides working code as a starting point
2. **Customize Size Variants**: Adjust the `sizeVariants` object for your component's needs
3. **Add Component-Specific Props**: Extend the interface with props unique to your component
4. **Update Usage Examples**: Modify the comments to show real usage scenarios
5. **Test All Patterns**: For composite components, ensure all usage patterns work correctly

### Size Variant Guidelines

Different component types need different size approaches:

```tsx
// Form controls (input-like)
const sizeVariants = {
  sm: "h-8 px-2 text-xs",
  md: "h-9 px-3 text-sm", 
  lg: "h-11 px-4 text-base",
};

// Checkboxes/radios
const sizeVariants = {
  sm: "h-3 w-3",
  md: "h-4 w-4",
  lg: "h-5 w-5", 
};

// Containers/wrappers
const sizeVariants = {
  sm: "p-2 text-xs",
  md: "p-3 text-sm",
  lg: "p-4 text-base",
};
```

## Component Architecture

### File Organization

```
packages/component-variants/
├── components/
│   └── [component-name]/
│       └── [component-name]-[variant].tsx
└── docs/
    ├── CLI_USAGE.md
    ├── COMPONENT_GUIDELINES.md
    └── COMPONENT_PATTERNS.md (this file)
```

### Naming Conventions

- **Component Names**: PascalCase (e.g., `ButtonPro`, `SelectPro`)
- **File Names**: kebab-case (e.g., `button-pro.tsx`, `select-pro.tsx`)
- **Folder Names**: kebab-case (e.g., `button/`, `select/`)
- **Atomic Components**: `ComponentPartPro` (e.g., `SelectTriggerPro`, `DialogContentPro`)

### TypeScript Patterns

```tsx
// Standard interface pattern
interface ComponentProProps 
  extends Omit<React.ComponentPropsWithoutRef<typeof BaseComponent>, 'size'> {
  error?: string;
  size?: keyof typeof sizeVariants;
  // ... component-specific props
}

// Standard component pattern
export const ComponentPro = React.forwardRef<
  React.ComponentRef<typeof BaseComponent>,
  ComponentProProps
>((props, ref) => {
  // Implementation
});

ComponentPro.displayName = "ComponentPro";
```

This pattern ensures consistent TypeScript support, proper ref forwarding, and clear component identification in dev tools.