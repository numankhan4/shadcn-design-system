const fs = require('fs');
const path = require('node:path');
const cheerio = require('cheerio');

/**
 * Script to read LucideIconsSVG folder and create a JSON file
 * with an array of objects containing name and SVG path elements
 */

// Paths
const LUCIDE_ICONS_DIR = path.join(__dirname, '..', 'LucidIconsSVG');
const OUTPUT_FILE = path.join(__dirname, '..', 'src', 'lucide-icons-data.json');
const COMPONENTS_OUTPUT_FILE = path.join(__dirname, '..', 'src', 'lucide-icons', 'generated-lucide-icons.tsx');

/**
 * Extract path elements from SVG content
 * @param {string} svgContent - The SVG file content
 * @returns {string[]} Array of path 'd' attribute values
 */
function extractPathsFromSVG(svgContent) {
  try {
    const $ = cheerio.load(svgContent, { xmlMode: true });
    const paths = [];
    
    // Extract <path> elements
    $('path').each((index, element) => {
      const dAttribute = $(element).attr('d');
      if (dAttribute) {
        paths.push(dAttribute);
      }
    });
    
    // Extract <line> elements and convert to path format
    $('line').each((index, element) => {
      const x1 = $(element).attr('x1');
      const y1 = $(element).attr('y1');
      const x2 = $(element).attr('x2');
      const y2 = $(element).attr('y2');
      
      if (x1 && y1 && x2 && y2) {
        // Convert line to path format: M x1 y1 L x2 y2
        paths.push(`M${x1} ${y1}L${x2} ${y2}`);
      }
    });
    
    // Extract <rect> elements and convert to path format
    $('rect').each((index, element) => {
      const x = parseFloat($(element).attr('x') || '0');
      const y = parseFloat($(element).attr('y') || '0');
      const width = parseFloat($(element).attr('width') || '0');
      const height = parseFloat($(element).attr('height') || '0');
      const rx = parseFloat($(element).attr('rx') || '0');
      const ry = parseFloat($(element).attr('ry') || rx || '0');
      
      // Skip if width or height is 0, or if it's the background rect (width=24, height=24, fill=white)
      const fill = $(element).attr('fill');
      if (width === 0 || height === 0 || (width === 24 && height === 24 && fill === 'white')) {
        return;
      }
      
      if (rx > 0 || ry > 0) {
        // Rounded rectangle with arc commands
        const actualRx = Math.min(rx, width / 2);
        const actualRy = Math.min(ry, height / 2);
        paths.push(
          `M${x + actualRx} ${y}` +
          `H${x + width - actualRx}` +
          `A${actualRx} ${actualRy} 0 0 1 ${x + width} ${y + actualRy}` +
          `V${y + height - actualRy}` +
          `A${actualRx} ${actualRy} 0 0 1 ${x + width - actualRx} ${y + height}` +
          `H${x + actualRx}` +
          `A${actualRx} ${actualRy} 0 0 1 ${x} ${y + height - actualRy}` +
          `V${y + actualRy}` +
          `A${actualRx} ${actualRy} 0 0 1 ${x + actualRx} ${y}Z`
        );
      } else {
        // Simple rectangle
        paths.push(
          `M${x} ${y}H${x + width}V${y + height}H${x}Z`
        );
      }
    });
    
    // Extract <circle> elements and convert to path format
    $('circle').each((index, element) => {
      const cx = parseFloat($(element).attr('cx') || '0');
      const cy = parseFloat($(element).attr('cy') || '0');
      const r = parseFloat($(element).attr('r') || '0');
      
      if (r > 0) {
        // Circle using two arc commands
        paths.push(
          `M${cx - r} ${cy}` +
          `A${r} ${r} 0 1 0 ${cx + r} ${cy}` +
          `A${r} ${r} 0 1 0 ${cx - r} ${cy}Z`
        );
      }
    });
    
    // Extract <ellipse> elements and convert to path format
    $('ellipse').each((index, element) => {
      const cx = parseFloat($(element).attr('cx') || '0');
      const cy = parseFloat($(element).attr('cy') || '0');
      const rx = parseFloat($(element).attr('rx') || '0');
      const ry = parseFloat($(element).attr('ry') || '0');
      
      if (rx > 0 && ry > 0) {
        // Ellipse using two arc commands
        paths.push(
          `M${cx - rx} ${cy}` +
          `A${rx} ${ry} 0 1 0 ${cx + rx} ${cy}` +
          `A${rx} ${ry} 0 1 0 ${cx - rx} ${cy}Z`
        );
      }
    });
    
    // Extract <polygon> elements and convert to path format
    $('polygon').each((index, element) => {
      const points = $(element).attr('points');
      if (points) {
        const coords = points.trim().split(/[\s,]+/).map(parseFloat);
        if (coords.length >= 4 && coords.length % 2 === 0) {
          let pathData = `M${coords[0]} ${coords[1]}`;
          for (let i = 2; i < coords.length; i += 2) {
            pathData += `L${coords[i]} ${coords[i + 1]}`;
          }
          pathData += 'Z'; // Close the path for polygon
          paths.push(pathData);
        }
      }
    });
    
    // Extract <polyline> elements and convert to path format
    $('polyline').each((index, element) => {
      const points = $(element).attr('points');
      if (points) {
        const coords = points.trim().split(/[\s,]+/).map(parseFloat);
        if (coords.length >= 4 && coords.length % 2 === 0) {
          let pathData = `M${coords[0]} ${coords[1]}`;
          for (let i = 2; i < coords.length; i += 2) {
            pathData += `L${coords[i]} ${coords[i + 1]}`;
          }
          // Note: polyline is NOT closed (no Z command)
          paths.push(pathData);
        }
      }
    });
    
    return paths;
  } catch (error) {
    console.error('Error parsing SVG:', error);
    return [];
  }
}

