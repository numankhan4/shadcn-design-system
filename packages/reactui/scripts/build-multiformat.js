#!/usr/bin/env node

/**
 * Build script for @c4/reactui
 * Generates CJS and ESM formats with proper folder structure
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const distDir = 'dist/src';

console.log('🔨 Building @c4/reactui...\n');

// Clean dist
console.log('🧹 Cleaning dist folder...');
if (fs.existsSync(distDir)) {
  execSync(`rmdir /s /q "${distDir}" 2>nul || rm -rf "${distDir}"`);
}
fs.mkdirSync(distDir, { recursive: true });

// Run tsc to generate all files
console.log('📝 Transpiling TypeScript...');
execSync('tsc', { stdio: 'inherit' });

// Convert ESM to CJS where needed (dual format)
console.log('🔄 Converting to dual format (CJS + ESM)...');
const convertToCSJ = (filePath) => {
  const content = fs.readFileSync(filePath, 'utf-8');
  const cjsPath = filePath.replace(/\.js$/, '.cjs');
  
  // Convert imports to requires
  const cjsContent = content
    .replace(/import\s+({[^}]*}|[*\s]*\w+)\s+from\s+['"]([^'"]+)['"]/g, (match, imports, source) => {
      return `const ${imports.trim()} = require('${source}');`;
    })
    .replace(/export\s+({[^}]*}|default|const|function|class)/g, (match) => {
      if (match.includes('export default')) {
        return 'module.exports =';
      }
      return 'module.exports =';
    });
  
  fs.writeFileSync(cjsPath, cjsContent);
  console.log(`  ✓ Created ${path.basename(cjsPath)}`);
};

// Also create .mjs files for ESM
console.log('📦 Creating ESM files (.mjs)...');
const walkDir = (dir) => {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      walkDir(filePath);
    } else if (file.endsWith('.js') && !file.endsWith('.d.ts')) {
      // Create .mjs version
      const mjsPath = filePath.replace(/\.js$/, '.mjs');
      fs.copyFileSync(filePath, mjsPath);
      console.log(`  ✓ Created ${path.basename(mjsPath)}`);
    }
  });
};

walkDir(distDir);

console.log('\n✅ TypeScript transpilation complete!\n');
