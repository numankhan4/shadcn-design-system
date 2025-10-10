const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Find all MDX files except Maintenance.mdx (working) and Theming.mdx (no styles)
const mdxFiles = glob.sync('src/stories/**/*.mdx', { cwd: __dirname.replace(/scripts$/, '') })
  .filter(f => !f.includes('Maintenance.mdx') && !f.includes('Theming.mdx'));

console.log(`🔍 Found ${mdxFiles.length} MDX files to process\n`);

let totalRemoved = 0;

mdxFiles.forEach(file => {
  const filePath = path.join(__dirname.replace(/scripts$/, ''), file);
  let content = fs.readFileSync(filePath, 'utf8');
  const originalContent = content;
  
  // Count inline styles before removal
  const styleMatches = content.match(/ style="[^"]*"/g) || [];
  const styleCount = styleMatches.length;
  
  if (styleCount > 0) {
    // Remove all inline style attributes
    content = content.replace(/ style="[^"]*"/g, '');
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✅ Removed ${styleCount} inline styles from ${file}`);
    totalRemoved += styleCount;
  }
});

console.log(`\n🎉 Total inline styles removed: ${totalRemoved}`);
console.log(`\n💡 Note: Elements will now use default styles or CSS classes from mdx-styles.css`);
