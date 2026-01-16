// const fs = require('fs');
// const path = require('path');

// /**
//  * Script to generate individual icon files from lucide-icons-data.json
//  * Creates a customLucidIcons folder with individual .tsx files for each icon
//  */

// // Paths
// const LUCIDE_DATA_FILE = path.join(__dirname, '..', 'src/lucide-icons-data.json');
// const OUTPUT_DIR = path.join(__dirname, '..', 'src/customLucidIcons');

// /**
//  * Convert kebab-case to PascalCase for component names
//  * @param {string} name - Kebab-case icon name
//  * @returns {string} PascalCase component name
//  */
// function toPascalCase(name) {
//   return name
//     .split('-')
//     .map(word => word.charAt(0).toUpperCase() + word.slice(1))
//     .join('');
// }

// /**
//  * Convert SVG path data to Lucide IconNode format with stroke attributes
//  * @param {string[]} paths - Array of SVG path 'd' attribute strings
//  * @returns {Array} IconNode array for createLucideIcon
//  */
// function pathsToIconNode(paths) {
//   return paths.map((pathData, index) => [
//     "path",
//     {
//       "d": pathData,
//       "key": `path-${index}`,
//     }
//   ]);
// }

// /**
//  * Generate individual icon file content
//  * @param {string} iconName - The icon name in kebab-case
//  * @param {string[]} paths - Array of SVG path data
//  * @returns {string} TypeScript file content
//  */
// function generateIconFileContent(iconName, paths) {
//   const componentName = toPascalCase(iconName)+"Icon";
//   const iconNodes = pathsToIconNode(paths);
  
//   const iconNodesString = JSON.stringify(iconNodes, null, 2)
//     .replace(/"([^"]+)":/g, '"$1":') // Keep quotes around property names
//     .replace(/"/g, '"'); // Ensure consistent quotes

//   return `import React , { ForwardRefExoticComponent, RefAttributes } from 'react';\n import { createLucideIcon, LucideProps } from "lucide-react";

// export const ${componentName}: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>> = createLucideIcon("${componentName}", ${iconNodesString});
// `;
// }

// /**
//  * Generate all icon files
//  */
// async function generateIconFiles() {
//   try {
//     console.log('🚀 Starting custom Lucide icon file generation...');
    
//     // Check if data file exists
//     if (!fs.existsSync(LUCIDE_DATA_FILE)) {
//       throw new Error(`Data file not found: ${LUCIDE_DATA_FILE}`);
//     }
    
//     // Read the lucide icons data
//     console.log('📖 Reading lucide-icons-data.json...');
//     const lucideData = JSON.parse(fs.readFileSync(LUCIDE_DATA_FILE, 'utf8'));
    
//     // Create output directory
//     if (fs.existsSync(OUTPUT_DIR)) {
//       console.log('🧹 Cleaning existing customLucidIcons directory...');
//       fs.rmSync(OUTPUT_DIR, { recursive: true, force: true });
//     }
    
//     fs.mkdirSync(OUTPUT_DIR, { recursive: true });
//     console.log(`📁 Created directory: ${OUTPUT_DIR}`);
    
//     // Generate individual icon files
//     console.log('🎨 Generating individual icon files...');
//     let generatedCount = 0;
    
//     for (const iconData of lucideData.icons) {
//       if (iconData.paths && iconData.paths.length > 0) {
//         const componentName = toPascalCase(iconData.name)+"Icon";
//         const fileName = `${componentName}.tsx`;
//         const filePath = path.join(OUTPUT_DIR, fileName);
        
//         const fileContent = generateIconFileContent(iconData.name, iconData.paths);
        
//         fs.writeFileSync(filePath, fileContent, 'utf8');
//         generatedCount++;
        
//         // Log progress every 50 files
//         if (generatedCount % 50 === 0) {
//           console.log(`⚡ Generated ${generatedCount} icon files...`);
//         }
//       }
//     }
    
//     // Generate index file to export all icons
//     console.log('📋 Generating index file...');
//     const indexExports = lucideData.icons
//       .filter(iconData => iconData.paths && iconData.paths.length > 0)
//       .map(iconData => {
//         const componentName = toPascalCase(iconData.name)+"Icon";
//         return `export { ${componentName} } from './${componentName}';`;
//       })
//       .join('\n');
    
//     const indexContent = `// Auto-generated index file for custom Lucide icons
// // Generated at: ${new Date().toISOString()}

