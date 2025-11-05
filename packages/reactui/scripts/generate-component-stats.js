/**
 * Generate component statistics for Storybook documentation
 * This script counts components in Basic, Extended, and Hooks folders
 */

const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '../src');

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

function countDirectories(dirPath) {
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

function countComponentFiles(dirPath, extensions = ['.tsx', '.ts']) {
  if (!fs.existsSync(dirPath)) {
    return 0;
  }

  try {
    const files = fs.readdirSync(dirPath);
    return files.filter(file => {
      const ext = path.extname(file);
      return extensions.includes(ext) && !file.includes('.test') && !file.includes('.stories') && file !== 'index.ts' && file !== 'index.tsx';
    }).length;
  } catch (error) {
    console.error(`Error reading directory ${dirPath}:`, error);
    return 0;
  }
}

// Count components
const basicCount = countFiles(path.join(srcDir, 'components/ui'));
const extendedCount = countComponentFiles(path.join(srcDir, 'components/extended'));
const hooksCount = countFiles(path.join(srcDir, 'hooks'), ['.ts']) - 1; // Exclude index.ts

const totalComponents = basicCount + extendedCount;
const totalAll = basicCount + extendedCount + hooksCount;

const stats = {
  basic: basicCount,
  extended: extendedCount,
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