/**
 * Convert filename to icon name (remove .svg and format)
 * @param {string} filename - The SVG filename
 * @returns {string} Formatted icon name
 */
function formatIconName(filename) {
  return filename.replace('.svg', '').toLowerCase();
}

/**
 * Generate the TypeScript components file
 */
function generateComponentsFile() {
  const componentsContent = `import { createLucideIcon } from "lucide-react";
import lucideIconsData from "../lucide-icons-data.json";

/**
 * Convert SVG path strings to Lucide IconNode format
 * @param paths Array of SVG path 'd' attribute strings
 * @returns IconNode array for createLucideIcon
 */
function pathsToIconNode(paths: string[]): any[] {
  return paths.map((pathData, index) => [
    "path",
    {
      d: pathData,
      key: \`path-\${index}\`
    }
  ]);
}

/**
 * Convert kebab-case to PascalCase for component names
 * @param name Kebab-case icon name
 * @returns PascalCase component name
 */
function toPascalCase(name: string): string {
  return name
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
}

// Generate all Lucide icons dynamically
const generatedIcons: Record<string, any> = {};

lucideIconsData.icons.forEach(iconData => {
  if (iconData.paths && iconData.paths.length > 0) {
    const componentName = toPascalCase(iconData.name);
    const iconNode = pathsToIconNode(iconData.paths);
    
    // Create the Lucide icon component
    const IconComponent = createLucideIcon(iconData.name, iconNode);
    
    // Set display name for debugging
    IconComponent.displayName = componentName;
    
    // Store in our generated icons object
    generatedIcons[componentName] = IconComponent;
  }
});

// Export all icons as a single object for easy access
export const allLucideIcons = generatedIcons;

// Export metadata
export const lucideIconsMetadata = {
  totalIcons: lucideIconsData.metadata.totalIcons,
  // generatedAt: lucideIconsData.metadata.generatedAt,
  source: lucideIconsData.metadata.source,
  availableIcons: Object.keys(generatedIcons)
};

// Default export for convenience
export default allLucideIcons;`;

  fs.writeFileSync(COMPONENTS_OUTPUT_FILE, componentsContent);
  console.log('✅ Generated clean TypeScript components file');
}

