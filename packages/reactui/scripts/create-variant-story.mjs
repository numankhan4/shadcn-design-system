#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import readline from 'readline';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Create readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Promisify question function
function askQuestion(question) {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

// Utility functions
function toKebabCase(str) {
  return str
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .toLowerCase();
}

function toPascalCase(str) {
  return str
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
}

function generateStoryTemplate({
  componentName,
  variantType,
  description,
  importPath,
  hasColorProp = false,
  hasIconProp = false,
  hasActionProp = false,
  customProps = []
}) {
  const componentDisplayName = `${componentName}${variantType}`;
  const kebabComponentName = toKebabCase(componentName);
  const kebabVariantName = `${kebabComponentName}-${variantType.toLowerCase()}`;
  
  // Build argTypes based on props
  const argTypes = [
    `    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size variant of the component'
    }`,
    `    error: {
      control: { type: 'text' },
      description: 'Error message to display'
    }`
  ];

  if (hasColorProp) {
    argTypes.push(`    variant: {
      control: { type: 'select' },
      options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
      description: 'Visual variant'
    }`);
  }

  if (hasIconProp) {
    argTypes.push(`    icon: {
      control: { type: 'text' },
      description: 'Icon name (from lucide-react)'
    }`);
  }

  if (hasActionProp) {
    argTypes.push(`    onClick: {
      action: 'clicked',
      description: 'Click handler function'
    }`);
  }

  // Add custom props
  customProps.forEach(prop => {
    if (prop.type === 'boolean') {
      argTypes.push(`    ${prop.name}: {
      control: { type: 'boolean' },
      description: '${prop.description || `${prop.name} prop`}'
    }`);
    } else if (prop.type === 'select') {
      argTypes.push(`    ${prop.name}: {
      control: { type: 'select' },
      options: [${prop.options.map(opt => `'${opt}'`).join(', ')}],
      description: '${prop.description || `${prop.name} selection`}'
    }`);
    } else {
      argTypes.push(`    ${prop.name}: {
      control: { type: '${prop.type}' },
      description: '${prop.description || `${prop.name} prop`}'
    }`);
    }
  });

  return `import type { Meta, StoryObj } from '@storybook/react';
import { ${componentDisplayName} } from '${importPath}';

const meta: Meta<typeof ${componentDisplayName}> = {
  title: 'Variants/${componentDisplayName}',
  component: ${componentDisplayName},
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: '${description}'
      }
    }
  },
  argTypes: {
${argTypes.join(',\n')}
  },
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<typeof ${componentDisplayName}>;

// Default story
export const Default: Story = {
  args: {
    size: 'md'
  }
};

// Size variants
export const Small: Story = {
  args: {
    size: 'sm'
  }
};

export const Medium: Story = {
  args: {
    size: 'md'
  }
};

export const Large: Story = {
  args: {
    size: 'lg'
  }
};

// Error state
export const WithError: Story = {
  args: {
    size: 'md',
    error: 'This is an error message'
  }
};

// Interactive examples${hasActionProp ? `
export const Interactive: Story = {
  args: {
    size: 'md',
    onClick: () => alert('Component clicked!')
  }
};` : ''}${hasColorProp ? `

// Visual variants
export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <${componentDisplayName} variant="default">Default</${componentDisplayName}>
      <${componentDisplayName} variant="destructive">Destructive</${componentDisplayName}>
      <${componentDisplayName} variant="outline">Outline</${componentDisplayName}>
      <${componentDisplayName} variant="secondary">Secondary</${componentDisplayName}>
      <${componentDisplayName} variant="ghost">Ghost</${componentDisplayName}>
    </div>
  )
};` : ''}

// Loading state example (for async components)${variantType === 'Async' ? `
export const Loading: Story = {
  args: {
    size: 'md',
    loading: true
  }
};

export const AsyncExample: Story = {
  args: {
    size: 'md',
    onClick: async () => {
      // Simulate async operation
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert('Async operation completed!');
    }
  }
};` : ''}

// Playground for testing
export const Playground: Story = {
  args: {
    size: 'md'
  }
};`;
}

