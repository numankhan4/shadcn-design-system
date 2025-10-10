#!/usr/bin/env node

/**
 * Fix MDX code blocks for Storybook 10 / MDX v3 compatibility
 * 
 * MDX v3 is strict about:
 * 1. No blank lines immediately after opening code fence
 * 2. No blank lines immediately before closing code fence
 */

const fs = require('fs');
const path = require('path');
const glob = require('glob');

console.log('🚀 Fixing MDX code block formatting for Storybook 10\n');
console.log('='.repeat(70) + '\n');

// Find all MDX files
const pattern = 'src/stories/**/*.mdx';
const files = glob.sync(pattern, { cwd: path.join(__dirname, '..'), absolute: true });

console.log(`📦 Found ${files.length} MDX file(s)\n`);

let totalFilesModified = 0;
let totalFixes = 0;

files.forEach(file => {
  const relativePath = path.relative(process.cwd(), file);
  console.log(`\n📝 Processing: ${relativePath}`);
  
  let content = fs.readFileSync(file, 'utf8');
  const originalContent = content;
  let fileFixes = 0;
  
  // Fix: Remove blank lines immediately after opening fence
  // Pattern: ```language\n\n -> ```language\n
  const afterFenceRegex = /(```[a-z]*)\n\n+/g;
  const afterMatches = content.match(afterFenceRegex);
  if (afterMatches) {
    content = content.replace(afterFenceRegex, '$1\n');
    fileFixes += afterMatches.length;
    console.log(`  ✓ Fixed ${afterMatches.length} blank line(s) after opening fence`);
  }
  
  // Fix: Remove blank lines immediately before closing fence
  // Pattern: \n\n``` -> \n```
  const beforeFenceRegex = /\n\n+(```\s*$)/gm;
  const beforeMatches = content.match(beforeFenceRegex);
  if (beforeMatches) {
    content = content.replace(beforeFenceRegex, '\n$1');
    fileFixes += beforeMatches.length;
    console.log(`  ✓ Fixed ${beforeMatches.length} blank line(s) before closing fence`);
  }
  
  if (fileFixes > 0) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`✅ Total: ${fileFixes} fix(es) applied`);
    totalFilesModified++;
    totalFixes += fileFixes;
  } else {
    console.log('ℹ️  No formatting issues found');
  }
});

console.log('\n' + '='.repeat(70) + '\n');
console.log('✨ Fixing Complete!\n');
console.log('📊 Summary:');
console.log(`   • Total files processed: ${files.length}`);
console.log(`   • Files modified: ${totalFilesModified}`);
console.log(`   • Total fixes applied: ${totalFixes}\n`);
console.log('⚠️  Note: Restart Storybook to see the changes.');
