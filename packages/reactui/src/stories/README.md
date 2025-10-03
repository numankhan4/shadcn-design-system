# 📚 Storybook Stories

This directory contains all Storybook stories organized by component architecture.

## 🏗️ Structure

### 📁 `/ui/` - Base UI Components
Stories for pure shadcn/ui components. These components should remain unchanged to allow easy CLI updates.

**Examples:**
- `Button.stories.tsx` - Basic button variants
- `Input.stories.tsx` - Form inputs
- `Card.stories.tsx` - Layout cards

**Guidelines:**
- ✅ Document all variants and props
- ✅ Show usage examples
- ❌ Don't add custom functionality stories here

### 📁 `/extended/` - Enhanced Components  
Stories for components that build upon base UI components with additional features.

**Examples:**
- `ExtendedButton.stories.tsx` - Button with loading/success states
- `LoadingButton.stories.tsx` - Auto-loading async button
- `AsyncButton.stories.tsx` - Advanced async operations

**Guidelines:**
- ✅ Show enhanced functionality
- ✅ Compare with base components
- ✅ Interactive demos

### 📁 `/composite/` - Complex Components
Stories for business logic components that combine multiple base/extended components.

**Examples:**
- `DataTable.stories.tsx` - Complete data table with sorting, filtering
- `FormBuilder.stories.tsx` - Dynamic form construction
- `Dashboard.stories.tsx` - Complete dashboard layouts

**Guidelines:**
- ✅ Real-world usage scenarios
- ✅ Complete feature demonstrations
- ✅ Integration examples

### 📁 `/examples/` - Usage Patterns
Stories that demonstrate best practices, patterns, and comparisons.

**Examples:**
- `ButtonExamples.stories.tsx` - When to use which button type
- `FormPatterns.stories.tsx` - Common form layouts
- `LayoutPatterns.stories.tsx` - Page layout examples

**Guidelines:**
- ✅ Decision guides
- ✅ Side-by-side comparisons  
- ✅ Best practice examples

## 🎯 Story Naming Convention

```typescript
// UI Components
title: 'UI Components/ComponentName'

// Extended Components  
title: 'Extended Components/ComponentName'

// Composite Components
title: 'Composite Components/ComponentName'

// Examples
title: 'Examples/Pattern Name'
```

## 📖 Writing Good Stories

### 1. **Comprehensive Coverage**
```typescript
export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-2">
      {variants.map(variant => 
        <Button key={variant} variant={variant}>
          {variant}
        </Button>
      )}
    </div>
  ),
  name: '🎨 All Variants'
}
```

### 2. **Interactive Demos**
```typescript
export const InteractiveDemo: Story = {
  render: () => {
    const [state, setState] = useState('idle')
    return (
      <AsyncButton 
        onAsyncClick={async () => {
          // Simulate async operation
        }}
      >
        Try Me!
      </AsyncButton>
    )
  },
  name: '🚀 Interactive Demo'
}
```

### 3. **Documentation**
```typescript
const meta: Meta<typeof Component> = {
  title: 'Category/ComponentName',
  component: Component,
  parameters: {
    docs: {
      description: {
        component: 'Clear description of what this component does and when to use it.'
      }
    }
  },
  tags: ['autodocs']
}
```

## 🚀 Benefits of This Structure

- **🔧 Maintainable**: Clear separation makes updates easy
- **📖 Discoverable**: Logical organization helps find components
- **🔄 Updatable**: shadcn CLI updates won't break extended components
- **📚 Educational**: Examples teach proper usage patterns
- **🎯 Scalable**: Structure grows with the design system

## 🔄 Adding New Stories

1. **Base Component**: Add to `/ui/` if it's a pure shadcn component
2. **Enhanced Component**: Add to `/extended/` if it builds on base components  
3. **Complex Component**: Add to `/composite/` if it combines multiple components
4. **Usage Pattern**: Add to `/examples/` if it demonstrates best practices

Remember: Keep base components unchanged, extend functionality in separate components!