// Main CLI function
async function main() {
  console.log('🎨 Variant Component Story Generator');
  console.log('===================================');
  console.log();

  try {
    // Get component details
    const componentName = await askQuestion('✨ Component name (e.g., Button, Input, Modal): ');
    if (!componentName.trim()) {
      console.log('❌ Component name is required');
      rl.close();
      return;
    }

    // Get variant type
    console.log('\\n✨ Select variant type:');
    console.log('1) Pro - Enhanced functionality');
    console.log('2) Async - Asynchronous operations');
    console.log('3) Custom - Custom variant name');
    const variantChoice = await askQuestion('Choose (1-3): ');

    let variantType;
    if (variantChoice === '1') {
      variantType = 'Pro';
    } else if (variantChoice === '2') {
      variantType = 'Async';
    } else if (variantChoice === '3') {
      variantType = await askQuestion('✨ Enter custom variant name: ');
      variantType = toPascalCase(variantType);
    } else {
      console.log('❌ Invalid choice');
      rl.close();
      return;
    }

    const description = await askQuestion('✨ Brief description: ');
    
    // Component features
    console.log('\\n✨ Component features (y/n):');
    const hasColorProp = (await askQuestion('Has color/variant prop? (y/n): ')).toLowerCase().startsWith('y');
    const hasIconProp = (await askQuestion('Has icon prop? (y/n): ')).toLowerCase().startsWith('y');
    const hasActionProp = (await askQuestion('Has onClick/action prop? (y/n): ')).toLowerCase().startsWith('y');

    // Custom props
    const customProps = [];
    const hasCustomProps = (await askQuestion('Add custom props? (y/n): ')).toLowerCase().startsWith('y');
    
    if (hasCustomProps) {
      console.log('\\nEnter custom props (press Enter with empty name to finish):');
      while (true) {
        const propName = await askQuestion('Prop name: ');
        if (!propName.trim()) break;
        
        const propType = await askQuestion('Prop type (text/boolean/select/number): ');
        const propDescription = await askQuestion('Description (optional): ');
        
        const prop = {
          name: propName.trim(),
          type: propType.trim() || 'text',
          description: propDescription.trim()
        };

        if (propType === 'select') {
          const options = await askQuestion('Options (comma-separated): ');
          prop.options = options.split(',').map(opt => opt.trim());
        }

        customProps.push(prop);
      }
    }

    // Generate paths
    const kebabComponentName = toKebabCase(componentName);
    const kebabVariantName = `${kebabComponentName}-${variantType.toLowerCase()}`;
    const componentDisplayName = `${toPascalCase(componentName)}${variantType}`;
    
    // Determine import path
    const importPath = `../../../../components/variants/${kebabComponentName}/${kebabVariantName}`;
    
    // Create story content
    const storyContent = generateStoryTemplate({
      componentName: toPascalCase(componentName),
      variantType,
      description,
      importPath,
      hasColorProp,
      hasIconProp,
      hasActionProp,
      customProps
    });

    // Create directory structure
    const storiesDir = path.join(__dirname, '../../../reactui/src/stories/Components/Variants');
    const componentStoryDir = path.join(storiesDir, kebabComponentName);
    const storyFile = path.join(componentStoryDir, `${componentDisplayName}.stories.tsx`);

    // Create directories if they don't exist
    if (!fs.existsSync(componentStoryDir)) {
      fs.mkdirSync(componentStoryDir, { recursive: true });
    }

    // Check if file already exists
    if (fs.existsSync(storyFile)) {
      const overwrite = await askQuestion('\\n⚠️  Story file already exists. Overwrite? (y/n): ');
      if (!overwrite.toLowerCase().startsWith('y')) {
        console.log('❌ Story creation cancelled');
        rl.close();
        return;
      }
    }

    // Write story file
    fs.writeFileSync(storyFile, storyContent);

    console.log('\\n✅ Story file created successfully!');
    console.log(`📁 Location: ${path.relative(process.cwd(), storyFile)}`);
    console.log(`📚 Story title: Variants/${componentDisplayName}`);
    console.log(`🔗 Import path: ${importPath}`);

    console.log('\\n🚀 Next steps:');
    console.log('1. Ensure the component file exists at the import path');
    console.log('2. Run Storybook to see your new story');
    console.log('3. Customize the story args and examples as needed');

  } catch (error) {
    console.error('❌ Error creating story:', error);
  } finally {
    rl.close();
  }
}

// Start the script
main();