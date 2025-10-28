#!/usr/bin/env node

/**
 * Script to update lucide-react imports to @c4/icons/lucide-icon in Extended components
 * and add "Icon" suffix to icon names that don't have it
 * Usage: node scripts/update-lucide-imports-extended.js
 */

const fs = require('fs');
const path = require('path');

const extendedFolder = path.join(__dirname, '..', 'src', 'components', 'extended');
let filesUpdated = 0;
let totalReplacements = 0;
let iconSuffixAdded = 0;

console.log('\x1b[36m%s\x1b[0m', 'Updating lucide-react imports to @c4/icons/lucide-icon in Extended components...');
console.log('\x1b[90m%s\x1b[0m', `Scanning folder: ${extendedFolder}`);
console.log('');

// Get all .tsx and .ts files in the extended folder
function getFiles(dir, extensions) {
  const files = [];
  const items = fs.readdirSync(dir);
  
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isFile() && extensions.some(ext => item.endsWith(ext))) {
      files.push(fullPath);
    }
  }
  
  return files;
}

// Function to add Icon suffix to import names that don't have it
function addIconSuffix(content) {
  let updated = content;
  const replacements = new Map(); // Track old name -> new name
  
  // Match import statements from @c4/icons/lucide-icon or lucide-react
  const importRegex = /import\s+\{([^}]+)\}\s+from\s+["'](?:@c4\/icons\/lucide-icon|lucide-react)["']/g;
  
  // First pass: identify imports that need Icon suffix
  let match;
  const originalContent = content;
  importRegex.lastIndex = 0; // Reset regex
  
  while ((match = importRegex.exec(originalContent)) !== null) {
    const imports = match[1];
    const importList = imports.split(',').map(i => i.trim());
    
    importList.forEach(importName => {
      // Skip if already ends with Icon
      if (!importName.endsWith('Icon')) {
        replacements.set(importName, importName + 'Icon');
      }
    });
  }
  
  // Second pass: replace in imports and throughout the file
  if (replacements.size > 0) {
    // Update import statements (both lucide-react and @c4/icons/lucide-icon)
    importRegex.lastIndex = 0; // Reset regex
    updated = updated.replace(importRegex, (match, imports) => {
      const importList = imports.split(',').map(i => i.trim());
      const updatedImports = importList.map(importName => {
        return replacements.get(importName) || importName;
      });
      
      return `import { ${updatedImports.join(', ')} } from "@c4/icons/lucide-icon"`;
    });
    
    // Update all usages in the file - only in JSX/component contexts
    replacements.forEach((newName, oldName) => {
      // Escape special regex characters in the old name
      const escapedOldName = oldName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      
      // Match only in JSX component contexts:
      // 1. <OldName (opening tag)
      // 2. </OldName (closing tag)
      // 3. {OldName} or { OldName } (in expressions)
      const patterns = [
        new RegExp(`<${escapedOldName}(?=\\s|>|/)`, 'g'),        // <OldName
        new RegExp(`</${escapedOldName}>`, 'g'),                 // </OldName>
        new RegExp(`\\{\\s*${escapedOldName}\\s*\\}`, 'g'),     // {OldName} or { OldName }
      ];
      
      patterns.forEach(pattern => {
        updated = updated.replace(pattern, (match) => {
          return match.replace(oldName, newName);
        });
      });
    });
  }
  
  return { content: updated, count: replacements.size };
}

const files = getFiles(extendedFolder, ['.tsx', '.ts']);

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const originalContent = content;
  
  // Replace both single and double quote imports
  let updatedContent = content.replace(/from "lucide-react"/g, 'from "@c4/icons/lucide-icon"');
  updatedContent = updatedContent.replace(/from 'lucide-react'/g, 'from "@c4/icons/lucide-icon"');
  
  // Add Icon suffix to imports
  const result = addIconSuffix(updatedContent);
  updatedContent = result.content;
  
  // Check if any changes were made
  if (updatedContent !== originalContent) {
    const lucideMatches = (originalContent.match(/from ["']lucide-react["']/g) || []).length;
    totalReplacements += lucideMatches;
    iconSuffixAdded += result.count;
    
    // Write the updated content back to the file
    fs.writeFileSync(file, updatedContent, 'utf8');
    
    filesUpdated++;
    const changes = [];
    if (lucideMatches > 0) changes.push(`${lucideMatches} import(s)`);
    if (result.count > 0) changes.push(`${result.count} Icon suffix(es)`);
    
    console.log('\x1b[32m%s\x1b[0m', `✓ Updated: ${path.basename(file)} (${changes.join(', ')})`);
  }
}

console.log('');
console.log('\x1b[36m%s\x1b[0m', 'Summary:');
console.log('\x1b[37m%s\x1b[0m', `  Files updated: ${filesUpdated}`);
console.log('\x1b[37m%s\x1b[0m', `  Import replacements: ${totalReplacements}`);
console.log('\x1b[37m%s\x1b[0m', `  Icon suffixes added: ${iconSuffixAdded}`);

if (filesUpdated === 0) {
  console.log('');
  console.log('\x1b[33m%s\x1b[0m', 'No files needed updating. All imports are already correct');
}
