#!/usr/bin/env node

/**
 * Convert JSX className to HTML class for MDX v3 compatibility
 * 
 * MDX v3 prefers HTML attributes over JSX syntax in mixed content
 */

const fs = require('fs');
const path = require('path');
const glob = require('glob');

console.log('🚀 Converting className to class for MDX v3\n');
console.log('='.repeat(70) + '\n');

// Find all MDX files
const pattern = 'src/stories/**/*.mdx';
const files = glob.sync(pattern, { cwd: path.join(__dirname, '..'), absolute: true });

console.log(`📦 Found ${files.length} MDX file(s)\n`);

let totalFilesModified = 0;
let totalConversions = 0;

files.forEach(file => {
  const relativePath = path.relative(process.cwd(), file);
  console.log(`\n📝 Processing: ${relativePath}`);
  
  let content = fs.readFileSync(file, 'utf8');
  const originalContent = content;
  
  // Count occurrences before replacement
  const matches = content.match(/className="/g);
  const count = matches ? matches.length : 0;
  
  if (count > 0) {
    // Replace all className=" with class="
    content = content.replace(/className="/g, 'class="');
    
    fs.writeFileSync(file, content, 'utf8');
    console.log(`✅ Converted ${count} className → class`);
    totalFilesModified++;
    totalConversions += count;
  } else {
    console.log('ℹ️  No className attributes found');
  }
});

console.log('\n' + '='.repeat(70) + '\n');
console.log('✨ Conversion Complete!\n');
console.log('📊 Summary:');
console.log(`   • Total files processed: ${files.length}`);
console.log(`   • Files modified: ${totalFilesModified}`);
console.log(`   • Total conversions: ${totalConversions}\n`);
console.log('⚠️  Note: Restart Storybook to see the changes.');
