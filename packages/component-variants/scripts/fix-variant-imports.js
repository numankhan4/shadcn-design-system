// fix-variant-imports.js
// This script fixes imports in variant components for Storybook compatibility

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const variantsDir = path.join(__dirname, '../../reactui/src/stories/Components/Variants');

// Import mapping for variant components
const importMappings = {
  // From @c4/reactui to relative paths
  "from '@c4/reactui'": "from '../../../../components'",
  
  // From @c4/shad-icons to relative paths  
  "from '@c4/shad-icons'": "from '@c4/shad-icons'", // Keep as is since it's external package
};

function fixImportsInFile(filePath) {
  if (!fs.existsSync(filePath)) return false;
  
  let content = fs.readFileSync(filePath, 'utf-8');
  let modified = false;
  
  // Map of component imports to their specific UI paths
  const componentMappings = {
    'Avatar': 'avatar',
    'AvatarImage': 'avatar', 
    'AvatarFallback': 'avatar',
    'Button': 'Button',
    'Input': 'Input',
    'Label': 'label',
    'Select': 'select',
    'SelectContent': 'select',
    'SelectItem': 'select', 
    'SelectTrigger': 'select',
    'SelectValue': 'select',
    'RadioGroup': 'radio-group',
    'RadioGroupItem': 'radio-group',
    'Pagination': 'pagination',
    'PaginationContent': 'pagination',
    'PaginationEllipsis': 'pagination',
    'PaginationItem': 'pagination',
    'PaginationLink': 'pagination',
    'PaginationNext': 'pagination',
    'PaginationPrevious': 'pagination'
  };
  
  // Replace imports from ../../../../components with specific UI imports
  content = content.replace(/import\s*\{\s*([^}]+)\s*\}\s*from\s*'\.\.\/\.\.\/\.\.\/\.\.\/components';/g, (match, imports) => {
    modified = true;
    const importList = imports.split(',').map(imp => imp.trim());
    
    // Group imports by their UI component path
    const groupedImports = {};
    importList.forEach(componentName => {
      const uiPath = componentMappings[componentName];
      if (uiPath) {
        if (!groupedImports[uiPath]) {
          groupedImports[uiPath] = [];
        }
        groupedImports[uiPath].push(componentName);
      }
    });
    
    // Create import statements
    const importStatements = Object.entries(groupedImports).map(([uiPath, components]) => {
      return `import { ${components.join(', ')} } from '../../../../components/ui/${uiPath}';`;
    }).join('\n');
    
    return importStatements;
  });
  
  if (modified) {
    fs.writeFileSync(filePath, content);
    return true;
  }
  
  return false;
}

function fixAllVariantImports() {
  console.log('🔧 Fixing import paths in variant components...');
  console.log('---');
  
  let fixedCount = 0;
  
  function processDirectory(dir) {
    const items = fs.readdirSync(dir);
    
    items.forEach(item => {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        processDirectory(fullPath);
      } else if (item.endsWith('.tsx') && !item.endsWith('.stories.tsx')) {
        const relativePath = path.relative(variantsDir, fullPath);
        if (fixImportsInFile(fullPath)) {
          console.log(`✅ Fixed: ${relativePath}`);
          fixedCount++;
        } else {
          console.log(`ℹ️  No changes: ${relativePath}`);
        }
      }
    });
  }
  
  if (fs.existsSync(variantsDir)) {
    processDirectory(variantsDir);
  } else {
    console.log('❌ Variants directory not found');
    return;
  }
  
  console.log('---');
  console.log(`🔧 Fixed ${fixedCount} variant component files`);
}

fixAllVariantImports();