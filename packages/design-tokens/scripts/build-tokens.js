const fs = require('fs');
const path = require('path');

/**
 * Build script to generate platform-specific outputs from design tokens
 * Generates CSS, JavaScript, and SASS formats
 */

// Import the theme system (we'll require the built JS)
const { themes, generateAllThemesCSS } = require('../dist/index.js');
const { baseTokens } = require('../dist/core/tokens.js');

// Create output directories
const distDir = path.join(__dirname, '../dist');
const platformsDir = path.join(distDir, 'platforms');

[
  path.join(platformsDir, 'css'),
  path.join(platformsDir, 'js'), 
  path.join(platformsDir, 'sass')
].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

/**
 * Generate CSS output
 */
function generateCSS() {
  console.log('📝 Generating CSS tokens...');
  
  // Generate main CSS file with all themes
  const css = generateAllThemesCSS();
  
  // Wrap all color values in hsl() for Tailwind v4
  function wrapHSL(value) {
    if (typeof value === 'string' && /^\d+(.\d+)?\s+\d+(.\d+)?%\s+\d+(.\d+)?%$/.test(value.trim())) {
      return `hsl(${value})`;
    }
    return value;
  }

  // Generate :root and theme classes with hsl() wrapped values
  const rootTheme = themes.light;
  const darkTheme = themes.dark;
  const contrastTheme = themes.contrast;

  function cssVarsBlock(vars) {
    return Object.entries(vars)
      .map(([k, v]) => `  ${k}: ${wrapHSL(v)};`)
      .join('\n');
  }

  // @theme inline block for Tailwind v4
  const themeInlineBlock = `@theme inline {\n${Object.keys(rootTheme.cssVars)
    .map(k => `  --color-${k.replace('--', '')}: var(${k});`)
    .join('\n')}\n}`;

  const cssOutput = `/**
 * C4 Design Tokens - CSS Custom Properties
 * Generated automatically from @c4/design-tokens
 * 
 * Usage:
 * @import '@c4/design-tokens/css';
 * 
 * Then use CSS custom properties:
 * .my-element {
 *   background-color: var(--primary);
 *   color: var(--primary-foreground);
 * }
 */

:root {\n${cssVarsBlock(rootTheme.cssVars)}\n}\n\n.dark {\n${cssVarsBlock(darkTheme.cssVars)}\n}\n\n.theme-contrast {\n${cssVarsBlock(contrastTheme.cssVars)}\n}\n\n${themeInlineBlock}\n`;

  fs.writeFileSync(
    path.join(platformsDir, 'css', 'tokens.css'),
    cssOutput
  );
  
  console.log('✅ CSS tokens generated at platforms/css/tokens.css');
}

/**
 * Generate JavaScript output
 */
function generateJS() {
  console.log('📝 Generating JavaScript tokens...');
  
  // Generate JavaScript object export
  const js = `/**
 * C4 Design Tokens - JavaScript Objects
 * Generated automatically from @c4/design-tokens
 * 
 * Usage:
 * import { tokens } from '@c4/design-tokens/js';
 */

export const tokens = ${JSON.stringify(baseTokens, null, 2)};

export const themes = {
  light: ${JSON.stringify(themes.light.cssVars, null, 2)},
  dark: ${JSON.stringify(themes.dark.cssVars, null, 2)},
  contrast: ${JSON.stringify(themes.contrast.cssVars, null, 2)},
};

export default tokens;
`;

  fs.writeFileSync(
    path.join(platformsDir, 'js', 'tokens.js'),
    js
  );
  
  console.log('✅ JavaScript tokens generated at platforms/js/tokens.js');
}

/**
 * Generate SASS output
 */
function generateSASS() {
  console.log('📝 Generating SASS tokens...');
  
  // Generate SASS variables
  let sass = `/**
 * C4 Design Tokens - SASS Variables
 * Generated automatically from @c4/design-tokens
 * 
 * Usage:
 * @import '@c4/design-tokens/sass';
 * 
 * Then use SASS variables:
 * .my-element {
 *   background-color: hsl($primary);
 *   color: hsl($primary-foreground);
 * }
 */

// Base tokens
`;

  // Add base tokens as SASS variables
  Object.entries(baseTokens).forEach(([token, value]) => {
    sass += `$${token}: ${value};\n`;
  });

  sass += `
// Theme-specific tokens (use with SASS mixins or maps)
$theme-light: (
${Object.entries(themes.light.cssVars).map(([prop, value]) => `  "${prop.replace('--', '')}": ${value}`).join(',\n')}
);

$theme-dark: (
${Object.entries(themes.dark.cssVars).map(([prop, value]) => `  "${prop.replace('--', '')}": ${value}`).join(',\n')}
);

$theme-contrast: (
${Object.entries(themes.contrast.cssVars).map(([prop, value]) => `  "${prop.replace('--', '')}": ${value}`).join(',\n')}
);
`;

  fs.writeFileSync(
    path.join(platformsDir, 'sass', 'tokens.scss'),
    sass
  );
  
  console.log('✅ SASS tokens generated at platforms/sass/tokens.scss');
}

/**
 * Main build function
 */
function build() {
  console.log('🏗️  Building design tokens for all platforms...\n');
  
  try {
    generateCSS();
    generateJS();
    generateSASS();
    
    console.log('\n🎉 All platform outputs generated successfully!');
    console.log('📦 Available imports:');
    console.log('   CSS:  @c4/design-tokens/css');
    console.log('   JS:   @c4/design-tokens/js'); 
    console.log('   SASS: @c4/design-tokens/sass');
    
  } catch (error) {
    console.error('❌ Build failed:', error.message);
    process.exit(1);
  }
}

// Only run if called directly
if (require.main === module) {
  build();
}

module.exports = { build };