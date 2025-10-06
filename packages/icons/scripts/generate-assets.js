const fs = require('fs');
const path = require('path');

/**
 * Generates static assets for consuming applications
 * Creates multiple formats: JSON, SVG files, and CSS sprites
 */
class AssetGenerator {
  constructor() {
    this.rootDir = path.resolve(__dirname, '..');
    this.srcIconsDir = path.join(this.rootDir, 'src', 'icons');
    this.distAssetsDir = path.join(this.rootDir, 'dist', 'assets');
  }

  async generate() {
    console.log('📦 Generating static assets...');
    
    // Ensure output directories exist
    const dirs = [
      this.distAssetsDir,
      path.join(this.distAssetsDir, 'json'),
      path.join(this.distAssetsDir, 'svg'),
      path.join(this.distAssetsDir, 'sprites')
    ];

    dirs.forEach(dir => {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
    });

    // Copy JSON files for dynamic loading
    await this.copyJsonAssets();
    
    // Generate individual SVG files
    await this.generateSvgFiles();
    
    // Generate CSS sprite
    await this.generateCssSprite();

    console.log('✅ Static assets generated');
  }

  async copyJsonAssets() {
    console.log('  📋 Copying JSON assets...');
    
    const srcJsonDir = this.srcIconsDir;
    const destJsonDir = path.join(this.distAssetsDir, 'json');

    // Copy all JSON files
    const jsonFiles = fs.readdirSync(srcJsonDir).filter(file => file.endsWith('.json'));
    
    for (const file of jsonFiles) {
      const srcFile = path.join(srcJsonDir, file);
      const destFile = path.join(destJsonDir, file);
      fs.copyFileSync(srcFile, destFile);
    }

    console.log(`    ✅ Copied ${jsonFiles.length} JSON files`);
  }

  async generateSvgFiles() {
    console.log('  🎨 Generating SVG files...');
    
    const metadataPath = path.join(this.srcIconsDir, 'metadata.json');
    if (!fs.existsSync(metadataPath)) {
      console.log('    ❌ No metadata.json found');
      return;
    }

    const metadata = JSON.parse(fs.readFileSync(metadataPath, 'utf8'));
    let svgCount = 0;

    for (const iconMeta of metadata) {
      const iconPath = path.join(this.srcIconsDir, `${iconMeta.name}.json`);
      if (!fs.existsSync(iconPath)) continue;

      const iconData = JSON.parse(fs.readFileSync(iconPath, 'utf8'));
      
      // Generate SVG for each variant
      for (const variant of iconData.variants) {
        const svgContent = iconData.svgContent[variant];
        if (!svgContent) continue;

        const fullSvg = `<svg
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  data-icon="${iconData.name}"
  data-variant="${variant}"
>
  ${svgContent}
</svg>`;

        const filename = `${iconData.name}-${variant}.svg`;
        const svgPath = path.join(this.distAssetsDir, 'svg', filename);
        fs.writeFileSync(svgPath, fullSvg);
        svgCount++;
      }
    }

    console.log(`    ✅ Generated ${svgCount} SVG files`);
  }

  async generateCssSprite() {
    console.log('  🎭 Generating CSS sprite...');
    
    const metadataPath = path.join(this.srcIconsDir, 'metadata.json');
    if (!fs.existsSync(metadataPath)) return;

    const metadata = JSON.parse(fs.readFileSync(metadataPath, 'utf8'));
    
    let css = `/* Auto-generated icon CSS sprite */
.c4-icon {
  display: inline-block;
  width: 1em;
  height: 1em;
  stroke-width: 0;
  stroke: currentColor;
  fill: currentColor;
}

.c4-icon--linear {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.c4-icon--outline {
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.c4-icon--bulk {
  fill: currentColor;
  stroke: currentColor;
  stroke-width: 1.5;
}

.c4-icon--bold {
  fill: none;
  stroke: currentColor;
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* Size variants */
.c4-icon--xs { width: 0.75rem; height: 0.75rem; }  /* 12px */
.c4-icon--sm { width: 1rem; height: 1rem; }       /* 16px */
.c4-icon--md { width: 1.25rem; height: 1.25rem; } /* 20px */
.c4-icon--lg { width: 1.5rem; height: 1.5rem; }   /* 24px */
.c4-icon--xl { width: 2rem; height: 2rem; }       /* 32px */

/* Icon definitions */
`;

    let svgSprite = `<svg xmlns="http://www.w3.org/2000/svg" style="display: none;">
`;

    for (const iconMeta of metadata) {
      const iconPath = path.join(this.srcIconsDir, `${iconMeta.name}.json`);
      if (!fs.existsSync(iconPath)) continue;

      const iconData = JSON.parse(fs.readFileSync(iconPath, 'utf8'));
      
      for (const variant of iconData.variants) {
        const svgContent = iconData.svgContent[variant];
        if (!svgContent) continue;

        const symbolId = `icon-${iconData.name}-${variant}`;
        
        // Add to sprite
        svgSprite += `  <symbol id="${symbolId}" viewBox="0 0 24 24">
    ${svgContent}
  </symbol>
`;

        // Add CSS class
        css += `.c4-icon--${iconData.name}-${variant}::before {
  content: '';
  -webkit-mask: url(#${symbolId});
  mask: url(#${symbolId});
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
}

`;
      }
    }

    svgSprite += '</svg>';

    // Write CSS file
    fs.writeFileSync(path.join(this.distAssetsDir, 'sprites', 'icons.css'), css);
    
    // Write SVG sprite
    fs.writeFileSync(path.join(this.distAssetsDir, 'sprites', 'icons.svg'), svgSprite);

    console.log('    ✅ CSS sprite generated');
  }
}

module.exports = AssetGenerator;

// Run if called directly
if (require.main === module) {
  const generator = new AssetGenerator();
  generator.generate().catch(console.error);
}