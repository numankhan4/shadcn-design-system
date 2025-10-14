const fs = require('fs');
const path = require('path');

/**
 * Generates individual React components for each icon
 * This enables tree-shaking and better performance
 */
class ReactComponentGenerator {
  constructor() {
    this.rootDir = path.resolve(__dirname, '..');
    this.srcIconsDir = path.join(this.rootDir, 'src', 'icons');
    this.distReactDir = path.join(this.rootDir, 'dist', 'react', 'components');
  }

  async generate() {
    console.log('🎯 Generating React components...');
    
    // Ensure output directory exists
    if (!fs.existsSync(this.distReactDir)) {
      fs.mkdirSync(this.distReactDir, { recursive: true });
    }

    // Ensure dist/react/index.js exists for correct imports
    const distReactIndex = path.join(this.rootDir, 'dist', 'react', 'index.js');
    if (!fs.existsSync(distReactIndex)) {
      console.error('❌ dist/react/index.js not found. You must build the package before generating components.');
      return;
    }

    // Read metadata to get all icons
    const metadataPath = path.join(this.srcIconsDir, 'metadata.json');
    if (!fs.existsSync(metadataPath)) {
      console.log('❌ No metadata.json found. Run build first.');
      return;
    }

    const metadata = JSON.parse(fs.readFileSync(metadataPath, 'utf8'));
    
    // Generate component for each icon
    const componentExports = [];
    for (const iconMeta of metadata) {
      const componentName = this.generateComponent(iconMeta);
      if (componentName) {
        componentExports.push(componentName);
      }
    }

    // Generate index file that exports all components
    this.generateIndex(componentExports);

    console.log(`✅ Generated ${componentExports.length} React components`);
  }

  generateComponent(iconMeta) {
    const iconPath = path.join(this.srcIconsDir, `${iconMeta.name}.json`);
    if (!fs.existsSync(iconPath)) return null;

    const iconData = JSON.parse(fs.readFileSync(iconPath, 'utf8'));
    
    // Convert name to PascalCase for component name
    const componentName = this.toPascalCase(iconData.name);
    
    const componentCode = `import React from 'react';
import { createIconComponent } from '../index';

const iconData = ${JSON.stringify(iconData.svgContent, null, 2)};

export const ${componentName} = createIconComponent('${iconData.name}', iconData, '${componentName}');

${componentName}.displayName = '${componentName}';

export default ${componentName};
`;

    const componentFile = path.join(this.distReactDir, `${componentName}.js`);
    fs.writeFileSync(componentFile, componentCode);

    // Generate TypeScript declaration
    const declarationCode = `import { ReactIconProps } from '../index';
import { ForwardRefExoticComponent, RefAttributes } from 'react';

export declare const ${componentName}: ForwardRefExoticComponent<
  Omit<ReactIconProps, "ref"> & RefAttributes<SVGSVGElement>
>;

export default ${componentName};
`;

    const declarationFile = path.join(this.distReactDir, `${componentName}.d.ts`);
    fs.writeFileSync(declarationFile, declarationCode);

    return componentName;
  }

  generateIndex(componentNames) {
    // Generate barrel export - only individual named exports to avoid duplicates
    const indexCode = `// Auto-generated React icon components
${componentNames.map(name => `export { ${name} } from './${name}';`).join('\n')}
`;

    fs.writeFileSync(path.join(this.distReactDir, 'index.js'), indexCode);

    // Generate TypeScript declarations - only individual named exports to avoid duplicates
    const declarationCode = `// Auto-generated React icon component declarations
${componentNames.map(name => `export { ${name} } from './${name}';`).join('\n')}
`;

    fs.writeFileSync(path.join(this.distReactDir, 'index.d.ts'), declarationCode);
  }

  toPascalCase(str) {
    return str
      .replace(/[-_]/g, ' ')
      .replace(/\b\w/g, char => char.toUpperCase())
      .replace(/\s/g, '');
  }
}

module.exports = ReactComponentGenerator;

// Run if called directly
if (require.main === module) {
  const generator = new ReactComponentGenerator();
  generator.generate().catch(console.error);
}