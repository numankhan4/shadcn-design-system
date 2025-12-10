#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, '../dist');

function addUseClientDirective(file) {
  try {
    let content = fs.readFileSync(file, 'utf8');
    
    // Skip if already has "use client"
    if (content.includes('"use client"')) {
      return;
    }
    
    // Add "use client" at the top for .js/.jsx files in components
    if (file.includes('components/') || file.includes('variants/')) {
      // Check if it imports React hooks
      if (content.includes('useState') || 
          content.includes('useEffect') || 
          content.includes('useContext') ||
          content.includes('useCallback')) {
        content = '"use client";\n\n' + content;
        fs.writeFileSync(file, content, 'utf8');
        console.log(`✓ Added "use client" to ${path.relative(distDir, file)}`);
      }
    }
  } catch (err) {
    console.error(`Error processing ${file}:`, err.message);
  }
}

function walkDir(dir) {
  try {
    const files = fs.readdirSync(dir);
    
    files.forEach(file => {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      
      if (stat.isDirectory()) {
        walkDir(filePath);
      } else if (file.endsWith('.js') || file.endsWith('.jsx')) {
        addUseClientDirective(filePath);
      }
    });
  } catch (err) {
    // Directory might not exist yet
  }
}

if (fs.existsSync(distDir)) {
  console.log('Adding "use client" directives to client components...');
  walkDir(distDir);
  console.log('✓ Done!');
} else {
  console.log('dist/ directory not found. Skipping...');
}
