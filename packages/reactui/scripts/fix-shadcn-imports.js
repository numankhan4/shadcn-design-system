// scripts/fix-shadcn-imports.js
// Run this after adding/updating shadcn components to fix cn import paths


// Enhanced script: Fixes all shadcn/ui import paths to be relative, and fixes cn import
const fs = require('fs');
const path = require('path');

const componentsDir = path.join(__dirname, '../src/components/ui');

// Helper: get all .tsx/.ts files in componentsDir
function getComponentFiles(dir) {
  return fs.readdirSync(dir).filter(f => f.endsWith('.tsx') || f.endsWith('.ts'));
}

// Helper: get filename without extension
function baseNameNoExt(file) {
  return path.basename(file, path.extname(file));
}

// Build a map of all component files (case-insensitive)
const files = getComponentFiles(componentsDir);
const fileMap = {};
files.forEach(f => {
  fileMap[baseNameNoExt(f).toLowerCase()] = f;
});

files.forEach(file => {
  const filePath = path.join(componentsDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  // 1. Fix cn import
  const cnImportPattern = /import\s+\{\s*cn\s*\}\s+from\s+["']src\/lib\/utils["'];?/g;
  if (cnImportPattern.test(content)) {
    content = content.replace(cnImportPattern, 'import { cn } from "../../utils/cn";');
    changed = true;
    console.log(`Fixed cn import in: ${file}`);
  }

  // 2. Fix all imports from src/components/ui/* to relative ./
  // Handles both Button and button (case-insensitive)
  const importUiPattern = /import\s+\{?\s*([\w,\s*]+)\s*\}?\s+from\s+["']src\/components\/ui\/(\w+)["'];?/gi;
  content = content.replace(importUiPattern, (match, imports, importFile) => {
    // If importing self, skip
    if (baseNameNoExt(file).toLowerCase() === importFile.toLowerCase()) return match;
    // Find actual file name (case-insensitive)
    const actualFile = fileMap[importFile.toLowerCase()];
    if (actualFile) {
      // Use ./ActualFileName (preserve case, no extension)
      const relPath = `./${baseNameNoExt(actualFile)}`;
      changed = true;
      console.log(`Fixed shadcn/ui import in: ${file} (was: ${match.trim()})`);
      return `import { ${imports.trim()} } from "${relPath}";`;
    }
    // If not found, fallback to ./importFile
    changed = true;
    console.log(`Fixed shadcn/ui import in: ${file} (fallback, was: ${match.trim()})`);
    return `import { ${imports.trim()} } from "./${importFile}";`;
  });

  // 3. Optionally: fix index imports (import from src/components/ui)
  // Uncomment if you want to warn or fix these
  // const importUiIndexPattern = /import\s+\{?\s*([\w,\s*]+)\s*\}?\s+from\s+["']src\/components\/ui["'];?/gi;
  // ...

  if (changed) {
    fs.writeFileSync(filePath, content, 'utf8');
  }
});
