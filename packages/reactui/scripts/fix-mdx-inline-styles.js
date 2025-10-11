const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Find all MDX files
const mdxFiles = glob.sync('src/stories/**/*.mdx', { cwd: __dirname.replace(/scripts$/, '') });

console.log(`🔍 Found ${mdxFiles.length} MDX files to check\n`);

let totalFixed = 0;

mdxFiles.forEach(file => {
  const filePath = path.join(__dirname.replace(/scripts$/, ''), file);
  let content = fs.readFileSync(filePath, 'utf8');
  const originalContent = content;
  
  // Fix inline styles with single-quoted values
  // Pattern: style="prop: 'value'; prop2: 'value2'"
  // Replace with: style="prop: value; prop2: value2"
  content = content.replace(/style="([^"]*)"/g, (match, styleContent) => {
    // Remove all single quotes from within the style attribute
    const fixedStyle = styleContent.replace(/'/g, '');
    return `style="${fixedStyle}"`;
  });
  
  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    const changes = (originalContent.match(/style="[^"]*'[^"]*'/g) || []).length;
    console.log(`✅ Fixed ${changes} inline styles in ${file}`);
    totalFixed += changes;
  }
});

console.log(`\n🎉 Total inline styles fixed: ${totalFixed}`);
