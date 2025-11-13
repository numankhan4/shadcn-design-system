// copy-to-reactui-variants.js
// This script copies all variant components from component-variants/components
// to reactui/src/stories/Components/Variants

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import readline from 'readline';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sourceDir = path.join(__dirname, '../components');
const destDir = path.join(__dirname, '../../reactui/src/components/variants');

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

let overrideAll = false;
let skipAll = false;

// Recursive copy function
async function copyRecursive(src, dest) {
  const stats = fs.statSync(src);
  
  if (stats.isDirectory()) {
    // Create directory if it doesn't exist
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    
    // Copy all contents
    const items = fs.readdirSync(src);
    for (const item of items) {
      const srcPath = path.join(src, item);
      const destPath = path.join(dest, item);
      await copyRecursive(srcPath, destPath);
    }
  } else {
    // Skip .stories.tsx files if they already exist
    if (dest.endsWith('.stories.tsx') && fs.existsSync(dest)) {
      const relativePath = path.relative(sourceDir, src);
      console.log(`📚 Skipped story file (preserving existing): ${relativePath}`);
      return;
    }
    
    // Check if file already exists
    if (fs.existsSync(dest) && !overrideAll && !skipAll) {
      const relativePath = path.relative(sourceDir, src);
      console.log(`\n⚠️  File already exists: ${relativePath}`);
      
      while (true) {
        const answer = await askQuestion(
          'Choose action: (o)verride, (s)kip, override (a)ll, s(k)ip all: '
        );
        
        const choice = answer.toLowerCase().trim();
        if (choice === 'o' || choice === 'override') {
          break; // Continue to copy
        } else if (choice === 's' || choice === 'skip') {
          console.log(`⏭️  Skipped: ${relativePath}`);
          return; // Skip this file
        } else if (choice === 'a' || choice === 'all') {
          overrideAll = true;
          console.log('🔄 Will override all remaining files');
          break; // Continue to copy
        } else if (choice === 'k' || choice === 'skipall') {
          skipAll = true;
          console.log('⏭️  Will skip all remaining files');
          return; // Skip this file
        } else {
          console.log('Invalid choice. Please enter o, s, a, or k');
        }
      }
    } else if (skipAll) {
      const relativePath = path.relative(sourceDir, src);
      console.log(`⏭️  Skipped: ${relativePath}`);
      return;
    }
    
    // Copy file
    fs.copyFileSync(src, dest);
    
    // Fix imports in the copied file if it's a component file
    if (dest.endsWith('.tsx') && !dest.endsWith('.stories.tsx')) {
      let content = fs.readFileSync(dest, 'utf-8');
      
      // Fix @c4/reactui imports to specific UI component paths
      // Map of component names to their UI paths
      const componentMap = {
        'Avatar': '../../ui/avatar',
        'AvatarImage': '../../ui/avatar',
        'AvatarFallback': '../../ui/avatar',
        'Button': '../../ui/Button',
        'Input': '../../ui/Input',
        'Label': '../../ui/label',
        'RadioGroup': '../../ui/radio-group',
        'RadioGroupItem': '../../ui/radio-group',
        'Select': '../../ui/select',
        'SelectContent': '../../ui/select',
        'SelectItem': '../../ui/select',
        'SelectTrigger': '../../ui/select',
        'SelectValue': '../../ui/select',
        'Pagination': '../../ui/pagination',
        'PaginationContent': '../../ui/pagination',
        'PaginationItem': '../../ui/pagination',
        'PaginationLink': '../../ui/pagination',
        'PaginationNext': '../../ui/pagination',
        'PaginationPrevious': '../../ui/pagination',
        'PaginationEllipsis': '../../ui/pagination'
      };
      
      // Replace @c4/reactui imports with specific UI component imports
      content = content.replace(/import\s*\{\s*([^}]+)\s*\}\s*from\s*'@c4\/reactui';?/g, (match, imports) => {
        // Parse the imported components
        const importList = imports.split(',').map(imp => imp.trim());
        const groupedImports = {};
        
        // Group imports by their target path
        importList.forEach(importName => {
          const targetPath = componentMap[importName];
          if (targetPath) {
            if (!groupedImports[targetPath]) {
              groupedImports[targetPath] = [];
            }
            groupedImports[targetPath].push(importName);
          }
        });
        
        // Generate separate import statements for each path
        return Object.entries(groupedImports)
          .map(([targetPath, components]) => `import { ${components.join(', ')} } from '${targetPath}';`)
          .join('\n');
      });
      
      fs.writeFileSync(dest, content);
    }
    
    const relativePath = path.relative(sourceDir, src);
    console.log(`✅ Copied: ${relativePath}`);
  }
}

// Ensure destination directory exists
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

// Copy all components
console.log(`📁 Copying from: ${sourceDir}`);
console.log(`📁 Copying to: ${destDir}`);
console.log('---');

async function main() {
  try {
    await copyRecursive(sourceDir, destDir);
    console.log('---');
    console.log('✅ Copy operation completed!');
  } catch (error) {
    console.error('❌ Error during copy:', error);
  } finally {
    rl.close();
  }
}

main();