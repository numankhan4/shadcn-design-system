// fix-story-imports.js
// This script fixes imports in story files to avoid the resizable component issue

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storiesDir = path.join(__dirname, '../../reactui/src/stories/Components/Variants');

function fixStoryImports() {
  console.log('🔧 Fixing imports in story files...');
  console.log('---');
  
  let fixedCount = 0;
  
  function processDirectory(dir) {
    const items = fs.readdirSync(dir);
    
    items.forEach(item => {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        processDirectory(fullPath);
      } else if (item.endsWith('.stories.tsx')) {
        const relativePath = path.relative(storiesDir, fullPath);
        let content = fs.readFileSync(fullPath, 'utf-8');
        let modified = false;
        
        // Fix any remaining @c4/reactui imports in story files
        const originalContent = content;
        content = content.replace(/from\s*'@c4\/reactui'/g, "from '../../../../components/ui/Input'");
        
        if (content !== originalContent) {
          fs.writeFileSync(fullPath, content);
          modified = true;
        }
        
        if (modified) {
          console.log(`✅ Fixed: ${relativePath}`);
          fixedCount++;
        } else {
          console.log(`ℹ️  No issues: ${relativePath}`);
        }
      }
    });
  }
  
  if (fs.existsSync(storiesDir)) {
    processDirectory(storiesDir);
  } else {
    console.log('❌ Stories directory not found');
    return;
  }
  
  console.log('---');
  console.log(`🔧 Fixed ${fixedCount} story files`);
}

fixStoryImports();