// ${indexExports}

// // Export all icons as a single object
// ${lucideData.icons
//   .filter(iconData => iconData.paths && iconData.paths.length > 0)
//   .map(iconData => {
//     const componentName = toPascalCase(iconData.name)+"Icon";
//     return `import { ${componentName} } from './${componentName}';`;
//   })
//   .join('\n')}

// export const allCustomLucideIcons = {
// ${lucideData.icons
//   .filter(iconData => iconData.paths && iconData.paths.length > 0)
//   .map(iconData => {
//     const componentName = toPascalCase(iconData.name)+"Icon";
//     return `  ${componentName},`;
//   })
//   .join('\n')}
// };
// `;
    
//     fs.writeFileSync(path.join(OUTPUT_DIR, 'index.ts'), indexContent, 'utf8');
    
//     console.log('✅ Successfully generated custom Lucide icon files!');
//     console.log(`📊 Statistics:`);
//     console.log(`   - Total icons generated: ${generatedCount}`);
//     console.log(`   - Output directory: ${OUTPUT_DIR}`);
//     console.log(`   - Total files created: ${generatedCount + 1} (including index.ts)`);
    
//     // Calculate total size
//     const totalSize = fs.readdirSync(OUTPUT_DIR)
//       .map(file => fs.statSync(path.join(OUTPUT_DIR, file)).size)
//       .reduce((total, size) => total + size, 0);
    
//     console.log(`   - Total size: ${(totalSize / 1024).toFixed(2)} KB`);
    
//     // Log some sample icons
//     console.log('\n📋 Sample generated files:');
//     lucideData.icons.slice(0, 5).forEach(icon => {
//       const componentName = toPascalCase(icon.name);
//       console.log(`   - ${componentName}.tsx (${icon.pathCount} path(s))`);
//     });
    
//     return {
//       totalIcons: generatedCount,
//       outputDir: OUTPUT_DIR
//     };
    
//   } catch (error) {
//     console.error('❌ Error generating custom Lucide icon files:', error.message);
//     throw error;
//   }
// }

// // Run the script
// if (require.main === module) {
//   generateIconFiles()
//     .then((result) => {
//       console.log('🎉 Custom Lucide icon generation completed successfully!');
//     })
//     .catch(error => {
//       console.error('💥 Generation failed:', error);
//       process.exit(1);
//     });
// }

// module.exports = {
//   generateIconFiles,
//   toPascalCase,
//   pathsToIconNode,
//   generateIconFileContent
// };

const fs = require('fs');
const path = require('path');

/**
 * Script to generate individual icon files from lucide-icons-data.json
 * Creates a customLucidIcons folder with individual .tsx files for each icon
 */

// Paths
const LUCIDE_DATA_FILE = path.join(__dirname, '..', 'src/lucide-icons-data.json');
const OUTPUT_DIR = path.join(__dirname, '..', 'src/customLucidIcons');

/**
 * Convert kebab-case to PascalCase for component names
 * @param {string} name - Kebab-case icon name
 * @returns {string} PascalCase component name
 */
function toPascalCase(name) {
  return name
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
}

/**
 * Convert SVG path data to JSX path elements
 * @param {string[]} paths - Array of SVG path 'd' attribute strings
 * @returns {string} JSX path elements
 */
function pathsToJSXPaths(paths) {
  return paths.map((pathData, index) => 
    `      <path d="${pathData}"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />`
  ).join('\n');
}

/**
 * Generate individual icon file content
 * @param {string} iconName - The icon name in kebab-case
 * @param {string[]} paths - Array of SVG path data
 * @returns {string} TypeScript file content
 */
function generateIconFileContent(iconName, paths) {
  const componentName = toPascalCase(iconName) + "Icon";
  const pathElements = pathsToJSXPaths(paths);
  
  return `import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const ${componentName} = forwardRef<SVGSVGElement, LucideProps>(({
  size = 24,
  color = 'currentColor',
  strokeWidth = 1.5,
  absoluteStrokeWidth = false,
  ...rest
}, ref) => {
  return (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
${pathElements}
    </svg>
  );
});

${componentName}.displayName = "${componentName}";
`;
}

/**
 * Generate all icon files
 */
