import fs from 'fs-extra';
import path from 'path';

const REACTUI_STORIES_DIR = '../reactui/src/stories/Components/Variants';
const REGISTRY_PATH = './registry.json';

// Map of @c4/reactui components to their file paths
const REACTUI_COMPONENT_MAP = {
  'Avatar': '../../../../../components/ui/avatar',
  'AvatarImage': '../../../../../components/ui/avatar', 
  'AvatarFallback': '../../../../../components/ui/avatar',
  'Button': '../../../../../components/ui/Button',
  'Input': '../../../../../components/ui/Input',
  'Label': '../../../../../components/ui/label',
  'Select': '../../../../../components/ui/select',
  'SelectContent': '../../../../../components/ui/select',
  'SelectItem': '../../../../../components/ui/select', 
  'SelectTrigger': '../../../../../components/ui/select',
  'SelectValue': '../../../../../components/ui/select',
  'RadioGroup': '../../../../../components/ui/radio-group',
  'RadioGroupItem': '../../../../../components/ui/radio-group',
  'Pagination': '../../../../../components/ui/pagination',
  'PaginationContent': '../../../../../components/ui/pagination',
  'PaginationItem': '../../../../../components/ui/pagination',
  'PaginationLink': '../../../../../components/ui/pagination',
  'PaginationNext': '../../../../../components/ui/pagination',
  'PaginationPrevious': '../../../../../components/ui/pagination',
  'PaginationEllipsis': '../../../../../components/ui/pagination'
};

function transformImportsForStorybook(content) {
  let transformedContent = content;
  
  // Collect all @c4/reactui imports
  const allReactuiImports = new Set();
  const reactuiImportRegex = /import\s*\{\s*([^}]+)\s*\}\s*from\s*['"]@c4\/reactui['"];?\n?/g;
  let match;
  
  while ((match = reactuiImportRegex.exec(content)) !== null) {
    const components = match[1].split(',').map(comp => comp.trim());
    components.forEach(comp => allReactuiImports.add(comp));
  }
  
  // Group imports by target file
  const fileGroups = {};
  
  allReactuiImports.forEach(comp => {
    const filePath = REACTUI_COMPONENT_MAP[comp];
    if (filePath) {
      if (!fileGroups[filePath]) {
        fileGroups[filePath] = [];
      }
      fileGroups[filePath].push(comp);
    }
  });
  
  // Create the new import statements
  const importStatements = Object.entries(fileGroups)
    .map(([filePath, comps]) => `import { ${comps.join(', ')} } from '${filePath}';`)
    .join('\n');
  
  // Remove all @c4/reactui imports
  transformedContent = transformedContent.replace(
    /import\s*\{\s*[^}]+\s*\}\s*from\s*['"]@c4\/reactui['"];?\n?/g,
    ''
  );
  
  // Add the new imports at the top
  if (importStatements) {
    // Find where to insert imports (after other imports or at the beginning)
    const importInsertPosition = transformedContent.search(/^(?!import|\/\/|\/\*).*$/m);
    const beforeImports = transformedContent.substring(0, importInsertPosition).trim();
    const afterImports = transformedContent.substring(importInsertPosition);
    
    transformedContent = beforeImports + '\n' + importStatements + '\n' + afterImports;
  }
  
  // Remove inline cn utility function
  transformedContent = transformedContent.replace(
    /\/\/ Simple class name utility for self-contained component\s*\nfunction cn\([^}]+\}\s*\n/g,
    ''
  );
  
  // Add import for cn utility if needed
  if (transformedContent.includes('cn(')) {
    transformedContent = `import { cn } from '../../../../../utils/cn';\n${transformedContent}`;
  }
  
  return transformedContent;
}

async function loadRegistry() {
  try {
    const registryContent = await fs.readFile(REGISTRY_PATH, 'utf8');
    return JSON.parse(registryContent);
  } catch (error) {
    console.error('❌ Could not load registry.json:', error.message);
    throw error;
  }
}

