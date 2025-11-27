const fs = require('fs');
const path = require('path');

/**
 * Script to generate export statements for all custom Lucide icons
 * Reads customLucidIcons folder and creates customLucidIcon.ts with all exports
 */

// Paths
const CUSTOM_ICONS_DIR = path.join(__dirname, '..', 'src/customLucidIcons');
const OUTPUT_FILE = path.join(__dirname, '..', 'src/lucide-icons/customLucidIcon.ts');

/**
 * Generate export statements for all icon files
 */
async function generateCustomLucidIconExports() {
  try {
    console.log('🚀 Starting custom Lucide icon exports generation...');
    
    // Check if customLucidIcons directory exists
    if (!fs.existsSync(CUSTOM_ICONS_DIR)) {
      throw new Error(`Directory not found: ${CUSTOM_ICONS_DIR}`);
    }
    
    console.log('📁 Reading customLucidIcons directory...');
    
    // Read all files in the directory
    const files = fs.readdirSync(CUSTOM_ICONS_DIR);
    
    // Filter only .tsx files (exclude index.ts and other files)
    const tsxFiles = files.filter(file => 
      file.endsWith('.tsx') && 
      !file.startsWith('.') // Exclude hidden files
    );
    
    console.log(`📄 Found ${tsxFiles.length} .tsx icon files`);
    
    // Generate export statements
    const exportStatements = tsxFiles
      .sort() // Sort alphabetically
      .map(fileName => {
        // Remove .tsx extension to get component name
        const componentName = fileName.replace('.tsx', '');
        return `export { ${componentName} } from "../customLucidIcons/${componentName}";`;
      });
    
    // Create file content
    const fileContent = `// Auto-generated export file for custom Lucide icons
// Generated at: ${new Date().toISOString()}
// Total icons: ${tsxFiles.length}
export * from "lucide-react";
${exportStatements.join('\n')}
`;
    
    // Write the export file
    fs.writeFileSync(OUTPUT_FILE, fileContent, 'utf8');
    
    console.log('✅ Successfully generated customLucidIcon.ts!');
    console.log(`📊 Statistics:`);
    console.log(`   - Total exports generated: ${tsxFiles.length}`);
    console.log(`   - Output file: ${OUTPUT_FILE}`);
    console.log(`   - File size: ${(fs.statSync(OUTPUT_FILE).size / 1024).toFixed(2)} KB`);
    
    // Log some sample exports
    console.log('\n📋 Sample exports:');
    exportStatements.slice(0, 5).forEach(exportStatement => {
      console.log(`   ${exportStatement}`);
    });
    
    if (exportStatements.length > 5) {
      console.log(`   ... and ${exportStatements.length - 5} more`);
    }
    
    return {
      totalExports: tsxFiles.length,
      outputFile: OUTPUT_FILE,
      exportStatements
    };
    
  } catch (error) {
    console.error('❌ Error generating custom Lucide icon exports:', error.message);
    throw error;
  }
}

// Run the script
if (require.main === module) {
  generateCustomLucidIconExports()
    .then((result) => {
      console.log('🎉 Custom Lucide icon exports generation completed successfully!');
    })
    .catch(error => {
      console.error('💥 Generation failed:', error);
      process.exit(1);
    });
}

module.exports = {
  generateCustomLucidIconExports
};
