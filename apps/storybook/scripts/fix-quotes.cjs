#!/usr/bin/env node
/**
 * Fix quote mismatches in import statements
 * Finds imports that start with ' but end with " and fixes them
 */

const fs = require('fs');
const path = require('path');
const glob = require('glob');

const storiesDir = path.join(__dirname, '../stories');

// Find all .tsx and .ts files
const pattern = path.join(storiesDir, '**/*.{tsx,ts}').replace(/\\/g, '/');
const files = glob.sync(pattern);

let fixedCount = 0;

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf-8');
  const originalContent = content;
  
  // Fix imports that have mismatched quotes: from '@c4/reactui/xxx" -> from '@c4/reactui/xxx'
  content = content.replace(/from\s+['"]@c4\/reactui\/([^'"]+)"/g, "from '@c4/reactui/$1'");
  
  // Fix imports that have mismatched quotes: from "@c4/reactui/xxx' -> from "@c4/reactui/xxx"
  content = content.replace(/from\s+["']@c4\/reactui\/([^'"]+)'/g, 'from "@c4/reactui/$1"');
  
  if (content !== originalContent) {
    fs.writeFileSync(file, content, 'utf-8');
    console.log(`Fixed: ${path.relative(storiesDir, file)}`);
    fixedCount++;
  }
});

console.log(`\n✅ Fixed ${fixedCount} files`);
