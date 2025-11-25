# Component Variants CLI Tool

## Overview

The Component Variants CLI tool provides an interactive way to create new component variants that follow the C4 Design System standards and conventions. It supports three different component patterns and generates TypeScript-compliant code with complete Storybook stories.

## Features

- 🎯 **Pattern-Based Generation**: Choose from Simple, Composite, or Wrapper patterns
- ✅ **TypeScript Compliant**: Generates error-free TypeScript code with proper interfaces
- 🎨 **Size Variants**: Built-in support for sm/md/lg size variants
- ♿ **Accessibility Ready**: Includes proper ARIA attributes and semantic markup
- 📚 **Storybook Integration**: Complete story templates for all usage patterns
- 🛠️ **Atomic Components**: Enhanced sub-components with Pro variants

## Usage

### Quick Start

```bash
cd packages/component-variants
npm run create-component
```

### Interactive Prompts

The CLI will guide you through:

1. **Component Name** - The name of your component (e.g., "button", "input", "dialog")
2. **Variant Name** - The variant type (e.g., "pro", "async", "advanced")
3. **Component Description** - Brief description for documentation
4. **Component Pattern** - Choose from:
   - **Simple** - Single components (Button, Input, Badge)
   - **Composite** - Multiple related components (Select, Dialog, Accordion)
   - **Wrapper** - Container components (Card, Alert)
5. **Base Components** - shadcn components to import and extend

### Generated Files

The CLI creates:

1. **Component File**: `components/[component-name]/[component-name]-[variant].tsx`
2. **Story File**: `../reactui/src/stories/Components/Variants/[component-name]/[ComponentVariant].stories.tsx`

### Example Output

```bash
$ npm run create-component

🎨 Component Variants Generator
==============================

✨ What is the name of your component? (e.g., DataTable, SearchInput): SearchInput
✨ What variant are you creating?
   1) Pro - Enhanced functionality
   2) Async - Asynchronous operations  
   3) Custom - Custom variant name
   Choose (1-3): 1
✨ Enter a brief description: Enhanced search input with autocomplete and validation
✨ Which base shadcn components will you extend? (comma-separated): Input, Popover

✅ Files created:
   📁 components/search-input/search-input-pro.tsx
   📁 ../reactui/src/stories/Components/Variants/search-input/SearchInputPro.stories.tsx

🚀 Next steps:
   1. Implement your component logic in the generated file
   2. Customize the Storybook stories
   3. Run 'npm run build' to update the registry
   4. Test your component in Storybook

📚 See docs/COMPONENT_GUIDELINES.md for detailed development guidelines
```

## Generated Templates

### Component Template Features

The generated component includes:

- ✅ TypeScript interfaces with proper prop types
- ✅ Size variants (sm, md, lg)
- ✅ Error handling with `error` prop
- ✅ Accessibility attributes (ARIA)
- ✅ Responsive design classes
- ✅ ForwardRef implementation
- ✅ Display name setting
- ✅ Usage examples in comments
- ✅ Self-contained utilities (cn function)

### Story Template Features

The generated Storybook story includes:

- ✅ Complete Meta configuration
- ✅ Component description for docs
- ✅ Interactive controls for all props
- ✅ Default story
- ✅ Error state story
- ✅ Size variant stories
- ✅ Proper TypeScript types

## Customization

### Modifying Templates

Templates are embedded in `scripts/create-component.js`. To modify:

1. Edit the `generateComponentTemplate()` function for component structure
2. Edit the `generateStoryTemplate()` function for Storybook stories
3. Adjust prompts in the main CLI flow

### Adding New Variant Types

To add new variant types:

```javascript
// In create-component.js, update the variants array:
const variants = [
  { name: 'Pro', suffix: 'pro', description: 'Enhanced functionality' },
  { name: 'Async', suffix: 'async', description: 'Asynchronous operations' },
  { name: 'Lite', suffix: 'lite', description: 'Simplified version' },  // New variant
  { name: 'Custom', suffix: 'custom', description: 'Custom variant name' }
];
```

## File Naming Conventions

The CLI follows these conventions:

- **Component Files**: `kebab-case` (e.g., `search-input-pro.tsx`)
- **Component Names**: `PascalCase` (e.g., `SearchInputPro`)
- **Story Files**: `PascalCase` (e.g., `SearchInputPro.stories.tsx`)
- **Directories**: `kebab-case` (e.g., `search-input/`)

## Integration with Build Process

After creating components:

1. **Update Registry**: Run `npm run build` to add to registry.json
2. **Test Stories**: Components automatically appear in Storybook
3. **Type Check**: Ensure TypeScript compilation passes
4. **Validate**: Run `npm run validate` to check component standards

## Best Practices

### Before Creating Components

1. Check if a similar component already exists
2. Review existing components for patterns
3. Read `docs/COMPONENT_GUIDELINES.md`
4. Plan the API and props structure

### After Using CLI

1. Implement the actual component logic (template is a starting point)
2. Add comprehensive stories for all use cases
3. Test accessibility with screen readers
4. Test responsive behavior
5. Add proper TypeScript documentation

### Component Design

- **Start Simple**: Begin with basic functionality, add features incrementally
- **Follow Patterns**: Use existing components as reference
- **Test Early**: Test in Storybook as you develop
- **Document Well**: Add JSDoc comments for all props

## Troubleshooting

### Common Issues

#### "Component already exists"

- The CLI checks for existing files and prevents overwrites
- Remove or rename existing files if intentional

#### "Base component not found"

- Verify the base component exists in `@c4/reactui`
- Check spelling and capitalization

#### "Story creation failed"

- Ensure the reactui package path is correct
- Check file permissions for writing

### Manual Fixes

If the CLI fails, you can manually create files using the templates in `docs/COMPONENT_GUIDELINES.md`.

## Contributing

To improve the CLI tool:

1. Test with various component types
2. Report bugs or suggest enhancements
3. Update templates based on new patterns
4. Add more validation and error handling

## example prompt to update the component:
Please update the Label Pro component with the following enhancements:

- Required Indicator (*) Support
- Add configurable support for one or more * symbols.
- The * should be fully configurable (count, color, position).
- Alignment & Spacing
- Allow adjusting the gap between the label text and the required indicator.
- Provide alignment options so the * can be placed at the start or end of the label.
- Ensure all spacing and alignment follow TailwindCSS and shadcn/ui principles.
- Styling Options
- Allow customizing the color of the required indicator.
- Code Cleanup
- Remove any unnecessary code.
- Maintain full compatibility with the base shadcn Label component, since this component extends it.
- Future-Proofing
- While we may add more features later, the current requirement is only to support the enhanced * required indicator.
---

> 💡 **Tip**: The CLI is designed to get you started quickly. The generated templates are starting points that should be customized for your specific component needs.
