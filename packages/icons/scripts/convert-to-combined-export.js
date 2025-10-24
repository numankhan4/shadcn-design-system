const fs = require('fs');
const path = require('path');

/**
 * Script to convert individual export statements to a single combined export statement
 * Transforms: export { IconName } from "./path";
 * To: export { Icon1, Icon2, Icon3 } from "./path";
 */

// Paths
const CUSTOM_LUCID_ICON_FILE = path.join(__dirname, '..', 'src', 'lucide-icons', 'customLucidIcon.ts');

/**
 * Convert customLucidIcon.ts from individual exports to combined export
 */
function convertToCombinedExport() {
  try {
    console.log('🚀 Starting conversion to combined export...');
    
    // Check if file exists
    if (!fs.existsSync(CUSTOM_LUCID_ICON_FILE)) {
      throw new Error(`File not found: ${CUSTOM_LUCID_ICON_FILE}`);
    }
    
    // Read the file content
    console.log('📖 Reading customLucidIcon.ts...');
    const content = fs.readFileSync(CUSTOM_LUCID_ICON_FILE, 'utf8');
    
    // Extract export statements using regex
    const exportRegex = /export\s+\{\s*(\w+)\s*\}\s+from\s+"([^"]+)";/g;
    const exports = [];
    let match;
    
    while ((match = exportRegex.exec(content)) !== null) {
      const iconName = match[1];
      exports.push(iconName);
    }
    
    console.log(`📄 Found ${exports.length} export statements`);
    
    if (exports.length === 0) {
      console.log('⚠️ No export statements found to convert');
      return;
    }
    
    // Use the base path from the customLucidIcons directory
    const basePath = "../customLucidIcons";
    
    // Extract header comments
    const lines = content.split('\n');
    const headerLines = [];
    for (const line of lines) {
      if (line.trim().startsWith('//') || line.trim() === '') {
        headerLines.push(line);
      } else {
        break;
      }
    }
    
    // Create combined export statement with proper formatting
    const combinedExportStatement = `export {\n  ${exports.join(',\n  ')}\n} from "${basePath}";`;
    
    // Create new file content
    const newContent = `${headerLines.join('\n')}\n\n${combinedExportStatement}\n`;
    
    // Write the updated file
    fs.writeFileSync(CUSTOM_LUCID_ICON_FILE, newContent, 'utf8');
    
    console.log('✅ Successfully converted to combined export!');
    console.log(`📊 Statistics:`);
    console.log(`   - Icons combined: ${exports.length}`);
    console.log(`   - From path: ${basePath}`);
    console.log(`   - File updated: ${CUSTOM_LUCID_ICON_FILE}`);
    
    // Show preview of the combined export
    console.log('\n📋 Combined export preview:');
    const previewLines = combinedExportStatement.split('\n').slice(0, 10);
    previewLines.forEach(line => console.log(`   ${line}`));
    
    if (exports.length > 8) {
      console.log(`   ... and ${exports.length - 8} more icons`);
    }
    
    return {
      totalIcons: exports.length,
      fromPath: basePath,
      outputFile: CUSTOM_LUCID_ICON_FILE
    };
    
  } catch (error) {
    console.error('❌ Error converting to combined export:', error.message);
    throw error;
  }
}

// Run the script
if (require.main === module) {
  try {
    const result = convertToCombinedExport();
    console.log('🎉 Conversion completed successfully!');
  } catch (error) {
    console.error('💥 Conversion failed:', error);
    process.exit(1);
  }
}

module.exports = {
  convertToCombinedExport
};