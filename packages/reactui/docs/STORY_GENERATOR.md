# Variant Story Generator

## Overview

The Variant Story Generator is an interactive CLI tool that creates comprehensive Storybook stories for component variants in the ReactUI package.

## Usage

```bash
cd packages/reactui
npm run create-variant-story
```

## Features

### 🎨 Interactive Story Creation
- Prompts for component details (name, variant type, description)
- Supports Pro, Async, and custom variant types
- Automatically generates proper file paths and import statements

### 📚 Comprehensive Story Template
The generated story includes:
- **Meta configuration** with proper title and documentation
- **ArgTypes** with interactive controls for all props
- **Default stories** for different size variants (sm, md, lg)
- **Error state examples** with proper error handling
- **Interactive examples** for components with actions
- **Visual variant examples** for components with color/variant props
- **Async examples** for Async variant components
- **Playground story** for testing and experimentation

### 🔧 Advanced Configuration
- **Custom Props**: Add component-specific props with proper controls
- **Feature Detection**: Automatically configures argTypes based on component features
- **Import Path Resolution**: Generates correct import paths for component variants

## Generated Story Structure

```typescript
// Example generated story for ButtonPro
import type { Meta, StoryObj } from '@storybook/react';
import { ButtonPro } from '../../../../components/variants/button/button-pro';

const meta: Meta<typeof ButtonPro> = {
  title: 'Variants/ButtonPro',
  component: ButtonPro,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Enhanced button with improved functionality'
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
    // Additional argTypes based on component features
  },
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<typeof ButtonPro>;

// Multiple story examples...
export const Default: Story = { /* ... */ };
export const WithError: Story = { /* ... */ };
export const Interactive: Story = { /* ... */ };
```

## Component Features

The generator can configure stories for components with:

### ✅ Standard Features
- **Size variants** (sm, md, lg) - Always included
- **Error states** - Always included
- **Basic props** - Always included

### ✅ Optional Features
- **Color/variant props** - For components with visual variants
- **Icon props** - For components that accept icons
- **Action props** - For interactive components
- **Custom props** - Component-specific properties

### ✅ Variant-Specific Features
- **Async operations** - Special stories for Async variants
- **Loading states** - Automatic loading examples
- **Interactive examples** - Click handlers and demonstrations

## File Organization

Stories are created in the following structure:

```
packages/reactui/src/stories/Components/Variants/
├── button/
│   ├── ButtonPro.stories.tsx
│   └── ButtonAsync.stories.tsx
├── input/
│   ├── InputPro.stories.tsx
│   └── PasswordPro.stories.tsx
└── [component-name]/
    └── [ComponentVariant].stories.tsx
```

## Example Usage Session

```bash
$ npm run create-variant-story

🎨 Variant Component Story Generator
===================================

✨ Component name (e.g., Button, Input, Modal): SearchBox
✨ Select variant type:
1) Pro - Enhanced functionality
2) Async - Asynchronous operations
3) Custom - Custom variant name
Choose (1-3): 1
✨ Brief description: Enhanced search box with autocomplete
✨ Component features (y/n):
Has color/variant prop? (y/n): n
Has icon prop? (y/n): y
Has onClick/action prop? (y/n): y
Add custom props? (y/n): y

Enter custom props (press Enter with empty name to finish):
Prop name: placeholder
Prop type (text/boolean/select/number): text
Description (optional): Placeholder text for the search input
Prop name: debounce
Prop type (text/boolean/select/number): number
Description (optional): Debounce delay in milliseconds
Prop name: 

✅ Story file created successfully!
📁 Location: src/stories/Components/Variants/search-box/SearchBoxPro.stories.tsx
📚 Story title: Variants/SearchBoxPro
🔗 Import path: ../../../../components/variants/search-box/search-box-pro

🚀 Next steps:
1. Ensure the component file exists at the import path
2. Run Storybook to see your new story
3. Customize the story args and examples as needed
```

## Integration with Development Workflow

### 1. Component Creation
1. Create variant component using `packages/component-variants/npm run create-component`
2. Copy to ReactUI using the enhanced copy script

### 2. Story Creation
1. Run `npm run create-variant-story` in ReactUI package
2. Follow interactive prompts
3. Customize generated story as needed

### 3. Testing & Documentation
1. Start Storybook: `npm run storybook`
2. Navigate to `Variants/[ComponentName]`
3. Test all story examples and interactions

## Best Practices

### ✅ Story Configuration
- Use descriptive component descriptions
- Configure all relevant props with proper controls
- Add custom props for component-specific functionality
- Test interactive examples thoroughly

### ✅ Maintenance
- Update stories when component APIs change
- Add new stories for new component features
- Keep story args in sync with component props
- Document complex usage patterns

### ✅ Testing
- Verify all argType controls work correctly
- Test error states and edge cases
- Ensure async examples work properly
- Check responsive behavior across devices

---

> 💡 **Tip**: The story generator creates a comprehensive starting point. Customize the generated stories to showcase your component's unique features and usage patterns.