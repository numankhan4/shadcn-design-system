#!/usr/bin/env node

/**
 * Convert <Source> components to MDX code blocks for Storybook 10 compatibility
 * 
 * In Storybook 10, the MDX parser has issues with JSX components containing
 * template literals. This script converts:
 * 
 * <Source
 *   language="bash"
 *   code={`...`}
 * />
 * 
 * To:
 * 
 * ```bash
 * ...
 * ```
 */

const fs = require('fs');
const path = require('path');
const glob = require('glob');

console.log('🚀 Converting <Source> components to MDX code blocks\n');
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
  let fileConversions = 0;
  
  // Regular expression to match <Source> components
  // Matches: <Source\n  language="lang"\n  code={`...`}\n/>
  const sourceRegex = /<Source\s+language="([^"]+)"\s+code=\{`([^`]*)`\}\s*\/>/gs;
  
  content = content.replace(sourceRegex, (match, language, code) => {
    fileConversions++;
    totalConversions++;
    
    // Trim leading/trailing newlines from the code
    const trimmedCode = code.replace(/^\n+/, '').replace(/\n+$/, '');
    
    // Convert to MDX code block
    return `\`\`\`${language}\n${trimmedCode}\n\`\`\``;
  });
  
  if (fileConversions > 0) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`✅ Converted ${fileConversions} <Source> component(s)`);
    totalFilesModified++;
  } else {
    console.log('ℹ️  No <Source> components found');
  }
});

console.log('\n' + '='.repeat(70) + '\n');
console.log('✨ Conversion Complete!\n');
console.log('📊 Summary:');
console.log(`   • Total files processed: ${files.length}`);
console.log(`   • Files modified: ${totalFilesModified}`);
console.log(`   • Total conversions: ${totalConversions}\n`);
console.log('⚠️  Note: Please review the changes and restart Storybook.');
console.log('   The import line for Source can be removed if no longer needed.');
