#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import readline from 'readline';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

function pascalCase(str) {
  return str.trim().replace(/(?:^|[\s-])([a-z])/g, (_, char) => char.toUpperCase()).replace(/[\s-]/g, '');
}

function kebabCase(str) {
  return str.trim().replace(/([A-Z])/g, '-$1').toLowerCase().replace(/^-/, '').replace(/\s+/g, '-');
}

async function createComponent() {
  console.log('🚀 Component Variants - New Component Generator\n');
  
  try {
    // Get component details
    const componentName = await question('Component name (e.g., "button", "input"): ');
    const variantName = await question('Variant name (e.g., "async", "pro", "advanced"): ');
    const componentDescription = await question('Component description: ');
    
    if (!componentName || !variantName) {
      console.error('❌ Component name and variant name are required');
      process.exit(1);
    }

    // Choose component pattern
    console.log('\n📋 Choose component pattern:');
    console.log('1. Simple - Single component (Button, Input, Badge)');
    console.log('2. Composite - Multiple related components (Select, Dialog, Accordion)');
    console.log('3. Wrapper - Container with optional sub-components (Card, Alert)');
    
    const patternChoice = await question('Select pattern (1-3): ');
    const patternIndex = parseInt(patternChoice) - 1;
    const patterns = ['simple', 'composite', 'wrapper'];
    const selectedPattern = patterns[patternIndex];
    
    if (!selectedPattern || patternIndex < 0 || patternIndex > 2) {
      console.error('❌ Invalid pattern choice. Please select 1, 2, or 3.');
      process.exit(1);
    }

    // Generate names
    const kebabComponentName = kebabCase(componentName);
    const kebabVariantName = kebabCase(variantName);
    const pascalComponentName = pascalCase(componentName);
    const pascalVariantName = pascalCase(variantName);
    const fileName = `${kebabComponentName}-${kebabVariantName}`;
    const componentDisplayName = `${pascalComponentName}${pascalVariantName}`;
    
    // Get base component info
    const baseComponents = await question('Base shadcn components to import (comma-separated, e.g., "Button" or "Select, SelectTrigger, SelectContent"): ');
    const baseComponentsList = baseComponents.split(',').map(c => c.trim()).filter(Boolean);
    
    console.log(`\n📋 Creating component:`);
    console.log(`   Name: ${componentDisplayName}`);
    console.log(`   Pattern: ${selectedPattern}`);
    console.log(`   File: ${fileName}.tsx`);
    console.log(`   Folder: components/${kebabComponentName}/`);
    console.log(`   Base components: ${baseComponentsList.join(', ')}`);
    
    const confirm = await question('\n✅ Proceed? (y/N): ');
    if (confirm.toLowerCase() !== 'y' && confirm.toLowerCase() !== 'yes') {
      console.log('❌ Cancelled');
      process.exit(0);
    }

    // Create directory structure
    const componentDir = path.join(__dirname, '..', 'components', kebabComponentName);
    if (!fs.existsSync(componentDir)) {
      fs.mkdirSync(componentDir, { recursive: true });
    }

    // Generate component template based on pattern
    const componentTemplate = generateComponentTemplate({
      fileName,
      componentDisplayName,
      componentDescription,
      baseComponentsList,
      pascalComponentName,
      pascalVariantName,
      pattern: selectedPattern
    });

    // Write component file
    const componentPath = path.join(componentDir, `${fileName}.tsx`);
    fs.writeFileSync(componentPath, componentTemplate);

    // Generate story template
    const storyTemplate = generateStoryTemplate({
      componentDisplayName,
      fileName,
      kebabComponentName,
      componentDescription,
      pattern: selectedPattern,
      baseComponentsList
    });

    // Create story in reactui package
    const storyDir = path.join(__dirname, '..', '..', '..', 'apps', 'storybook', 'stories', 'Components', 'Variants', kebabComponentName);
    if (!fs.existsSync(storyDir)) {
      fs.mkdirSync(storyDir, { recursive: true });
    }
    
    const storyPath = path.join(storyDir, `${componentDisplayName}.stories.tsx`);
    fs.writeFileSync(storyPath, storyTemplate);

    console.log(`\n✅ Component created successfully!`);
    console.log(`📁 Component file: ${componentPath}`);
    console.log(`📚 Story file: ${storyPath}`);
    
    console.log(`\n📝 Next steps:`);
    console.log(`1. Implement your component logic in ${fileName}.tsx`);
    console.log(`2. Add your component stories in ${componentDisplayName}.stories.tsx`);
    console.log(`3. Run: pnpm run build (in component-variants folder)`);
    console.log(`4. Test your component in Storybook`);
    console.log(`5. Update documentation if needed`);
    
  } catch (error) {
    console.error('❌ Error creating component:', error.message);
    process.exit(1);
  } finally {
    rl.close();
  }
}

