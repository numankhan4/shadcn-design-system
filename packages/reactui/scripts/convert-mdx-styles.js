const fs = require('fs');
const path = require('path');
const glob = require('glob');

/**
 * Script to convert inline JSX styles to CSS classes in MDX files
 * for Storybook 10 compatibility
 */

// Style pattern mappings
const stylePatterns = [
  {
    // Hero banners with gradient backgrounds
    pattern: /<div style=\{\{\s*background:\s*['"]linear-gradient\(135deg,\s*hsl\(var\(--(?:destructive|primary)\)[^\)]*\)[^}]*color:\s*['"]white['"][^}]*padding:\s*['"]2rem['"][^}]*borderRadius:\s*['"]1rem['"][^}]*margin:\s*['"]2rem 0['"][^}]*textAlign:\s*['"]center['"][^}]*\}\}>/g,
    replacement: '<div className="sb-hero-banner">',
    description: 'Hero banner with gradient'
  },
  {
    // Generic muted background cards
    pattern: /<div style=\{\{\s*background:\s*['"]hsl\(var\(--muted\)\)['"][^}]*padding:\s*['"]1\.?5rem['"][^}]*borderRadius:\s*['"]0\.?5rem['"][^}]*margin:\s*['"]1\.?5rem 0['"][^}]*\}\}>/g,
    replacement: '<div className="sb-card">',
    description: 'Muted background card'
  },
  {
    // Card grid layouts
    pattern: /<div style=\{\{\s*display:\s*['"]grid['"][^}]*gridTemplateColumns:[^}]*gap:[^}]*margin:[^}]*\}\}>/g,
    replacement: '<div className="sb-card-grid">',
    description: 'Card grid layout'
  },
  {
    // Individual card items
    pattern: /<div style=\{\{\s*background:\s*['"]hsl\(var\(--card\)\)['"][^}]*border:[^}]*padding:\s*['"]1\.?5rem['"][^}]*borderRadius:[^}]*\}\}>/g,
    replacement: '<div className="sb-card-item">',
    description: 'Card item'
  },
  {
    // Text center utility
    pattern: /<div style=\{\{\s*textAlign:\s*['"]center['"][^}]*\}\}>/g,
    replacement: '<div className="sb-text-center">',
    description: 'Text center'
  },
  {
    // Simple padding wrapper
    pattern: /<div style=\{\{\s*padding:\s*['"]1rem['"][^}]*\}\}>/g,
    replacement: '<div className="sb-p-1">',
    description: 'Padding wrapper'
  },
  {
    // Token display flex
    pattern: /<div style=\{\{\s*display:\s*['"]flex['"][^}]*alignItems:\s*['"]center['"][^}]*gap:\s*['"]1rem['"][^}]*marginBottom:[^}]*\}\}>/g,
    replacement: '<div className="sb-token-display">',
    description: 'Token display'
  },
  {
    // Generic background muted
    pattern: /<div style=\{\{\s*background:\s*['"]hsl\(var\(--muted\)(?:\/[^)]+)?\)['"][^}]*\}\}>/g,
    replacement: '<div className="sb-bg-muted">',
    description: 'Muted background'
  }
];

// Inline style element patterns (h2, h3, p with style={{...}})
const inlineElementPatterns = [
  {
    pattern: /<h2 style=\{\{[^}]*\}\}>/g,
    replacement: '<h2>',
    description: 'h2 with inline styles'
  },
  {
    pattern: /<h3 style=\{\{[^}]*\}\}>/g,
    replacement: '<h3>',
    description: 'h3 with inline styles'
  },
  {
    pattern: /<p style=\{\{[^}]*\}\}>/g,
    replacement: '<p>',
    description: 'p with inline styles'
  }
];

function convertMdxFile(filePath) {
  console.log(`\n📝 Processing: ${path.relative(process.cwd(), filePath)}`);
  
  let content = fs.readFileSync(filePath, 'utf8');
  let changesMade = 0;
  const changes = [];

  // Apply div style conversions
  stylePatterns.forEach(({ pattern, replacement, description }) => {
    const matches = content.match(pattern);
    if (matches) {
      content = content.replace(pattern, replacement);
      changesMade += matches.length;
      changes.push(`  ✓ ${description}: ${matches.length} instance(s)`);
    }
  });

  // Remove inline styles from elements (but keep the element)
  inlineElementPatterns.forEach(({ pattern, replacement, description }) => {
    const matches = content.match(pattern);
    if (matches) {
      content = content.replace(pattern, replacement);
      changesMade += matches.length;
      changes.push(`  ✓ ${description}: ${matches.length} instance(s)`);
    }
  });

  if (changesMade > 0) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✅ Converted ${changesMade} style(s):`);
    changes.forEach(change => console.log(change));
    return changesMade;
  } else {
    console.log('ℹ️  No inline styles found');
    return 0;
  }
}

function main() {
  console.log('🚀 Starting MDX inline style conversion for Storybook 10 compatibility\n');
  console.log('=' .repeat(70));

  const mdxFiles = glob.sync('src/stories/**/*.mdx', {
    cwd: process.cwd(),
    absolute: true
  });

  if (mdxFiles.length === 0) {
    console.log('❌ No MDX files found in src/stories/');
    process.exit(1);
  }

  console.log(`\n📦 Found ${mdxFiles.length} MDX file(s)\n`);

  let totalChanges = 0;
  const processedFiles = [];

  mdxFiles.forEach(file => {
    const changes = convertMdxFile(file);
    if (changes > 0) {
      totalChanges += changes;
      processedFiles.push(path.relative(process.cwd(), file));
    }
  });

  console.log('\n' + '='.repeat(70));
  console.log('\n✨ Conversion Complete!\n');
  console.log(`📊 Summary:`);
  console.log(`   • Total files processed: ${mdxFiles.length}`);
  console.log(`   • Files modified: ${processedFiles.length}`);
  console.log(`   • Total style conversions: ${totalChanges}`);

  if (processedFiles.length > 0) {
    console.log(`\n📝 Modified files:`);
    processedFiles.forEach(file => console.log(`   • ${file}`));
  }

  console.log('\n⚠️  Note: Please review the changes and test in Storybook.');
  console.log('   Some complex inline styles may need manual adjustment.\n');
}

// Run the script
try {
  main();
} catch (error) {
  console.error('\n❌ Error during conversion:', error.message);
  process.exit(1);
}