/**
 * Process all SVG files in the LucideIconsSVG directory
 */
async function processLucideIcons() {
  try {
    console.log('🔍 Reading LucideIconsSVG directory...');
    
    // Check if directory exists
    if (!fs.existsSync(LUCIDE_ICONS_DIR)) {
      throw new Error(`Directory not found: ${LUCIDE_ICONS_DIR}`);
    }
    
    // Read all files in the directory
    const files = fs.readdirSync(LUCIDE_ICONS_DIR);
    const svgFiles = files.filter(file => 
      file.endsWith('.svg') && 
      !file.startsWith('.') // Exclude hidden files like .DS_Store
    );
    
    console.log(`📁 Found ${svgFiles.length} SVG files`);
    
    const iconsData = [];
    let processedCount = 0;
    
    // Process each SVG file
    for (const filename of svgFiles) {
      const filePath = path.join(LUCIDE_ICONS_DIR, filename);
      
      try {
        // Read SVG content
        const svgContent = fs.readFileSync(filePath, 'utf8');
        
        // Extract paths
        const paths = extractPathsFromSVG(svgContent);
        
        // Create icon object
        const iconName = formatIconName(filename);
        const iconData = {
          name: iconName,
          filename: filename,
          paths: paths,
          pathCount: paths.length
        };
        
        iconsData.push(iconData);
        processedCount++;
        
        // Log progress every 50 files
        if (processedCount % 50 === 0) {
          console.log(`⚡ Processed ${processedCount}/${svgFiles.length} icons...`);
        }
        
      } catch (error) {
        console.error(`❌ Error processing ${filename}:`, error.message);
      }
    }
    
    // Sort icons alphabetically by name
    iconsData.sort((a, b) => a.name.localeCompare(b.name));
    
    // Create output object
    const output = {
      metadata: {
        totalIcons: iconsData.length,
        // generatedAt: new Date().toISOString(),
        source: 'LucideIconsSVG',
        description: 'Lucide Icons SVG path data extracted from SVG files'
      },
      icons: iconsData
    };
    
    // Write the JSON file
    fs.writeFileSync(OUTPUT_FILE, JSON.stringify(output, null, 2), 'utf8');
    
    // Generate the components file
    generateComponentsFile();
    
    console.log('✅ Successfully generated Lucide icons JSON and components!');
    console.log(`📊 Statistics:`);
    console.log(`   - Total icons processed: ${iconsData.length}`);
    console.log(`   - JSON file: ${OUTPUT_FILE}`);
    console.log(`   - Components file: ${COMPONENTS_OUTPUT_FILE}`);
    console.log(`   - JSON file size: ${(fs.statSync(OUTPUT_FILE).size / 1024).toFixed(2)} KB`);
    console.log(`   - Components file size: ${(fs.statSync(COMPONENTS_OUTPUT_FILE).size / 1024).toFixed(2)} KB`);
    
    // Log some sample icons
    console.log('\n📋 Sample icons:');
    iconsData.slice(0, 5).forEach(icon => {
      console.log(`   - ${icon.name}: ${icon.pathCount} path(s)`);
    });
    
    return output;
    
  } catch (error) {
    console.error('❌ Error processing Lucide icons:', error.message);
    process.exit(1);
  }
}

// Run the script
if (require.main === module) {
  console.log('🚀 Starting Lucide Icons JSON generation...');
  processLucideIcons()
    .then(() => {
      console.log('🎉 Process completed successfully!');
    })
    .catch(error => {
      console.error('💥 Process failed:', error);
      process.exit(1);
    });
}

module.exports = {
  processLucideIcons,
  extractPathsFromSVG,
  formatIconName
};