function generateComponentTemplate({ 
  fileName, 
  componentDisplayName, 
  componentDescription, 
  baseComponentsList,
  pascalComponentName,
  pascalVariantName,
  pattern
}) {
  const baseImports = baseComponentsList.map(comp => comp.trim()).filter(Boolean).join(', ');
  
  switch (pattern) {
    case 'simple':
      return generateSimpleComponentTemplate({
        fileName, componentDisplayName, componentDescription,
        baseComponentsList, pascalComponentName, pascalVariantName, baseImports
      });
    case 'composite':
      return generateCompositeComponentTemplate({
        fileName, componentDisplayName, componentDescription,
        baseComponentsList, pascalComponentName, pascalVariantName, baseImports
      });
    case 'wrapper':
      return generateWrapperComponentTemplate({
        fileName, componentDisplayName, componentDescription,
        baseComponentsList, pascalComponentName, pascalVariantName, baseImports
      });
    default:
      return generateSimpleComponentTemplate({
        fileName, componentDisplayName, componentDescription,
        baseComponentsList, pascalComponentName, pascalVariantName, baseImports
      });
  }
}

function generateSimpleComponentTemplate({
  fileName, componentDisplayName, componentDescription,
  baseComponentsList, pascalComponentName, pascalVariantName, baseImports
}) {
  const baseComponent = baseComponentsList[0]?.trim() || 'div';
  // Ensure component names are properly capitalized
  const properBaseComponent = pascalCase(baseComponent);
  
  return `import * as React from 'react';
import { ${baseImports} } from '@c4/reactui';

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

export interface ${componentDisplayName}Props 
  extends Omit<React.ComponentPropsWithoutRef<typeof ${properBaseComponent}>, 'size'> {
  /** Error message to display */
  error?: string;
  /** Size variant */
  size?: keyof typeof sizeVariants;
  /** Additional className */
  className?: string;
  // TODO: Add component-specific props here
}

export const ${componentDisplayName} = React.forwardRef<
  React.ComponentRef<typeof ${properBaseComponent}>,
  ${componentDisplayName}Props
>((props, ref) => {
  const { 
    error, 
    className, 
    size = 'md',
    ...restProps 
  } = props;
  
  const hasError = Boolean(error);

  return (
    <div className="w-full space-y-2">
      <${properBaseComponent}
        ref={ref}
        className={cn(
          sizeVariants[size],
          hasError && 'border-destructive focus:ring-destructive/20',
          className
        )}
        aria-invalid={hasError}
        aria-describedby={hasError ? '${kebabCase(componentDisplayName)}-error' : undefined}
        {...restProps}
      />

      {hasError && (
        <p 
          id="${kebabCase(componentDisplayName)}-error"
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

`;
}

