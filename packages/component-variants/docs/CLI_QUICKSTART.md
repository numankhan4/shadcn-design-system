# Component CLI Quick Start

## Installation & Setup

```powershell
# Navigate to component-variants package
cd packages/component-variants

# Install dependencies (if needed)
pnpm install

# Run the component generator
pnpm generate
```

## Quick Examples

### Generate a Simple Component (Checkbox)

```powershell
pnpm generate
# Select: checkbox
# Select: Simple pattern
# Enter variant name: pro
```

**Generated**: `components/checkbox/checkbox-pro.tsx`

```tsx
<CheckboxPro 
  label="I agree to the terms" 
  size="lg" 
  error="This field is required" 
/>
```

### Generate a Composite Component (Select)

```powershell
pnpm generate
# Select: select
# Select: Composite pattern  
# Enter variant name: pro
```

**Generated**: `components/select/select-pro.tsx`

```tsx
// Convenience usage
<SelectPro
  options={options}
  value={value}
  onValueChange={setValue}
/>

// Compositional usage
<SelectPro>
  <SelectTriggerPro>Choose...</SelectTriggerPro>
  <SelectContentPro>
    <SelectItemPro value="1">Option 1</SelectItemPro>
  </SelectContentPro>
</SelectPro>
```

### Generate a Wrapper Component (Card)

```powershell
pnpm generate
# Select: card
# Select: Wrapper pattern
# Enter variant name: pro
```

**Generated**: `components/card/card-pro.tsx`

```tsx
<CardPro size="lg" error="Invalid content">
  <h3>Card Title</h3>
  <p>Card content here</p>
</CardPro>
```

## Pattern Selection Guide

| Component Type | Recommended Pattern | Examples |
|---------------|---------------------|-----------|
| Form Controls | Simple | Button, Input, Checkbox, Switch |
| Multi-Part Components | Composite | Select, Dialog, Command, Dropdown |
| Containers | Wrapper | Card, Alert, Container, Section |

## What Gets Generated

### All Components Include:
- ✅ TypeScript interfaces with proper typing
- ✅ Size variants (`sm`, `md`, `lg`) 
- ✅ Error handling with `error` prop
- ✅ Accessibility attributes
- ✅ Usage examples in comments
- ✅ Storybook story template
- ✅ Proper ref forwarding

### Pattern-Specific Features:

**Simple Pattern**:
- Single enhanced component
- Component-specific props

**Composite Pattern**:
- Enhanced atomic sub-components
- Convenience + compositional usage
- Multiple interface options

**Wrapper Pattern**:
- Children content support
- Container-appropriate sizing

## CLI Features

- **🔍 Auto-Detection**: Automatically suggests pattern based on component type
- **📚 shadcn Integration**: Works with existing shadcn/ui components
- **⚡ Interactive**: Step-by-step prompts with validation
- **🎯 Smart Templates**: Different templates for different component patterns
- **📖 Documentation**: Generated components include usage examples

## Tips & Best Practices

### 1. Choose Component Names Carefully
```powershell
# Good: Use existing shadcn component names
select, dialog, button, input, checkbox

# Avoid: Custom names that don't match shadcn
my-select, custom-dialog, special-button
```

### 2. Pattern Selection
- **Simple**: For straightforward component enhancement
- **Composite**: For components with multiple parts (Trigger, Content, etc.)
- **Wrapper**: For container-like components

### 3. Customization After Generation
```tsx
// Customize size variants for your needs
const sizeVariants = cva("base-styles", {
  variants: {
    size: {
      sm: "h-8 px-2 text-xs",    // Adjust these
      md: "h-9 px-3 text-sm",    // to match your
      lg: "h-11 px-4 text-base", // design system
    },
  },
  defaultVariants: { size: "md" },
});
```

### 4. Error Handling
All components include error prop:
```tsx
<ComponentPro 
  error="This field is required"  // Shows error state
/>
```

### 5. Testing Generated Components
```tsx
// Test in your demo app
import { CheckboxPro } from '@c4/reactui/components/checkbox/checkbox-pro';

<CheckboxPro label="Test checkbox" size="lg" />
```

## Common Workflows

### 1. Enhance Existing Form Component
```powershell
pnpm generate
# → select existing component (input, button, etc.)
# → choose Simple pattern  
# → variant: pro
# → customize generated component as needed
```

### 2. Create Complex Multi-Part Component  
```powershell
pnpm generate
# → select multi-part component (select, dialog, etc.)
# → choose Composite pattern
# → variant: pro
# → test both convenience and compositional usage
```

### 3. Build Custom Container
```powershell
pnpm generate  
# → select container component (card, alert, etc.)
# → choose Wrapper pattern
# → variant: pro
# → customize for your content needs
```

## Troubleshooting

### TypeScript Errors
- **Problem**: `Property 'size' does not exist`
- **Solution**: Check that base component import is correct in generated file

### Import Errors  
- **Problem**: `Cannot resolve module '@/components/ui/component'`
- **Solution**: Verify shadcn component exists in your project

### Build Errors
- **Problem**: `Module not found`
- **Solution**: Run `pnpm build` to update component registry

## Next Steps

1. **Test Generated Component**: Import and test in your demo app
2. **Customize Styling**: Adjust size variants and styling to match design system
3. **Add Component-Specific Props**: Extend interface with features unique to your component
4. **Update Stories**: Customize the generated Storybook story
5. **Document Usage**: Update component comments with real usage examples

For detailed pattern information, see [COMPONENT_PATTERNS.md](./COMPONENT_PATTERNS.md).