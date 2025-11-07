/**
 * Generate component statistics for Storybook documentation
 * This script intelligently counts components:
 * - UI folder: Each .tsx file is one component
 * - Extended folder: Each .tsx file + each subfolder is one component
 * - Custom folder: Each root-level subfolder is one component (nested folders count as 1)
 * - Hooks: Each .ts file (excluding index.ts)
 */

const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '../src');

/**
 * Count component files in a directory
 * Filters out test files, story files, and index files
 */
function countFiles(dirPath, extensions = ['.tsx', '.ts']) {
  if (!fs.existsSync(dirPath)) {
    return 0;
  }

  try {
    const files = fs.readdirSync(dirPath);
    return files.filter(file => {
      const ext = path.extname(file);
      return extensions.includes(ext) && !file.includes('.test') && !file.includes('.stories');
    }).length;
  } catch (error) {
    console.error(`Error reading directory ${dirPath}:`, error);
    return 0;
  }
}

/**
 * Count root-level subdirectories
 */
function countRootDirectories(dirPath) {
  if (!fs.existsSync(dirPath)) {
    return 0;
  }

  try {
    const files = fs.readdirSync(dirPath);
    return files.filter(file => {
      const fullPath = path.join(dirPath, file);
      return fs.statSync(fullPath).isDirectory();
    }).length;
  } catch (error) {
    console.error(`Error reading directory ${dirPath}:`, error);
    return 0;
  }
}

/**
 * Count components in UI folder
 * Each .tsx file is one component
 */
function countUIComponents(dirPath) {
  if (!fs.existsSync(dirPath)) {
    return 0;
  }

  try {
    const files = fs.readdirSync(dirPath);
    return files.filter(file => {
      const ext = path.extname(file);
      const fullPath = path.join(dirPath, file);
      const isDirectory = fs.statSync(fullPath).isDirectory();
      return !isDirectory && ext === '.tsx' && !file.includes('.test') && !file.includes('.stories');
    }).length;
  } catch (error) {
    console.error(`Error reading directory ${dirPath}:`, error);
    return 0;
  }
}

/**
 * Count components in Extended folder
 * Each root-level .tsx file is one component
 * Each subfolder is also counted as one component (e.g., input folder with InputEX.tsx and PasswordEX.tsx)
 */
function countExtendedComponents(dirPath) {
  if (!fs.existsSync(dirPath)) {
    return 0;
  }

  try {
    const files = fs.readdirSync(dirPath);
    let count = 0;

    files.forEach(file => {
      const fullPath = path.join(dirPath, file);
      const isDirectory = fs.statSync(fullPath).isDirectory();

      if (isDirectory) {
        // Each subfolder counts as one component
        count++;
      } else if (file.endsWith('.tsx') && !file.includes('.test') && !file.includes('.stories')) {
        // Each root-level .tsx file is one component
        count++;
      }
    });

    return count;
  } catch (error) {
    console.error(`Error reading directory ${dirPath}:`, error);
    return 0;
  }
}

/**
 * Count components in Custom folder
 * Each root-level subfolder is one component (e.g., multi-step, phone-input)
 * Nested files within each folder are part of the same component
 */
function countCustomComponents(dirPath) {
  if (!fs.existsSync(dirPath)) {
    return 0;
  }

  try {
    const files = fs.readdirSync(dirPath);
    return files.filter(file => {
      const fullPath = path.join(dirPath, file);
      return fs.statSync(fullPath).isDirectory();
    }).length;
  } catch (error) {
    console.error(`Error reading directory ${dirPath}:`, error);
    return 0;
  }
}

/**
 * Count hooks
 * Each .ts file (excluding index.ts) is one hook
 */
function countHooks(dirPath) {
  if (!fs.existsSync(dirPath)) {
    return 0;
  }

  try {
    const files = fs.readdirSync(dirPath);
    return files.filter(file => {
      return file.endsWith('.ts') && !file.includes('.test') && file !== 'index.ts';
    }).length;
  } catch (error) {
    console.error(`Error reading directory ${dirPath}:`, error);
    return 0;
  }
}

// Count components intelligently
const basicCount = countUIComponents(path.join(srcDir, 'components/ui'));
const extendedCount = countExtendedComponents(path.join(srcDir, 'components/extended'));
const customCount = countCustomComponents(path.join(srcDir, 'components/custom'));
const hooksCount = countHooks(path.join(srcDir, 'hooks'));

const totalComponents = basicCount + extendedCount;
const totalAll = basicCount + extendedCount + customCount + hooksCount;

const stats = {
  basic: basicCount,
  extended: extendedCount,
  custom: customCount,
  hooks: hooksCount,
  totalComponents,
  totalAll,
  generatedAt: new Date().toISOString(),
};

// Output as JSON
console.log(JSON.stringify(stats, null, 2));

// Also write to a JSON file for import
const outputPath = path.join(srcDir, 'stories/component-stats.json');
fs.writeFileSync(outputPath, JSON.stringify(stats, null, 2));
console.error(`Component stats written to ${outputPath}`);
