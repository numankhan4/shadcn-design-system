#!/usr/bin/env node

/**
 * Convert JSX inline styles to HTML inline styles for MDX v3 compatibility
 * 
 * Converts: style={{ color: 'red', margin: 0 }}
 * To: style="color: red; margin: 0"
 */

const fs = require('fs');
const path = require('path');
const glob = require('glob');

console.log('🚀 Converting JSX inline styles to HTML format for MDX v3\n');
console.log('='.repeat(70) + '\n');

// Find all MDX files
const pattern = 'src/stories/**/*.mdx';
const files = glob.sync(pattern, { cwd: path.join(__dirname, '..'), absolute: true });

console.log(`📦 Found ${files.length} MDX file(s)\n`);

let totalFilesModified = 0;
let totalConversions = 0;

// Helper function to convert JSX style object to HTML style string
function convertStyleObject(styleContent) {
  // Remove outer braces and trim
  let cleaned = styleContent.trim();
  if (cleaned.startsWith('{') && cleaned.endsWith('}')) {
    cleaned = cleaned.slice(1, -1).trim();
  }
  
  // Convert JS object notation to CSS
  // This is a simple conversion - may not handle all complex cases
  let cssStyle = cleaned
    // Convert camelCase to kebab-case
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .toLowerCase()
    // Remove quotes around keys
    .replace(/['"]([a-z-]+)['"]\s*:/g, '$1:')
    // Convert number values to px where appropriate (except 0)
    .replace(/:\s*(\d+)(?![0-9.])/g, ': $1px')
    // Fix 0px back to 0
    .replace(/:\s*0px/g, ': 0')
    // Remove trailing commas
    .replace(/,\s*(?=\w)/g, '; ')
    .replace(/,\s*$/, '')
    // Ensure semicolons between properties
    .replace(/([^;])\s+([a-z-]+:)/g, '$1; $2');
  
  return cssStyle.trim();
}

files.forEach(file => {
  const relativePath = path.relative(process.cwd(), file);
  console.log(`\n📝 Processing: ${relativePath}`);
  
  let content = fs.readFileSync(file, 'utf8');
  let fileConversions = 0;
  
  // Match style={{ ... }} with proper handling of nested braces
  const styleRegex = /style=\{\{([^}]+(?:\}[^}]+)*)\}\}/g;
  
  let match;
  const replacements = [];
  
  while ((match = styleRegex.exec(content)) !== null) {
    const fullMatch = match[0];
    const styleContent = match[1];
    
    try {
      const htmlStyle = convertStyleObject(styleContent);
      replacements.push({
        from: fullMatch,
        to: `style="${htmlStyle}"`
      });
      fileConversions++;
    } catch (e) {
      console.log(`  ⚠️  Could not convert: ${fullMatch.substring(0, 50)}...`);
    }
  }
  
  // Apply replacements
  replacements.forEach(({ from, to }) => {
    content = content.replace(from, to);
  });
  
  if (fileConversions > 0) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`✅ Converted ${fileConversions} inline style(s)`);
    totalFilesModified++;
    totalConversions += fileConversions;
  } else {
    console.log('ℹ️  No JSX inline styles found');
  }
});

console.log('\n' + '='.repeat(70) + '\n');
console.log('✨ Conversion Complete!\n');
console.log('📊 Summary:');
console.log(`   • Total files processed: ${files.length}`);
console.log(`   • Files modified: ${totalFilesModified}`);
console.log(`   • Total conversions: ${totalConversions}\n`);
console.log('⚠️  Note: Some complex nested styles may need manual adjustment.');
console.log('   Restart Storybook to see the changes.');