function generateCompositeComponentTemplate({
  fileName, componentDisplayName, componentDescription,
  baseComponentsList, pascalComponentName, pascalVariantName, baseImports
}) {
  const baseComponent = baseComponentsList[0]?.trim() || 'div';
  const subComponents = baseComponentsList.slice(1);
  
  return `import * as React from 'react';
import { 
  ${baseImports}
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

${subComponents.map(comp => {
  const compName = comp.trim();
  const atomicName = compName.replace(pascalComponentName, `${pascalComponentName}${pascalVariantName}`);
  
  return `// Enhanced atomic component: ${atomicName}
interface ${atomicName}Props 
  extends Omit<React.ComponentPropsWithoutRef<typeof ${compName}>, 'size'> {
  size?: keyof typeof sizeVariants;
  error?: boolean;
}

const ${atomicName} = React.forwardRef<
  React.ComponentRef<typeof ${compName}>,
  ${atomicName}Props
>(({ className, size = 'md', error, ...props }, ref) => (
  <${compName}
    ref={ref}
    className={cn(
      size && sizeVariants[size],
      error && "border-destructive focus:ring-destructive/20",
      className
    )}
    aria-invalid={error}
    {...props}
  />
));
${atomicName}.displayName = "${atomicName}";`;
}).join('\n\n')}

// Option interface for convenience (if applicable)
export interface ${pascalComponentName}Option {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

// High-level convenience component (options-based usage)
// Note: This pattern may not be suitable for all composite components
export interface ${componentDisplayName}Props {
  title?: string;
  description?: string;
  children?: React.ReactNode;
  error?: string;
  size?: keyof typeof sizeVariants;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  // TODO: Add component-specific props here
}

// Compositional interface (for atomic usage)
export interface ${componentDisplayName}ComposableProps 
  extends Omit<React.ComponentPropsWithoutRef<typeof ${baseComponent}>, 'children'> {
  error?: string;
  size?: keyof typeof sizeVariants;
  children: React.ReactNode;
  className?: string;
}

// Union type for both usage patterns  
type ${componentDisplayName}AllProps = ${componentDisplayName}Props | ${componentDisplayName}ComposableProps;

export const ${componentDisplayName} = React.forwardRef<
  React.ComponentRef<typeof ${baseComponent}>, 
  ${componentDisplayName}AllProps
>((props, ref) => {
  const hasError = Boolean(props.error);
  
  // Check if using convenience pattern (has specific props like title/description)
  if ('title' in props || 'description' in props || (!('children' in props) || !props.children)) {
    const {
      title,
      description,
      children,
      error,
      size = 'md',
      open,
      onOpenChange,
      className,
      ...otherProps
    } = props as ${componentDisplayName}Props;

    return (
      <div className="w-full space-y-2">
        <${baseComponent}
          open={open}
          onOpenChange={onOpenChange}
          {...otherProps}
        >
          {children || (
            <>
              {/* TODO: Implement your composite component structure */}
              {/* Example structure for dialog-like components:
              <TriggerComponent>Open {title || 'Dialog'}</TriggerComponent>
              <ContentComponent>
                {title && <HeaderComponent><TitleComponent>{title}</TitleComponent></HeaderComponent>}
                {description && <DescriptionComponent>{description}</DescriptionComponent>}
                <FooterComponent>
                  <CloseComponent>Close</CloseComponent>
                </FooterComponent>
              </ContentComponent> */}
            </>
          )}
        </${baseComponent}>

        {hasError && (
          <p 
            id="${kebabCase(componentDisplayName)}-error"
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
  } = props as ${componentDisplayName}ComposableProps;

  return (
    <div className="w-full space-y-2">
      <${baseComponent} {...componentProps}>
        {React.Children.map(children, (child) => {
          if (React.isValidElement(child)) {
            // Enhanced atomic components will inherit size and error state
            ${subComponents.map(comp => {
              const compName = comp.trim();
              const atomicName = compName.replace(pascalComponentName, `${pascalComponentName}${pascalVariantName}`);
              return `if (child.type === ${atomicName}) {
              return React.cloneElement(child as React.ReactElement<${atomicName}Props>, {
                size: (child.props as any).size || size,
                error: (child.props as any).error !== undefined ? (child.props as any).error : hasError,
                'aria-describedby': hasError ? '${kebabCase(componentDisplayName)}-error' : undefined
              });
            }`;
            }).join('\n            ')}
          }
          return child;
        })}
      </${baseComponent}>

      {hasError && (
        <p 
          id="${kebabCase(componentDisplayName)}-error"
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

${componentDisplayName}.displayName = "${componentDisplayName}";

// Export the enhanced atomic components
export {
  ${subComponents.map(comp => comp.trim().replace(pascalComponentName, `${pascalComponentName}${pascalVariantName}`)).join(',\n  ')}
};

// Usage Examples:

// 1. Options-based pattern (convenience):
// <${componentDisplayName}
//   options={[
//     { value: 'option1', label: 'Option 1', description: 'First option' },
//     { value: 'option2', label: 'Option 2', description: 'Second option' },
//   ]}
//   value={selectedValue}
//   onValueChange={setSelectedValue}
//   size="lg"
//   error="Please select an option"
// />

// 2. Atomic composition pattern (shadcn-style):
// <${componentDisplayName} size="lg" error="Please select an option">
//   ${subComponents.map(comp => `<${comp.trim().replace(pascalComponentName, `${pascalComponentName}${pascalVariantName}`)}>
//     {/* Component content */}
//   </${comp.trim().replace(pascalComponentName, `${pascalComponentName}${pascalVariantName}`)}>`).join('\n//   ')}
// </${componentDisplayName}>

// 3. Direct atomic components (maximum flexibility):
// <${baseComponent}>
//   ${subComponents.map(comp => `<${comp.trim().replace(pascalComponentName, `${pascalComponentName}${pascalVariantName}`)} size="lg" error={hasError}>
//     {/* Component content */}
//   </${comp.trim().replace(pascalComponentName, `${pascalComponentName}${pascalVariantName}`)}>`).join('\n//   ')}
// </${baseComponent}>
`;
}

function generateWrapperComponentTemplate({
  fileName, componentDisplayName, componentDescription,
  baseComponentsList, pascalComponentName, pascalVariantName, baseImports
}) {
  const baseComponent = baseComponentsList[0]?.trim() || 'div';
  
  return `import * as React from 'react';
import { ${baseImports} } from '@c4/reactui';

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

// Size variant styles
const sizeVariants = {
  sm: "p-2 text-xs",
  md: "p-3 text-sm", 
  lg: "p-4 text-base",
} as const;

export interface ${componentDisplayName}Props 
  extends Omit<React.ComponentPropsWithoutRef<typeof ${baseComponent}>, 'size'> {
  /** Error message to display */
  error?: string;
  /** Size variant */
  size?: keyof typeof sizeVariants;
  /** Additional className */
  className?: string;
  /** Child components or content */
  children?: React.ReactNode;
  // TODO: Add component-specific props here
}

export const ${componentDisplayName} = React.forwardRef<
  React.ComponentRef<typeof ${baseComponent}>,
  ${componentDisplayName}Props
>((props, ref) => {
  const { 
    error, 
    className, 
    size = 'md',
    children,
    ...restProps 
  } = props;
  
  const hasError = Boolean(error);

  return (
    <div className="w-full space-y-2">
      <${baseComponent}
        ref={ref}
        className={cn(
          sizeVariants[size],
          hasError && 'border-destructive',
          className
        )}
        aria-invalid={hasError}
        aria-describedby={hasError ? '${kebabCase(componentDisplayName)}-error' : undefined}
        {...restProps}
      >
        {children}
      </${baseComponent}>

      {hasError && (
        <p 
          id="${kebabCase(componentDisplayName)}-error"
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

${componentDisplayName}.displayName = "${componentDisplayName}";

// Usage Examples:
// <${componentDisplayName}>
//   <h3>Title</h3>
//   <p>Content goes here</p>
// </${componentDisplayName}>
// 
// <${componentDisplayName} size="lg" error="Error message">
//   <CustomContent />
// </${componentDisplayName}>
`;
}

function generateStoryTemplate({ 
  componentDisplayName, 
  fileName, 
  kebabComponentName,
  componentDescription,
  pattern,
  baseComponentsList
}) {
  switch (pattern) {
    case 'simple':
      return generateSimpleStoryTemplate({
        componentDisplayName, fileName, kebabComponentName, componentDescription
      });
    case 'composite':
      return generateCompositeStoryTemplate({
        componentDisplayName, fileName, kebabComponentName, componentDescription, baseComponentsList
      });
    case 'wrapper':
      return generateWrapperStoryTemplate({
        componentDisplayName, fileName, kebabComponentName, componentDescription
      });
    default:
      return generateSimpleStoryTemplate({
        componentDisplayName, fileName, kebabComponentName, componentDescription
      });
  }
}

function generateSimpleStoryTemplate({
  componentDisplayName, fileName, kebabComponentName, componentDescription
}) {
  return `import type { Meta, StoryObj } from '@storybook/react';
import { ${componentDisplayName} } from '../../../../components/variants/${kebabComponentName}/${fileName}';

const meta: Meta<typeof ${componentDisplayName}> = {
  title: 'Variants/${componentDisplayName}',
  component: ${componentDisplayName},
  parameters: {
    docs: {
      description: {
        component: '${componentDescription}'
      }
    }
  },
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size variant of the component'
    },
    error: {
      control: { type: 'text' },
      description: 'Error message to display'
    }
  },
  decorators: [
    (Story) => (
      <div style={{ padding: '2rem', maxWidth: '600px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ${componentDisplayName}>;

export const Default: Story = {
  args: {},
};

export const Small: Story = {
  args: {
    size: 'sm',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
  },
};

export const WithError: Story = {
  args: {
    error: 'This is an error message',
  },
};

// TODO: Add more story variations as needed
// Consider adding examples for:
// - Different states (disabled, loading, etc.)
// - Custom styling
// - Accessibility scenarios
`;
}

function generateCompositeStoryTemplate({
  componentDisplayName, fileName, kebabComponentName, componentDescription, baseComponentsList
}) {
  const subComponents = baseComponentsList.slice(1);
  const atomicComponents = subComponents.map(comp => 
    comp.trim().replace(componentDisplayName.replace(/Pro$/, ''), componentDisplayName.replace(/Pro$/, '') + 'Pro')
  );
  
  return `import type { Meta, StoryObj } from '@storybook/react';
import { 
  ${componentDisplayName}, 
  ${atomicComponents.join(', ')} 
} from '../../../../components/variants/${kebabComponentName}/${fileName}';

const meta: Meta<typeof ${componentDisplayName}> = {
  title: 'Variants/${componentDisplayName}',
  component: ${componentDisplayName},
  parameters: {
    docs: {
      description: {
        component: '${componentDescription}'
      }
    }
  },
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size variant of the component'
    },
    error: {
      control: { type: 'text' },
      description: 'Error message to display'
    }
  },
  decorators: [
    (Story) => (
      <div style={{ padding: '2rem', maxWidth: '600px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ${componentDisplayName}>;

// Convenience usage examples
export const Default: Story = {
  args: {
    title: 'Dialog Title',
    description: 'This is a description of the dialog content.',
  },
};

export const Small: Story = {
  args: {
    ...Default.args,
    size: 'sm',
  },
};

export const Large: Story = {
  args: {
    ...Default.args,
    size: 'lg',
  },
};

export const WithError: Story = {
  args: {
    ...Default.args,
    error: 'This is an error message',
  },
};

export const WithOpenState: Story = {
  args: {
    ...Default.args,
    open: true,
  },
};

// Compositional usage examples
export const Compositional: Story = {
  render: (args) => (
    <${componentDisplayName} {...args}>
      ${atomicComponents.map(comp => `<${comp}>
        Custom ${comp.toLowerCase()} content
      </${comp}>`).join('\n      ')}
    </${componentDisplayName}>
  ),
  args: {
    size: 'md',
  },
};

export const CompositionalWithError: Story = {
  render: (args) => (
    <${componentDisplayName} {...args}>
      ${atomicComponents.map(comp => `<${comp}>
        Custom ${comp.toLowerCase()} with error state
      </${comp}>`).join('\n      ')}
    </${componentDisplayName}>
  ),
  args: {
    size: 'md',
    error: 'Something went wrong',
  },
};

// TODO: Add more story variations as needed
`;
}

function generateWrapperStoryTemplate({
  componentDisplayName, fileName, kebabComponentName, componentDescription
}) {
  return `import type { Meta, StoryObj } from '@storybook/react';
import { ${componentDisplayName} } from '../../../../components/variants/${kebabComponentName}/${fileName}';

const meta: Meta<typeof ${componentDisplayName}> = {
  title: 'Variants/${componentDisplayName}',
  component: ${componentDisplayName},
  parameters: {
    docs: {
      description: {
        component: '${componentDescription}'
      }
    }
  },
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size variant of the component'
    },
    error: {
      control: { type: 'text' },
      description: 'Error message to display'
    }
  },
  decorators: [
    (Story) => (
      <div style={{ padding: '2rem', maxWidth: '600px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ${componentDisplayName}>;

export const Default: Story = {
  args: {
    children: (
      <>
        <h3 className="text-lg font-semibold">Title</h3>
        <p className="text-sm text-muted-foreground">
          This is some content inside the wrapper component.
        </p>
      </>
    ),
  },
};

export const Small: Story = {
  args: {
    ...Default.args,
    size: 'sm',
  },
};

export const Large: Story = {
  args: {
    ...Default.args,
    size: 'lg',
  },
};

export const WithError: Story = {
  args: {
    ...Default.args,
    error: 'This is an error message',
  },
};

export const WithCustomContent: Story = {
  args: {
    children: (
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-medium">Custom Header</h4>
          <span className="text-xs bg-secondary px-2 py-1 rounded">Badge</span>
        </div>
        <p className="text-sm">Custom content with various elements.</p>
        <div className="flex gap-2">
          <button className="px-3 py-1 bg-primary text-primary-foreground text-xs rounded">
            Action 1
          </button>
          <button className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded">
            Action 2
          </button>
        </div>
      </div>
    ),
  },
};

// TODO: Add more story variations as needed
// Consider adding examples for:
// - Different content types
// - Complex layouts
// - Interactive content
// - Custom styling
// - Accessibility scenarios
`;
}

// Run the script
createComponent();