async function generateIconFiles() {
  try {
    console.log('🚀 Starting custom Lucide icon file generation...');
    
    // Check if data file exists
    if (!fs.existsSync(LUCIDE_DATA_FILE)) {
      throw new Error(`Data file not found: ${LUCIDE_DATA_FILE}`);
    }
    
    // Read the lucide icons data
    console.log('📖 Reading lucide-icons-data.json...');
    const lucideData = JSON.parse(fs.readFileSync(LUCIDE_DATA_FILE, 'utf8'));
    
    // Create output directory
    if (fs.existsSync(OUTPUT_DIR)) {
      console.log('🧹 Cleaning existing customLucidIcons directory...');
      fs.rmSync(OUTPUT_DIR, { recursive: true, force: true });
    }
    
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    console.log(`📁 Created directory: ${OUTPUT_DIR}`);
    
    // Generate individual icon files
    console.log('🎨 Generating individual icon files...');
    let generatedCount = 0;
    
    for (const iconData of lucideData.icons) {
      if (iconData.paths && iconData.paths.length > 0) {
        const componentName = toPascalCase(iconData.name);
        const fileName = `${componentName}Icon.tsx`;
        const filePath = path.join(OUTPUT_DIR, fileName);
        
        const fileContent = generateIconFileContent(iconData.name, iconData.paths);
        
        fs.writeFileSync(filePath, fileContent, 'utf8');
        generatedCount++;
        
        // Log progress every 50 files
        if (generatedCount % 50 === 0) {
          console.log(`⚡ Generated ${generatedCount} icon files...`);
        }
      }
    }
    
    // Generate index file to export all icons
    console.log('📋 Generating index file...');
    const indexExports = lucideData.icons
      .filter(iconData => iconData.paths && iconData.paths.length > 0)
      .map(iconData => {
        const componentName = toPascalCase(iconData.name) + "Icon";
        const fileName = toPascalCase(iconData.name) + "Icon";
        return `export { ${componentName} } from './${fileName}';`;
      })
      .join('\n');
    
    const indexContent = `// Auto-generated index file for custom Lucide icons
// Generated at: ${new Date().toISOString()}

${indexExports}

// Export all icons as a single object
${lucideData.icons
  .filter(iconData => iconData.paths && iconData.paths.length > 0)
  .map(iconData => {
    const componentName = toPascalCase(iconData.name) + "Icon";
    const fileName = toPascalCase(iconData.name) + "Icon";
    return `import { ${componentName} } from './${fileName}';`;
  })
  .join('\n')}

export const allCustomLucideIcons = {
${lucideData.icons
  .filter(iconData => iconData.paths && iconData.paths.length > 0)
  .map(iconData => {
    const componentName = toPascalCase(iconData.name) + "Icon";
    return `  ${componentName},`;
  })
  .join('\n')}
};
`;
    
    fs.writeFileSync(path.join(OUTPUT_DIR, 'index.ts'), indexContent, 'utf8');
    
    console.log('✅ Successfully generated custom Lucide icon files!');
    console.log(`📊 Statistics:`);
    console.log(`   - Total icons generated: ${generatedCount}`);
    console.log(`   - Output directory: ${OUTPUT_DIR}`);
    console.log(`   - Total files created: ${generatedCount + 1} (including index.ts)`);
    
    // Calculate total size
    const totalSize = fs.readdirSync(OUTPUT_DIR)
      .map(file => fs.statSync(path.join(OUTPUT_DIR, file)).size)
      .reduce((total, size) => total + size, 0);
    
    console.log(`   - Total size: ${(totalSize / 1024).toFixed(2)} KB`);
    
    // Log some sample icons
    console.log('\n📋 Sample generated files:');
    lucideData.icons.slice(0, 5).forEach(icon => {
      const componentName = toPascalCase(icon.name);
      console.log(`   - ${componentName}.tsx (${icon.pathCount} path(s))`);
    });
    
    return {
      totalIcons: generatedCount,
      outputDir: OUTPUT_DIR
    };
    
  } catch (error) {
    console.error('❌ Error generating custom Lucide icon files:', error.message);
    throw error;
  }
}

// Run the script
if (require.main === module) {
  generateIconFiles()
    .then((result) => {
      console.log('🎉 Custom Lucide icon generation completed successfully!');
    })
    .catch(error => {
      console.error('💥 Generation failed:', error);
      process.exit(1);
    });
}

module.exports = {
  generateIconFiles,
  toPascalCase,
  pathsToJSXPaths,
  generateIconFileContent
};