async function syncToStorybook() {
  console.log('🔄 Syncing variants to Storybook...');
  
  try {
    const registry = await loadRegistry();
    const components = registry.components;
    
    console.log(`📋 Found ${Object.keys(components).length} components in registry`);
    
    // Group components by category
    const componentsByCategory = {};
    
    Object.entries(components).forEach(([componentName, componentData]) => {
      const category = componentName.split('-')[0];
      
      if (!componentsByCategory[category]) {
        componentsByCategory[category] = [];
      }
      
      componentsByCategory[category].push({
        name: componentName,
        data: componentData
      });
    });
    
    console.log(`📂 Found ${Object.keys(componentsByCategory).length} categories:`, Object.keys(componentsByCategory).join(', '));
    
    // Ensure target directory exists
    await fs.ensureDir(REACTUI_STORIES_DIR);
    
    // Process each category and actually create files
    for (const [category, categoryComponents] of Object.entries(componentsByCategory)) {
      console.log(`\n📁 Processing ${category.toUpperCase()} (${categoryComponents.length} components)...`);
      
      // Create category directory in storybook
      const storybookCategoryDir = path.join(REACTUI_STORIES_DIR, category);
      await fs.ensureDir(storybookCategoryDir);
      await fs.ensureDir(path.join(storybookCategoryDir, 'variants'));
      
      const processedFiles = [];
      
      for (const component of categoryComponents) {
        const { name: componentName, data: componentData } = component;
        console.log(`  🔄 Processing ${componentName}...`);
        
        // Process component files
        for (const file of componentData.files) {
          if (file.name.endsWith('.tsx')) {
            const targetPath = path.join(storybookCategoryDir, 'variants', file.name);
            
            // Transform imports for Storybook
            const transformedContent = transformImportsForStorybook(file.content);
            
            await fs.writeFile(targetPath, transformedContent);
            console.log(`    ✅ Created: ${file.name}`);
            
            processedFiles.push({
              fileName: file.name,
              componentName,
              description: componentData.description,
              dependencies: componentData.dependencies
            });
          }
        }
      }
      
      // Generate stories file for this category
      await generateStoriesFile(category, processedFiles);
    }
    
    console.log('\n✅ Sync completed successfully!');
    console.log(`📁 Created ${Object.keys(componentsByCategory).length} category directories`);
    console.log(`📄 Generated ${Object.keys(components).length} component files`);
    console.log(`📝 Generated ${Object.keys(componentsByCategory).length} story files`);
    
  } catch (error) {
    console.error('❌ Error syncing to Storybook:', error);
    process.exit(1);
  }
}

