/**
 * Generate component statistics for Storybook documentation
 * Optimized for fast build execution
 */

const fs = require('fs');
const path = require('path');

// Build mode: minimal output
const VERBOSE = process.env.VERBOSE === 'true';
const BUILD_MODE = !VERBOSE;

// Updated paths - read from node_modules for standalone deployment
const reactuiSrcDir = path.join(__dirname, '../node_modules/@c4/reactui/src');
const localComponentsDir = path.join(__dirname, '../components');

/**
 * Get UI components (shadcn default) from @c4/reactui
 * Optimized with single-pass filtering
 */
function getUIComponents(dirPath) {
  if (!fs.existsSync(dirPath)) {
    if (!BUILD_MODE) console.warn(`UI directory not found: ${dirPath}`);
    return [];
  }

  try {
    const files = fs.readdirSync(dirPath, { withFileTypes: true });
    return files
      .filter(file => 
        file.isFile() && 
        file.name.endsWith('.tsx') && 
        !file.name.includes('.test') && 
        !file.name.includes('.stories')
      )
      .map(file => file.name.slice(0, -4)) // Remove .tsx extension
      .sort();
  } catch (error) {
    console.error(`Error reading UI directory ${dirPath}:`, error.message);
    throw error; // Fail fast in build mode
  }
}

/**
 * Get variant components from local apps/storybook/components/variants
 * Optimized with withFileTypes to reduce I/O operations
 */
function getVariantComponents(dirPath) {
  if (!fs.existsSync(dirPath)) {
    if (!BUILD_MODE) console.warn(`Variants directory not found: ${dirPath}`);
    return [];
  }

  try {
    const variants = [];
    const folders = fs.readdirSync(dirPath, { withFileTypes: true });
    
    for (const folder of folders) {
      if (folder.isDirectory()) {
        const folderPath = path.join(dirPath, folder.name);
        const files = fs.readdirSync(folderPath, { withFileTypes: true });
        
        for (const file of files) {
          if (file.isFile() && 
              file.name.endsWith('.tsx') && 
              !file.name.includes('.test') && 
              !file.name.includes('.stories')) {
            variants.push(file.name.slice(0, -4));
          }
        }
      }
    }
    
    return variants.sort();
  } catch (error) {
    console.error(`Error reading variants directory ${dirPath}:`, error.message);
    throw error;
  }
}

/**
 * Get custom components from @c4/reactui
 * Optimized directory filtering
 */
function getCustomComponents(dirPath) {
  if (!fs.existsSync(dirPath)) {
    if (!BUILD_MODE) console.warn(`Custom directory not found: ${dirPath}`);
    return [];
  }

  try {
    const files = fs.readdirSync(dirPath, { withFileTypes: true });
    return files
      .filter(file => file.isDirectory())
      .map(file => file.name)
      .sort();
  } catch (error) {
    console.error(`Error reading custom directory ${dirPath}:`, error.message);
    throw error;
  }
}

/**
 * Get hooks from @c4/reactui
 * Optimized file filtering
 */
function getHooks(dirPath) {
  if (!fs.existsSync(dirPath)) {
    if (!BUILD_MODE) console.warn(`Hooks directory not found: ${dirPath}`);
    return [];
  }

  try {
    const files = fs.readdirSync(dirPath, { withFileTypes: true });
    return files
      .filter(file => 
        file.isFile() && 
        file.name.endsWith('.ts') && 
        !file.name.includes('.test') && 
        file.name !== 'index.ts'
      )
      .map(file => file.name.slice(0, -3)) // Remove .ts extension
      .sort();
  } catch (error) {
    console.error(`Error reading hooks directory ${dirPath}:`, error.message);
    throw error;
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
 * Optimized for build performance
 */
function generateStats() {
  try {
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

    // Write to JSON file (primary output for build)
    const outputPath = path.join(__dirname, '../stories/component-stats.json');
    fs.writeFileSync(outputPath, JSON.stringify(stats, null, 2));

    // Minimal build output
    if (BUILD_MODE) {
      console.log(`✓ Component stats: ${totalComponents} components, ${hooksCount} hooks`);
    } else {
      // Verbose mode: detailed output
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
      console.log(formatComponentTable(uiComponents, 'UI Components (shadcn default)'));
      console.log(formatComponentTable(variantComponents, 'Variant Components (extended)'));
      console.log(formatComponentTable(customComponents, 'Custom Components (from scratch)'));
      console.log(formatHooksTable(hooks));
      console.log('\n' + '='.repeat(80) + '\n');
      console.log(JSON.stringify(stats, null, 2));
    }

    return stats;
  } catch (error) {
    console.error('❌ Failed to generate component stats:', error.message);
    process.exit(1);
  }
}

// Generate and display stats
generateStats();
