/**
 * Generate component statistics for Storybook documentation
 * Updated for apps/storybook architecture:
 * - UI folder: shadcn default components from @c4/reactui (each .tsx file is one component)
 * - Variants folder: Extended variants stored in apps/storybook/components/variants (each subfolder is one component)
 * - Custom folder: Custom components from @c4/reactui (each subfolder is one component)
 * - Hooks: Each .ts file (excluding index.ts) is one hook from @c4/reactui
 * 
 * Output:
 * - Summary with counts and totals
 * - Detailed table listing all components with serial numbers
 */

const fs = require('fs');
const path = require('path');

// Updated paths - read from reactui package and local variants
const reactuiSrcDir = path.join(__dirname, '../../../packages/reactui/src');
const localComponentsDir = path.join(__dirname, '../components');

/**
 * Get UI components (shadcn default) from @c4/reactui
 * Each .tsx file is one component
 * Returns array of component names
 */
function getUIComponents(dirPath) {
  if (!fs.existsSync(dirPath)) {
    return [];
  }

  try {
    const files = fs.readdirSync(dirPath);
    return files
      .filter(file => {
        const ext = path.extname(file);
        const fullPath = path.join(dirPath, file);
        const isDirectory = fs.statSync(fullPath).isDirectory();
        return !isDirectory && ext === '.tsx' && !file.includes('.test') && !file.includes('.stories');
      })
      .map(file => file.replace('.tsx', ''))
      .sort();
  } catch (error) {
    console.error(`Error reading UI directory ${dirPath}:`, error);
    return [];
  }
}

/**
 * Get variant components from local apps/storybook/components/variants
 * Each subfolder contains variant component files (e.g., avatar/avatar-pro.tsx)
 * Returns array of component names extracted from .tsx files
 */
function getVariantComponents(dirPath) {
  if (!fs.existsSync(dirPath)) {
    return [];
  }

  try {
    const variants = [];
    const folders = fs.readdirSync(dirPath);
    
    folders.forEach(folder => {
      const folderPath = path.join(dirPath, folder);
      if (fs.statSync(folderPath).isDirectory()) {
        const files = fs.readdirSync(folderPath);
        files.forEach(file => {
          if (file.endsWith('.tsx') && !file.includes('.test') && !file.includes('.stories')) {
            const componentName = file.replace('.tsx', '');
            variants.push(componentName);
          }
        });
      }
    });
    
    return variants.sort();
  } catch (error) {
    console.error(`Error reading variants directory ${dirPath}:`, error);
    return [];
  }
}

/**
 * Get custom components from @c4/reactui
 * Each subfolder is one component (e.g., multi-step/, phone-input/, color-picker/)
 * Returns array of component names
 */
function getCustomComponents(dirPath) {
  if (!fs.existsSync(dirPath)) {
    return [];
  }

  try {
    const files = fs.readdirSync(dirPath);
    return files
      .filter(file => {
        const fullPath = path.join(dirPath, file);
        return fs.statSync(fullPath).isDirectory();
      })
      .sort();
  } catch (error) {
    console.error(`Error reading custom directory ${dirPath}:`, error);
    return [];
  }
}

/**
 * Get hooks from @c4/reactui
 * Each .ts file (excluding index.ts) is one hook
 * Returns array of hook names
 */
function getHooks(dirPath) {
  if (!fs.existsSync(dirPath)) {
    return [];
  }

  try {
    const files = fs.readdirSync(dirPath);
    return files
      .filter(file => {
        return file.endsWith('.ts') && !file.includes('.test') && file !== 'index.ts';
      })
      .map(file => file.replace('.ts', ''))
      .sort();
  } catch (error) {
    console.error(`Error reading hooks directory ${dirPath}:`, error);
    return [];
  }
}

/**
 * Format component table for console output
 */
function formatComponentTable(components, category) {
  if (components.length === 0) {
    return '';
  }

  let table = `\n📋 ${category} Components (${components.length}):\n`;
  table += '─'.repeat(80) + '\n';
  table += `${'#'.padEnd(4)} | ${'Component Name'.padEnd(60)}\n`;
  table += '─'.repeat(80) + '\n';

  components.forEach((comp, index) => {
    table += `${(index + 1).toString().padEnd(4)} | ${comp.padEnd(60)}\n`;
  });

  table += '─'.repeat(80);
  return table;
}

/**
 * Format hooks table for console output
 */
function formatHooksTable(hooks) {
  if (hooks.length === 0) {
    return '';
  }

  let table = `\n🪝 Hooks (${hooks.length}):\n`;
  table += '─'.repeat(80) + '\n';
  table += `${'#'.padEnd(4)} | ${'Hook Name'.padEnd(60)}\n`;
  table += '─'.repeat(80) + '\n';

  hooks.forEach((hook, index) => {
    table += `${(index + 1).toString().padEnd(4)} | ${hook.padEnd(60)}\n`;
  });

  table += '─'.repeat(80);
  return table;
}

/**
 * Create comprehensive statistics report
 */
function generateStats() {
  // Get component lists - from reactui and local variants
  const uiComponents = getUIComponents(path.join(reactuiSrcDir, 'components/ui'));
  const variantComponents = getVariantComponents(path.join(localComponentsDir, 'variants'));
  const customComponents = getCustomComponents(path.join(reactuiSrcDir, 'components/custom'));
  const hooks = getHooks(path.join(reactuiSrcDir, 'hooks'));

  // Calculate counts
  const uiCount = uiComponents.length;
  const variantsCount = variantComponents.length;
  const customCount = customComponents.length;
  const hooksCount = hooks.length;
  const totalComponents = uiCount + variantsCount + customCount;

  // Create summary
  const stats = {
    summary: {
      ui: uiCount,
      variants: variantsCount,
      custom: customCount,
      totalComponents,
      hooks: hooksCount,
    },
    components: {
      ui: uiComponents,
      variants: variantComponents,
      custom: customComponents,
    },
    hooks,
    generatedAt: new Date().toISOString(),
  };

  // Console output - Summary
  console.log('\n' + '='.repeat(80));
  console.log('📊 COMPONENT STATISTICS REPORT'.padStart(55));
  console.log('='.repeat(80));

  console.log('\n📈 SUMMARY:\n');
  console.log(`  UI Components (shadcn default)        : ${uiCount.toString().padStart(3)}`);
  console.log(`  Variant Components (extended)         : ${variantsCount.toString().padStart(3)}`);
  console.log(`  Custom Components (from scratch)      : ${customCount.toString().padStart(3)}`);
  console.log('  ' + '─'.repeat(50));
  console.log(`  TOTAL COMPONENTS                      : ${totalComponents.toString().padStart(3)}`);
  console.log(`\n  Hooks                                 : ${hooksCount.toString().padStart(3)}`);
  console.log('\n' + '='.repeat(80));

  // Console output - Detailed tables
  console.log(formatComponentTable(uiComponents, 'UI Components (shadcn default)'));
  console.log(formatComponentTable(variantComponents, 'Variant Components (extended)'));
  console.log(formatComponentTable(customComponents, 'Custom Components (from scratch)'));
  console.log(formatHooksTable(hooks));
  console.log('\n' + '='.repeat(80) + '\n');

  // Output as JSON
  console.log(JSON.stringify(stats, null, 2));

  // Also write to a JSON file for import
  const outputPath = path.join(__dirname, '../stories/component-stats.json');
  fs.writeFileSync(outputPath, JSON.stringify(stats, null, 2));
  console.error(`\n✅ Component stats written to ${outputPath}`);

  return stats;
}

// Generate and display stats
generateStats();