async function generateStoriesFile(category, componentFiles) {
  const categoryCapitalized = category.charAt(0).toUpperCase() + category.slice(1);
  const storiesPath = path.join(REACTUI_STORIES_DIR, category, `${categoryCapitalized}Variants.stories.tsx`);
  
  console.log(`  📝 Generating ${categoryCapitalized}Variants.stories.tsx...`);
  
  const imports = componentFiles.map(({ fileName, componentName }) => {
    const exportName = getComponentExportName(componentName);
    const importName = fileName.replace('.tsx', '');
    return `import { ${exportName} } from './variants/${importName}';`;
  }).join('\n');
  
  const stories = componentFiles.map(({ componentName, description, dependencies }) => {
    const exportName = getComponentExportName(componentName);
    const sampleProps = generateSampleProps(componentName);
    
    // Generate proper TypeScript props syntax
    const propsEntries = Object.entries(sampleProps);
    const propsString = propsEntries.length > 0 
      ? propsEntries.map(([key, value]) => {
          let formattedValue;
          if (typeof value === 'string') {
            if (value.startsWith('(') && value.includes('=>')) {
              // Function - use as expression without quotes
              formattedValue = `{${value}}`;
            } else {
              // String - use quotes
              formattedValue = `"${value}"`;
            }
          } else if (Array.isArray(value)) {
            // Array - use proper JSX expression
            formattedValue = `{${JSON.stringify(value)}}`;
          } else {
            // Other values - use as expression
            formattedValue = `{${value}}`;
          }
          return `        ${key}=${formattedValue}`;
        }).join('\n')
      : '';
    
    // Use unique story name to avoid conflicts
    const storyName = exportName.replace('Extended', '').replace('Async', '');
    
    return `
export const ${storyName}Example: StoryObj<typeof ${exportName}> = {
  render: (args) => (
    <div className="p-4 space-y-4">
      <${exportName}
${propsString}
        {...args}
      />
      {/* Additional examples can be added here */}
    </div>
  ),
  args: {${propsEntries.map(([key, value]) => {
    // Handle different value types properly
    let formattedValue;
    if (typeof value === 'string') {
      if (value.startsWith('(') && value.includes('=>')) {
        // Function value - parse as JavaScript function
        formattedValue = value;
      } else {
        // String value - add quotes
        formattedValue = `"${value}"`;
      }
    } else if (Array.isArray(value)) {
      // Arrays - format as JavaScript array
      formattedValue = JSON.stringify(value);
    } else if (typeof value === 'number' || typeof value === 'boolean') {
      // Numbers and booleans - no quotes
      formattedValue = value;
    } else {
      // Other objects - stringify
      formattedValue = JSON.stringify(value);
    }
    return `\n    ${key}: ${formattedValue}`;
  }).join(',')}
  },
  parameters: {
    docs: {
      description: {
        story: \`**Installation:** \\\`npx @c4/cli add ${componentName}\\\`

${description || `Enhanced ${category} variant.`}

**Dependencies:** ${dependencies ? dependencies.join(', ') : 'None'}

**Self-contained:** This component includes all necessary utilities.\`
      }
    }
  }
};`;
  }).join('\n');
  
  const storiesContent = `import type { Meta, StoryObj } from '@storybook/react';
${imports}

const meta: Meta<typeof ${getComponentExportName(componentFiles[0]?.componentName || category)}> = {
  title: 'Components/Variants/${categoryCapitalized}',
  component: ${getComponentExportName(componentFiles[0]?.componentName || category)},
  parameters: {
    docs: {
      description: {
        component: \`# ${categoryCapitalized} Variants - Installable Extensions

Advanced ${categoryCapitalized} components with enhanced functionality beyond the core @c4/reactui library.

## 🎯 Purpose
- Provide enhanced functionality beyond core components
- Maintain separation of concerns (core vs extensions)  
- Enable selective installation for lightweight bundles

## 📦 Installation
\\\`\\\`\\\`bash
# Install specific variant
npx @c4/cli add [variant-name]

# Install all variants
npx @c4/cli add-all
\\\`\\\`\\\`

## 🔧 Features
- **Self-contained:** No external dependencies on @/lib/utils
- **Type-safe:** Full TypeScript support with proper interfaces
- **Accessible:** Built-in ARIA support and semantic markup
- **Customizable:** Extensive prop-based customization
- **Production-ready:** Optimized and tested for enterprise use

⚠️ **Note:** These variants are distributed separately from @c4/reactui core via \\\`@c4/component-variants\\\`.\`
      }
    }
  },
  argTypes: {
    // Add common argTypes here if needed
  }
};

export default meta;
${stories}
`;
  
  await fs.writeFile(storiesPath, storiesContent);
  console.log(`    ✅ Generated story file with ${componentFiles.length} stories`);
}

function getComponentExportName(componentName) {
  return componentName
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
}

function generateSampleProps(componentName) {
  const props = {};
  
  if (componentName.includes('avatar')) {
    props.label = 'John Doe';
    props.info = 'john@example.com';
    props.size = 'md';
  } else if (componentName.includes('button') && componentName.includes('async')) {
    props.children = 'Save Changes';
    props.loadingText = 'Saving...';
  } else if (componentName === 'input-extended') {
    props.placeholder = 'Enter your email';
    props.type = 'email';
  } else if (componentName.includes('password')) {
    props.placeholder = 'Enter your password';
    // Remove showToggle as it doesn't exist on the component
  } else if (componentName.includes('field')) {
    props.label = 'Full Name';
    props.description = 'Enter your full legal name';
    props.required = true;
  } else if (componentName.includes('select')) {
    props.placeholder = 'Select option';
  } else if (componentName.includes('radio')) {
    // Remove label and description as they don't exist on the component
    props.options = [{ value: "email", label: "Email" }, { value: "sms", label: "SMS" }];
  } else if (componentName.includes('pagination')) {
    props.currentPage = 1;
    props.totalPages = 10;
    props.onPageChange = '(page) => console.log("Page changed to:", page)';
  }
  
  return props;
}

// Execute the sync
syncToStorybook().catch(console.error);