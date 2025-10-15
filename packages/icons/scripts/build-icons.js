const fs = require('fs');
const path = require('path');

/**
 * Simplified Icon Builder
 * 
 * This builder processes icons from local folders without upstream dependency
 */
class SimpleIconBuilder {
  constructor() {
    this.rootDir = path.resolve(__dirname, '..');
    this.iconsaxDir = path.join(this.rootDir, 'iconsax');
    this.customIconsDir = path.join(this.rootDir, 'custom-icons');
    this.outputDir = path.join(this.rootDir, 'src', 'icons');
    
    // Load configuration from config.ts
    this.config = this.loadConfig();
    // Convert to capitalize case for folder matching (Linear, Outline, Bulk, Bold)
    this.allowedVariants = this.config.enabledVariants.map(variant => 
      variant.charAt(0).toUpperCase() + variant.slice(1).toLowerCase()
    );
    
    console.log(`🔧 Using variants: ${this.allowedVariants.join(', ')}`);
  }

  loadConfig() {
    try {
      // Try to load the TypeScript config file
      const configPath = path.join(this.rootDir, 'src', 'core', 'config.ts');
      if (fs.existsSync(configPath)) {
        const configContent = fs.readFileSync(configPath, 'utf-8');
        // Extract enabledVariants from the config using regex
        const match = configContent.match(/enabledVariants:\s*\[(.*?)\]/s);
        if (match) {
          const variantsStr = match[1];
          const variants = variantsStr
            .split(',')
            .map(v => v.trim().replace(/['"]/g, ''))
            .filter(v => v.length > 0);
          return { enabledVariants: variants };
        }
      }
    } catch (error) {
      console.warn('⚠️  Could not load config, using defaults:', error.message);
    }
    
    // Fallback to default configuration
    return {
      enabledVariants: ['linear', 'outline', 'bulk', 'bold']
    };
  }

  async build() {
    console.log('🚀 Building C4 Icons...\n');
    
    // Process Iconsax icons (if available)
    const iconsaxIcons = await this.processIconsaxIcons();
    
    // Process custom icons
    const customIcons = await this.processCustomIcons();
    
    // Merge all icons
    const allIcons = [...iconsaxIcons, ...customIcons];
    
    if (allIcons.length === 0) {
      console.log('⚠️  No icons found! Creating sample icons...');
      await this.createSampleIcons();
      return;
    }
    
    // Generate metadata and icon files
    await this.generateMetadata(allIcons);
    await this.generateIconFiles(allIcons);
    

    // Ensure dist/react/index.js exists before generating React components
    const distReactDir = path.join(this.rootDir, 'dist', 'react');
    const distReactIndex = path.join(distReactDir, 'index.js');
    if (!fs.existsSync(distReactDir)) {
      fs.mkdirSync(distReactDir, { recursive: true });
    }
    if (!fs.existsSync(distReactIndex)) {
  // Minimal placeholder export to unblock codegen
  fs.writeFileSync(distReactIndex, 'module.exports = {};\n');
      console.log('⚠️  Created minimal dist/react/index.js placeholder. Please ensure real build logic populates this file.');
    }

    // Generate distribution assets
    await this.generateDistributionAssets();
    
    console.log(`\n🎉 Build complete!`);
    console.log(`📊 Total icons: ${allIcons.length}`);
    console.log(`   - Iconsax: ${iconsaxIcons.length}`);
    console.log(`   - Custom: ${customIcons.length}`);
  }

  async generateDistributionAssets() {
    console.log('\n🏗️  Generating distribution assets...');
    
    // Generate React components
    const ReactComponentGenerator = require('./generate-react-components');
    const reactGenerator = new ReactComponentGenerator();
    await reactGenerator.generate();
    
    // Generate static assets
    const AssetGenerator = require('./generate-assets');
    const assetGenerator = new AssetGenerator();
    await assetGenerator.generate();
    
    console.log('✅ Distribution assets generated');
  }

  async processIconsaxIcons() {
    console.log('📁 Processing Iconsax icons...');
    
    if (!fs.existsSync(this.iconsaxDir)) {
      console.log('⚠️  No Iconsax folder found, skipping...');
      return [];
    }

    const icons = [];
    
    // Read Iconsax metadata if available
    const metadataPath = path.join(this.iconsaxDir, 'meta-data.json');
    if (!fs.existsSync(metadataPath)) {
      console.log('⚠️  No Iconsax metadata found, scanning folders...');
      return await this.scanIconsaxFolders();
    }
    
    const metadata = JSON.parse(fs.readFileSync(metadataPath, 'utf8'));
    
    // Process each category
    for (const category of metadata.categories) {
      console.log(`  📂 Processing ${category.name}...`);
      
      for (const iconName of category.icons) {
        const iconData = await this.processIcon(iconName, category.name, 'iconsax');
        if (iconData) {
          icons.push(iconData);
        }
      }
    }
    
    console.log(`✅ Processed ${icons.length} Iconsax icons\n`);
    return icons;
  }

  async scanIconsaxFolders() {
    const icons = [];
    
    // Scan the Linear variant to find all icons
    const linearDir = path.join(this.iconsaxDir, 'Linear');
    if (!fs.existsSync(linearDir)) return icons;
    
    const categories = fs.readdirSync(linearDir, { withFileTypes: true })
      .filter(dirent => dirent.isDirectory())
      .map(dirent => dirent.name);
    
    for (const categoryName of categories) {
      const categoryPath = path.join(linearDir, categoryName);
      const iconFiles = fs.readdirSync(categoryPath)
        .filter(file => file.endsWith('.svg'))
        .map(file => file.replace('.svg', ''));
      
      for (const iconFile of iconFiles) {
        // Convert filename to PascalCase icon name
        const iconName = this.filenameToPascalCase(iconFile);
        const iconData = await this.processIcon(iconName, categoryName, 'iconsax');
        if (iconData) {
          icons.push(iconData);
        }
      }
    }
    
    return icons;
  }

  async processCustomIcons() {
    console.log('🎨 Processing custom icons...');
    
    if (!fs.existsSync(this.customIconsDir)) {
      console.log('⚠️  No custom icons folder found, skipping...');
      return [];
    }
    
    const icons = [];
    const metadataPath = path.join(this.customIconsDir, 'meta-data.json');
    
    if (!fs.existsSync(metadataPath)) {
      console.log('⚠️  No custom metadata found, scanning folders...');
      return await this.scanCustomFolders();
    }
    
    const metadata = JSON.parse(fs.readFileSync(metadataPath, 'utf8'));
    
    for (const category of metadata.categories) {
      console.log(`  📂 Processing custom ${category.name}...`);
      
      for (const iconName of category.icons) {
        const iconData = await this.processIcon(iconName, category.name, 'custom');
        if (iconData) {
          icons.push(iconData);
        }
      }
    }
    
    console.log(`✅ Processed ${icons.length} custom icons\n`);
    return icons;
  }

  async scanCustomFolders() {
    const icons = [];
    
    const linearDir = path.join(this.customIconsDir, 'Linear');
    if (!fs.existsSync(linearDir)) return icons;
    
    const categories = fs.readdirSync(linearDir, { withFileTypes: true })
      .filter(dirent => dirent.isDirectory())
      .map(dirent => dirent.name);
    
    for (const categoryName of categories) {
      const categoryPath = path.join(linearDir, categoryName);
      const iconFiles = fs.readdirSync(categoryPath)
        .filter(file => file.endsWith('.svg'))
        .map(file => file.replace('.svg', ''));
      
      for (const iconFile of iconFiles) {
        const iconName = this.filenameToPascalCase(iconFile);
        const iconData = await this.processIcon(iconName, categoryName, 'custom');
        if (iconData) {
          icons.push(iconData);
        }
      }
    }
    
    return icons;
  }

  async processIcon(iconName, categoryName, source) {
    const baseDir = source === 'custom' ? this.customIconsDir : this.iconsaxDir;
    const isCustom = source === 'custom';
    
    const iconData = {
      name: isCustom ? `custom-${iconName.toLowerCase().replace(/[^a-z0-9]/g, '-')}` : iconName.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      originalName: iconName,
      category: isCustom ? `custom-${categoryName.toLowerCase().replace(/[^a-z0-9]/g, '-')}` : categoryName.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      tags: isCustom ? ['custom', ...this.generateTags(iconName, categoryName)] : this.generateTags(iconName, categoryName),
      variants: [],
      svgContent: {},
      customIcon: isCustom,
      source
    };

    // Process variants
    let hasValidVariants = false;
    
    for (const variant of this.allowedVariants) {
      const svgPath = this.findIconPath(iconName, variant, baseDir);
      if (svgPath && fs.existsSync(svgPath)) {
        const svgContent = fs.readFileSync(svgPath, 'utf8');
        const processedSvg = this.processSvgContent(svgContent);
        
        iconData.svgContent[variant.toLowerCase()] = processedSvg;
        iconData.variants.push(variant.toLowerCase());
        hasValidVariants = true;
      }
    }

    return hasValidVariants ? iconData : null;
  }

  async createSampleIcons() {
    console.log('🎨 Creating sample icons...');
    
    // Ensure output directory exists
    if (!fs.existsSync(this.outputDir)) {
      fs.mkdirSync(this.outputDir, { recursive: true });
    }
    
    // Generate sample SVG content for enabled variants
    const sampleSvgContent = {};
    const enabledVariants = this.config.enabledVariants;
    
    if (enabledVariants.includes('linear')) {
      sampleSvgContent.linear = '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" stroke="currentColor" stroke-width="1.5" fill="none"/>';
    }
    if (enabledVariants.includes('outline')) {
      sampleSvgContent.outline = '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" stroke="currentColor" stroke-width="2" fill="none"/>';
    }
    if (enabledVariants.includes('bulk')) {
      sampleSvgContent.bulk = '<path d="M12 3l7 7v8a1 1 0 01-1 1h-12a1 1 0 01-1-1v-8l7-7z" fill="currentColor" fill-opacity="0.4"/><path d="M9 15h6v4H9z" fill="currentColor"/>';
    }
    if (enabledVariants.includes('bold')) {
      sampleSvgContent.bold = '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" stroke="currentColor" stroke-width="3" fill="none"/>';
    }

    const sampleIcons = [
      {
        name: 'home',
        originalName: 'Home',
        category: 'system',
        tags: ['home', 'house', 'dashboard', 'main'],
        variants: enabledVariants,
        svgContent: sampleSvgContent,
        customIcon: false,
        source: 'sample'
      },
      {
        name: 'user',
        originalName: 'User',
        category: 'social',
        tags: ['user', 'person', 'profile', 'account'],
        variants: ['linear', 'outline', 'bulk', 'bold'],
        svgContent: {
          linear: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="1.5" fill="none"/><circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="1.5" fill="none"/>',
          outline: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="2" fill="none"/>',
          bulk: '<circle cx="12" cy="7" r="4" fill="currentColor" fill-opacity="0.4"/><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2h16z" fill="currentColor"/>',
          bold: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="3" fill="none"/><circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="3" fill="none"/>'
        },
        customIcon: false,
        source: 'sample'
      },
      {
        name: 'search',
        originalName: 'Search',
        category: 'system',
        tags: ['search', 'find', 'magnify', 'lookup'],
        variants: ['linear', 'outline', 'bulk', 'bold'],
        svgContent: {
          linear: '<circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="m21 21-4.35-4.35" stroke="currentColor" stroke-width="1.5"/>',
          outline: '<circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="2" fill="none"/><path d="m21 21-4.35-4.35" stroke="currentColor" stroke-width="2"/>',
          bulk: '<circle cx="11" cy="11" r="8" fill="currentColor" fill-opacity="0.4"/><path d="m21 21-4.35-4.35" stroke="currentColor" stroke-width="2"/>',
          bold: '<circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="3" fill="none"/><path d="m21 21-4.35-4.35" stroke="currentColor" stroke-width="3"/>'
        },
        customIcon: false,
        source: 'sample'
      }
    ];
    
    await this.generateMetadata(sampleIcons);
    await this.generateIconFiles(sampleIcons);
    
    console.log(`✅ Created ${sampleIcons.length} sample icons`);
  }

  // Helper methods
  findIconPath(iconName, variant, baseDir) {
    const variantPath = path.join(baseDir, variant);
    
    if (!fs.existsSync(variantPath)) return null;
    
    const categoryDirs = fs.readdirSync(variantPath, { withFileTypes: true })
      .filter(dirent => dirent.isDirectory())
      .map(dirent => dirent.name);
    
    for (const categoryDir of categoryDirs) {
      const categoryPath = path.join(variantPath, categoryDir);
      const files = fs.readdirSync(categoryPath);
      
      const possibleNames = [
        `${iconName.toLowerCase()}.svg`,
        `${iconName.toLowerCase().replace(/([A-Z])/g, '-$1').toLowerCase()}.svg`,
        `${iconName.toLowerCase().replace(/([A-Z])/g, '-$1').toLowerCase().substring(1)}.svg`,
        `${iconName.replace(/([A-Z])/g, '-$1').toLowerCase().substring(1)}.svg`
      ];
      
      for (const possibleName of possibleNames) {
        if (files.includes(possibleName)) {
          return path.join(categoryPath, possibleName);
        }
      }
      
      const fuzzyMatch = files.find(file => {
        const baseName = file.replace('.svg', '');
        const iconBaseName = iconName.toLowerCase().replace(/[^a-z0-9]/g, '');
        const fileBaseName = baseName.toLowerCase().replace(/[^a-z0-9]/g, '');
        return fileBaseName === iconBaseName;
      });
      
      if (fuzzyMatch) {
        return path.join(categoryPath, fuzzyMatch);
      }
    }
    
    return null;
  }

  processSvgContent(svgContent) {
    let processed = svgContent.trim();
    

    
    // Fix malformed SVG attributes that exist in Iconsax source
    processed = processed.replace(/stroke-d=/g, 'd=');  // Fix stroke-d to d
    processed = processed.replace(/stroke-stroke-/g, 'stroke-');  // Fix stroke-stroke- to stroke-
    processed = processed.replace(/fill-fill-/g, 'fill-');  // Fix fill-fill- to fill-
    processed = processed.replace(/\s+=""|\s+=''/g, '');  // Remove empty attributes
    processed = processed.replace(/\s+([a-zA-Z-]+)="\s*"/g, '');  // Remove attributes with only whitespace
    processed = processed.replace(/\s+([a-zA-Z-]+)='\s*'/g, '');  // Remove attributes with only whitespace (single quotes)
    
    // Make compatible with shadcn/ui - be more specific to avoid replacing stroke-width etc
    processed = processed.replace(/stroke="#[^"]*"/g, 'stroke="currentColor"');
    processed = processed.replace(/fill="#[^"]*"(?!\w)/g, 'fill="currentColor"');  // Use negative lookahead to avoid fill-opacity
    
    // Remove fixed dimensions - be more specific to avoid stroke-width, stroke-height, etc
    processed = processed.replace(/\swidth="[^"]*"/g, '');  // Match width with preceding space
    processed = processed.replace(/\sheight="[^"]*"/g, ''); // Match height with preceding space
    

    
    // Extract inner content - match complete path elements including self-closing tags
    const pathMatches = processed.match(/<path[^>]*\/?>/g);
    if (pathMatches) {

      return pathMatches.join('\n');
    }
    
    const innerMatch = processed.match(/<svg[^>]*>(.*)<\/svg>/s);
    if (innerMatch) {

      return innerMatch[1].trim();
    }
    
    return processed;
  }

  filenameToPascalCase(filename) {
    return filename
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join('');
  }

  generateTags(iconName, categoryName) {
    const tags = [iconName.toLowerCase()];
    tags.push(categoryName.toLowerCase().replace(/[^a-z0-9]/g, ''));
    
    const semanticMap = {
      'home': ['house', 'dashboard', 'main'],
      'user': ['person', 'profile', 'account'],
      'search': ['find', 'lookup', 'magnify'],
      'settings': ['config', 'preferences', 'gear']
    };
    
    const lowerIconName = iconName.toLowerCase();
    for (const [key, values] of Object.entries(semanticMap)) {
      if (lowerIconName.includes(key)) {
        tags.push(...values);
      }
    }
    
    return [...new Set(tags)];
  }

  async generateMetadata(allIcons) {
    console.log('📋 Generating metadata...');
    
    if (!fs.existsSync(this.outputDir)) {
      fs.mkdirSync(this.outputDir, { recursive: true });
    }
    
    const metadata = allIcons.map(icon => ({
      name: icon.name,
      originalName: icon.originalName,
      category: icon.category,
      tags: icon.tags,
      variants: icon.variants,
      customIcon: icon.customIcon,
      source: icon.source
    }));

    fs.writeFileSync(
      path.join(this.outputDir, 'metadata.json'),
      JSON.stringify(metadata, null, 2)
    );

    const categories = {};
    allIcons.forEach(icon => {
      if (!categories[icon.category]) {
        categories[icon.category] = {
          name: icon.category,
          displayName: this.formatCategoryName(icon.category),
          icons: [],
          source: icon.source
        };
      }
      categories[icon.category].icons.push(icon.name);
    });

    fs.writeFileSync(
      path.join(this.outputDir, 'categories.json'),
      JSON.stringify(Object.values(categories), null, 2)
    );

    console.log('✅ Metadata generated');
  }

  async generateIconFiles(allIcons) {
    console.log('📄 Generating icon files...');
    
    for (const icon of allIcons) {
      const iconFilePath = path.join(this.outputDir, `${icon.name}.json`);
      
      const iconFileData = {
        name: icon.name,
        originalName: icon.originalName,
        category: icon.category,
        tags: icon.tags,
        variants: icon.variants,
        svgContent: icon.svgContent,
        customIcon: icon.customIcon,
        source: icon.source
      };

      fs.writeFileSync(iconFilePath, JSON.stringify(iconFileData, null, 2));
    }
    
    console.log(`✅ Generated ${allIcons.length} icon files`);
  }

  formatCategoryName(category) {
    return category
      .replace(/custom-/, 'Custom ')
      .replace(/-/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase());
  }
}

// Run the builder
const builder = new SimpleIconBuilder();
builder.build().catch(console.error);