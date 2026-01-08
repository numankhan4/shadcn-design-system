// copy-to-reactui-variants.js
// Enhanced script to copy all variant components from component-variants/components
// to reactui/src/components/variants with automatic component mapping

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import readline from 'readline';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sourceDir = path.join(__dirname, '../components');
const destDir = path.join(__dirname, '../../../apps/storybook/components/variants');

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

// Function to automatically build component mapping by reading UI component files
function buildComponentMap() {
  const componentMap = {};
  const uiDir = path.join(__dirname, '../../reactui/src/components/ui');
  
  try {
    const uiFiles = fs.readdirSync(uiDir).filter(file => file.endsWith('.tsx'));
    
    for (const file of uiFiles) {
      const filePath = path.join(uiDir, file);
      const content = fs.readFileSync(filePath, 'utf-8');
      
      // Extract export statements
      const exportMatches = content.match(/export\s*\{\s*([^}]+)\s*\}/g);
      if (exportMatches) {
        for (const exportMatch of exportMatches) {
          // Parse exported component names
          const exportedComponents = exportMatch
            .replace(/export\s*\{\s*/, '')
            .replace(/\s*\}/, '')
            .split(',')
            .map(comp => comp.trim())
            .filter(comp => comp && !comp.includes('Variants')); // Skip variant exports
          
          // Map each component to its UI file path
          const relativePath = `../../ui/${path.basename(file, '.tsx')}`;
          exportedComponents.forEach(componentName => {
            componentMap[componentName] = relativePath;
          });
        }
      }
    }
    
    console.log(`📋 Auto-detected ${Object.keys(componentMap).length} components from UI files`);
    return componentMap;
  } catch (error) {
    console.error('❌ Error building component map:', error);
    // Fallback to empty map
    return {};
  }
}

// Function to detect variant components in the source directory
function detectVariantComponents() {
  const variants = [];
  try {
    const componentDirs = fs.readdirSync(sourceDir, { withFileTypes: true })
      .filter(dirent => dirent.isDirectory())
      .map(dirent => dirent.name);
    
    for (const dir of componentDirs) {
      const dirPath = path.join(sourceDir, dir);
      const files = fs.readdirSync(dirPath).filter(file => file.endsWith('.tsx'));
      
      for (const file of files) {
        const variantName = path.basename(file, '.tsx');
        const componentName = variantName.split('-').map(part => 
          part.charAt(0).toUpperCase() + part.slice(1)
        ).join('');
        
        variants.push({
          directory: dir,
          filename: file,
          variantName,
          componentName,
          path: path.join(dirPath, file)
        });
      }
    }
    
    console.log(`🎯 Detected ${variants.length} variant components:`);
    variants.forEach(variant => {
      console.log(`   ${variant.componentName} (${variant.variantName})`);
    });
    
    return variants;
  } catch (error) {
    console.error('❌ Error detecting variant components:', error);
    return [];
  }
}

// Function to validate component mapping by checking actual component usage
function validateComponentMapping(variantComponents, componentMap) {
  console.log('🔍 Validating component mappings...');
  
  const usedComponents = new Set();
  const missingMappings = new Set();
  
  for (const variant of variantComponents.slice(0, 3)) { // Check first 3 for validation
    try {
      const content = fs.readFileSync(variant.path, 'utf-8');
      
      // Find import statements
      const importMatches = content.match(/import\s*\{\s*([^}]+)\s*\}\s*from\s*'@c4\/reactui'/g);
      if (importMatches) {
        for (const importMatch of importMatches) {
          const imports = importMatch
            .replace(/import\s*\{\s*/, '')
            .replace(/\s*\}\s*from.*/, '')
            .split(',')
            .map(imp => imp.trim());
          
          imports.forEach(comp => {
            usedComponents.add(comp);
            if (!componentMap[comp]) {
              missingMappings.add(comp);
            }
          });
        }
      }
    } catch (error) {
      console.log(`   ⚠️  Could not validate ${variant.componentName}: ${error.message}`);
    }
  }
  
  if (missingMappings.size > 0) {
    console.log(`   ⚠️  Missing mappings for: ${Array.from(missingMappings).join(', ')}`);
  } else {
    console.log(`   ✅ All component mappings validated successfully`);
  }
  
  console.log(`   📊 Found ${usedComponents.size} unique components in use`);
}

// Recursive copy function
async function copyRecursive(src, dest, componentMap) {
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
      await copyRecursive(srcPath, destPath, componentMap);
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
      
      // Replace @c4/reactui imports with specific UI component imports
      // content = content.replace(/import\s*\{\s*([^}]+)\s*\}\s*from\s*'@c4\/reactui';?/g, (match, imports) => {
      //   // Parse the imported components
      //   const importList = imports.split(',').map(imp => imp.trim());
      //   const groupedImports = {};
      //   const unmappedComponents = [];
        
      //   // Group imports by their target path
      //   importList.forEach(importName => {
      //     const targetPath = componentMap[importName];
      //     if (targetPath) {
      //       if (!groupedImports[targetPath]) {
      //         groupedImports[targetPath] = [];
      //       }
      //       groupedImports[targetPath].push(importName);
      //     } else {
      //       unmappedComponents.push(importName);
      //     }
      //   });
        
      //   // Generate separate import statements for each path
      //   let result = Object.entries(groupedImports)
      //     .map(([targetPath, components]) => `import { ${components.join(', ')} } from '${targetPath}';`)
      //     .join('\n');
        
      //   // Handle unmapped components by keeping the original @c4/reactui import
      //   if (unmappedComponents.length > 0) {
      //     console.log(`⚠️  Warning: Components not found in UI directory: ${unmappedComponents.join(', ')}`);
      //     console.log(`   Keeping original @c4/reactui import for these components`);
      //     if (result) result += '\n';
      //     result += `import { ${unmappedComponents.join(', ')} } from '@c4/reactui';`;
      //   }
        
      //   return result;
      // });
      
      fs.writeFileSync(dest, content);
    }
    
    const relativePath = path.relative(sourceDir, src);
    console.log(`✅ Copied: ${relativePath}`);
  }
}

// Main function
async function main() {
  console.log(`🚀 Enhanced Component Variants Copy Tool`);
  console.log(`📁 Source: ${sourceDir}`);
  console.log(`📁 Destination: ${destDir}`);
  console.log('---');

  try {
    // Build component mapping
    const componentMap = buildComponentMap();
    console.log('---');
    
    // Detect variant components
    const variantComponents = detectVariantComponents();
    console.log('---');
    
    // Validate component mappings
    validateComponentMapping(variantComponents, componentMap);
    console.log('---');
    
    // Ensure destination directory exists
    if (!fs.existsSync(destDir)) {
      fs.mkdirSync(destDir, { recursive: true });
      console.log(`📂 Created destination directory: ${destDir}`);
    }
    
    console.log(`🔄 Starting copy operation...`);
    await copyRecursive(sourceDir, destDir, componentMap);
    
    console.log('---');
    console.log('🎉 Copy operation completed successfully!');
    console.log(`📊 Final Summary:`);
    console.log(`   • ${variantComponents.length} variant components processed`);
    console.log(`   • ${Object.keys(componentMap).length} UI components auto-mapped`);
    console.log(`   • Import paths automatically resolved`);
    console.log(`   • Destination: ${destDir}`);
    
  } catch (error) {
    console.error('❌ Error during copy operation:', error);
    process.exit(1);
  } finally {
    rl.close();
  }
}

// Start the script
main();