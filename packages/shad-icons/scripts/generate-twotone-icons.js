const fs = require('fs');
const path = require('path');

// Configuration
const ICONS_SOURCE_DIR = path.join(__dirname, '../icons');
const OUTPUT_DIR = path.join(__dirname, '../src/components/icons');
const VARIANTS = ['bold', 'bulk', 'linear'];

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// Convert kebab-case to PascalCase
function toPascalCase(str) {
  return str
    .replace(/[^a-zA-Z0-9]+(.)/g, (_, char) => char.toUpperCase())
    .replace(/^(.)/, (char) => char.toUpperCase());
}

// Process SVG content
function processSvgContent(svgContent) {
  // Remove XML declaration and comments
  let processed = svgContent
    .replace(/<\?xml.*?\?>/g, '')
    .replace(/<!--.*?-->/gs, '')
    .trim();
  
  // Extract viewBox and other attributes
  const viewBoxMatch = processed.match(/viewBox="([^"]+)"/);
  const viewBox = viewBoxMatch ? viewBoxMatch[1] : '0 0 24 24';
  
  // Extract paths and other SVG elements (remove outer <svg> tags)
  let innerContent = processed
    .replace(/<svg[^>]*>/, '')
    .replace(/<\/svg>/, '')
    .trim();
  
  // Detect unique colors used in the SVG
  const colorMap = new Map();
  const fillMatches = innerContent.matchAll(/fill="(#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3}|[^"]+)"/g);
  const strokeMatches = innerContent.matchAll(/stroke="(#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3}|[^"]+)"/g);
  
  let colorIndex = 0;
  const colorNames = ['primary', 'secondary', 'tertiary', 'quaternary'];
  
  // Process fill colors
  for (const match of fillMatches) {
    const color = match[1];
    if (color !== 'none' && !colorMap.has(color)) {
      colorMap.set(color, {
        propName: colorNames[colorIndex] || `color${colorIndex + 1}`,
        originalColor: color
      });
      colorIndex++;
    }
  }
  
  // Process stroke colors
  for (const match of strokeMatches) {
    const color = match[1];
    if (color !== 'none' && !colorMap.has(color)) {
      colorMap.set(color, {
        propName: colorNames[colorIndex] || `color${colorIndex + 1}`,
        originalColor: color
      });
      colorIndex++;
    }
  }
  
  // Replace colors with React props
  colorMap.forEach((colorData, originalColor) => {
    // Escape special regex characters in color
    const escapedColor = originalColor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    innerContent = innerContent.replace(
      new RegExp(`fill="${escapedColor}"`, 'g'),
      `fill={${colorData.propName}}`
    );
    innerContent = innerContent.replace(
      new RegExp(`stroke="${escapedColor}"`, 'g'),
      `stroke={${colorData.propName}}`
    );
  });
  
  return { 
    viewBox, 
    innerContent, 
    colorData: Array.from(colorMap.values())
  };
}

// Generate React component
function generateComponent(iconName, variant, svgData) {
  const componentName = `${toPascalCase(iconName)}${toPascalCase(variant)}`;
  
  // Create color props with defaults
  const colorProps = svgData.colorData.length > 0
    ? svgData.colorData.map((color) => {
        return `  ${color.propName}?: string;`;
      }).join('\n')
    : '';
  
  const colorParams = svgData.colorData.length > 0
    ? svgData.colorData.map((color) => {
        return `${color.propName} = '${color.originalColor}'`;
      }).join(', ')
    : '';
  
  const destructuredColors = svgData.colorData.length > 0 
    ? `, ${colorParams}` 
    : '';
  
  return `import * as React from 'react';

export interface ${componentName}Props extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
${colorProps}
}

export const ${componentName} = React.forwardRef<SVGSVGElement, ${componentName}Props>(
  ({ size = 24${destructuredColors}, ...props }, ref) => {
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="${svgData.viewBox}"
        fill="none"
        {...props}
      >
        ${svgData.innerContent}
      </svg>
    );
  }
);

${componentName}.displayName = '${componentName}';
`;
}

// Process all icons
function processIcons() {
  const exports = [];
  let totalProcessed = 0;

  VARIANTS.forEach(variant => {
    const variantDir = path.join(ICONS_SOURCE_DIR, variant);
    
    if (!fs.existsSync(variantDir)) {
      console.warn(`Warning: Directory not found - ${variantDir}`);
      return;
    }

    const files = fs.readdirSync(variantDir).filter(file => file.endsWith('.svg'));
    
    files.forEach(file => {
      const iconName = path.basename(file, '.svg');
      const svgPath = path.join(variantDir, file);
      const svgContent = fs.readFileSync(svgPath, 'utf-8');
      
      const svgData = processSvgContent(svgContent);
      const componentCode = generateComponent(iconName, variant, svgData);
      
      const componentName = `${toPascalCase(iconName)}${toPascalCase(variant)}`;
      const outputPath = path.join(OUTPUT_DIR, `${componentName}.tsx`);
      
      fs.writeFileSync(outputPath, componentCode, 'utf-8');
      exports.push(componentName);
      totalProcessed++;
      
      console.log(`✓ Generated ${componentName}`);
    });
  });

  // Generate index file
  const indexContent = exports
    .sort()
    .map(name => `export { ${name} } from './${name}';`)
    .join('\n') + '\n';
  
  fs.writeFileSync(path.join(OUTPUT_DIR, 'index.ts'), indexContent, 'utf-8');
  
  console.log(`\n✨ Successfully generated ${totalProcessed} icon components!`);
  console.log(`📦 Output directory: ${OUTPUT_DIR}`);
}

// Run the script
try {
  processIcons();
} catch (error) {
  console.error('Error generating icons:', error);
  process.exit(1);
}
