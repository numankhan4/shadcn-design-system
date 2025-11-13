// fix-and-regenerate-stories.js
// This script fixes existing stories and provides a robust template for manual creation

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const variantsDir = path.join(__dirname, '../../reactui/src/stories/Components/Variants');

// Function to fix common syntax issues in story files
function fixStoryFile(filePath) {
  if (!fs.existsSync(filePath)) return false;
  
  let content = fs.readFileSync(filePath, 'utf-8');
  let modified = false;
  
  // Fix apostrophe issues
  const fixes = [
    { from: /We'll/g, to: 'We will' },
    { from: /doesn't/g, to: 'does not' },
    { from: /don't/g, to: 'do not' },
    { from: /won't/g, to: 'will not' },
    { from: /can't/g, to: 'cannot' },
    { from: /isn't/g, to: 'is not' },
    { from: /aren't/g, to: 'are not' },
    { from: /haven't/g, to: 'have not' },
    { from: /hasn't/g, to: 'has not' },
    { from: /shouldn't/g, to: 'should not' },
    { from: /wouldn't/g, to: 'would not' },
    { from: /couldn't/g, to: 'could not' },
  ];
  
  fixes.forEach(fix => {
    const newContent = content.replace(fix.from, fix.to);
    if (newContent !== content) {
      content = newContent;
      modified = true;
    }
  });
  
  if (modified) {
    fs.writeFileSync(filePath, content);
    return true;
  }
  
  return false;
}

// Find all story files and fix them
function fixAllStories() {
  console.log('🔧 Fixing syntax issues in story files...');
  console.log('---');
  
  const storyFiles = [];
  
  // Recursively find all .stories.tsx files
  function findStoryFiles(dir) {
    const items = fs.readdirSync(dir);
    
    items.forEach(item => {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        findStoryFiles(fullPath);
      } else if (item.endsWith('.stories.tsx')) {
        storyFiles.push(fullPath);
      }
    });
  }
  
  if (fs.existsSync(variantsDir)) {
    findStoryFiles(variantsDir);
  }
  
  let fixedCount = 0;
  storyFiles.forEach(filePath => {
    const relativePath = path.relative(variantsDir, filePath);
    if (fixStoryFile(filePath)) {
      console.log(`✅ Fixed: ${relativePath}`);
      fixedCount++;
    } else {
      console.log(`ℹ️  No issues: ${relativePath}`);
    }
  });
  
  console.log('---');
  console.log(`🔧 Fixed ${fixedCount} story files`);
}

// Provide robust manual templates
function createRobustTemplates() {
  console.log('\n📝 Creating robust story templates...');
  
  const templateDir = path.join(__dirname, '../story-templates');
  if (!fs.existsSync(templateDir)) {
    fs.mkdirSync(templateDir, { recursive: true });
  }
  
  // Create a robust template
  const robustTemplate = `import type { Meta, StoryObj } from '@storybook/react';
import { ComponentName } from './component-name';
import { useState } from 'react';

const meta: Meta<typeof ComponentName> = {
  title: 'Variants/ComponentName',
  component: ComponentName,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Description of what this variant extends from shadcn UI.',
      },
    },
  },
  argTypes: {
    // Define controls for interactive props
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic example showing the main feature
export const Example: Story = {
  args: {
    // Use safe strings without apostrophes or escape properly
    placeholder: 'Enter text here',
    label: 'Field Label',
    description: 'This field demonstrates the extended functionality',
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows how this variant extends the base shadcn component with additional features.',
      },
    },
  },
};

// Interactive example with state
export const Interactive: Story = {
  render: () => {
    const [value, setValue] = useState('');
    
    return (
      <ComponentName
        value={value}
        onValueChange={setValue}
        placeholder="Interactive example"
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Interactive example showing state management.',
      },
    },
  },
};

// Different variants or sizes
export const Variants: Story = {
  render: () => (
    <div className="space-y-4">
      <ComponentName variant="default" placeholder="Default variant" />
      <ComponentName variant="outline" placeholder="Outline variant" />
      <ComponentName variant="filled" placeholder="Filled variant" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Different visual variants of the component.',
      },
    },
  },
};
`;
  
  fs.writeFileSync(path.join(templateDir, 'robust-story-template.tsx'), robustTemplate);
  
  // Create guidelines file
  const guidelines = `# Robust Story Creation Guidelines

## Syntax Safety Rules

1. **Avoid Apostrophes in Strings**
   - ❌ "don't", "can't", "won't", "We'll"
   - ✅ "do not", "cannot", "will not", "We will"

2. **Use Template Literals for Complex Strings**
   - ❌ "It's a complex string with 'quotes'"
   - ✅ \`It is a complex string with 'quotes'\`

3. **Escape Quotes When Necessary**
   - ❌ "He said "hello""
   - ✅ "He said \\"hello\\""
   - ✅ \`He said "hello"\`

4. **Safe String Examples**
   - "Enter your email address"
   - "This field is required"
   - "Please select an option"
   - "Choose from the available options"

## Story Structure

### Required Sections
1. **Meta Configuration** - Component metadata and controls
2. **Basic Example** - Shows main functionality
3. **Interactive Example** - Demonstrates state management
4. **Variants/Sizes** - Shows different configurations

### Documentation
- Always include component description
- Explain what shadcn component it extends
- Describe the additional features provided
- Include story descriptions for each example

## Best Practices

1. **Use TypeScript properly**
   - Import proper types from Storybook
   - Define Story type correctly
   - Use proper component props typing

2. **Handle State Safely**
   - Use useState for interactive examples
   - Show controlled vs uncontrolled usage
   - Demonstrate callback functions

3. **Visual Layout**
   - Use appropriate layout parameter
   - Add spacing with Tailwind classes
   - Group related examples

4. **Error Prevention**
   - Test strings in isolation first
   - Use linting tools
   - Validate syntax before committing

## Manual Creation Process

1. Copy the robust template
2. Replace ComponentName with actual component
3. Update import path
4. Customize args and examples
5. Test in Storybook before finalizing
`;
  
  fs.writeFileSync(path.join(templateDir, 'GUIDELINES.md'), guidelines);
  
  console.log(`📝 Created templates in: ${templateDir}`);
  console.log('  - robust-story-template.tsx (safe template)');
  console.log('  - GUIDELINES.md (creation guidelines)');
}

// Main execution
async function main() {
  try {
    fixAllStories();
    createRobustTemplates();
    
    console.log('\n✅ Story fixing and template creation completed!');
    console.log('\n💡 For future stories:');
    console.log('  1. Use the robust template');
    console.log('  2. Follow the guidelines');
    console.log('  3. Avoid apostrophes in strings');
    console.log('  4. Test in Storybook before committing');
    
  } catch (error) {
    console.error('❌ Error during story fixing:', error);
  }
}

main();