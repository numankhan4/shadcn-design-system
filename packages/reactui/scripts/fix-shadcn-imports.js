// scripts/fix-shadcn-imports.js
// Run this after adding/updating shadcn components to fix cn import paths

const fs = require('fs');
const path = require('path');

const componentsDir = path.join(__dirname, '../src/components/ui');
const importPattern = /import\s+\{\s*cn\s*\}\s+from\s+["']src\/lib\/utils["'];?/g;
const correctImport = 'import { cn } from "../../utils/cn";';

fs.readdirSync(componentsDir).forEach(file => {
  if (file.endsWith('.tsx') || file.endsWith('.ts')) {
    const filePath = path.join(componentsDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    if (importPattern.test(content)) {
      content = content.replace(importPattern, correctImport);
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Fixed cn import in: ${file}`);
    }
  }
});
