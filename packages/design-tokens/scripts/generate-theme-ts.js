/**
 * Generate theme.ts from tokens.theme.css
 * Parses CSS custom properties and creates TypeScript theme configuration
 * 
 * Usage: node scripts/generate-theme-ts.js
 */

const fs = require('fs');
const path = require('path');

// Configuration
const CSS_INPUT_PATH = path.join(__dirname, '../dist/tokens.theme.css');
const TS_OUTPUT_PATH = path.join(__dirname, '../dist/config/theme.ts');
const JS_OUTPUT_PATH = path.join(__dirname, '../dist/config/theme.js');
const TYPES_OUTPUT_PATH = path.join(__dirname, '../dist/types/theme.d.ts');
const CONFIG_TYPES_OUTPUT_PATH = path.join(__dirname, '../dist/config/theme.d.ts');

// Default font values
const DEFAULT_FONT_SANS = 'Inter, ui-sans-serif, system-ui, sans-serif';
const DEFAULT_FONT_SERIF = 'Inter, ui-serif, Georgia, serif';
const DEFAULT_FONT_MONO = 'Inter, ui-monospace, monospace';

// Variables that are common to all themes (not theme-specific)
// Note: font-sans, font-serif, font-mono are now included in themes
const COMMON_STYLES = [
  'radius',
  'radius-none',
  'radius-xs',
  'radius-sm',
  'radius-md',
  'radius-lg',
  'radius-xl',
  'radius-rounded',
  'shadow-opacity',
  'shadow-blur',
  'shadow-spread',
  'shadow-offset-x',
  'shadow-offset-y',
  'shadow-2xs',
  'shadow-xs',
  'shadow-sm',
  'shadow-sm-1',
  'shadow-sm-2',
  'shadow-md',
  'shadow-md-1',
  'shadow-md-2',
  'shadow-lg',
  'shadow-lg-1',
  'shadow-lg-2',
  'shadow-xl',
  'shadow-xl-1',
  'shadow-xl-2',
  'shadow-2xl',
  'letter-spacing',
  'spacing'
];

/**
 * Parse CSS file and extract theme variables
 */
function parseCSSThemes(cssContent) {
  const themes = {
    light: {},
    dark: {}
  };

  // Extract :root (light theme) variables
  const rootMatch = cssContent.match(/:root\s*{([^}]*)}/s);
  if (rootMatch) {
    const variables = extractVariables(rootMatch[1]);
    themes.light = variables;
    themes.light['spacing'] = '0.25rem';
  }

  // Extract [data-theme="dark"] (dark theme) variables
  const darkMatch = cssContent.match(/\[data-theme="dark"\]\s*{([^}]*)}/s);
  if (darkMatch) {
    const variables = extractVariables(darkMatch[1]);
    themes.dark = variables;
  }

  // Add font properties to dark theme if not present (inherit from light theme)
  if (themes.light['font-sans'] && !themes.dark['font-sans']) {
    themes.dark['font-sans'] = themes.light['font-sans'];
  }
  if (themes.light['font-serif'] && !themes.dark['font-serif']) {
    themes.dark['font-serif'] = themes.light['font-serif'];
  }
  if (themes.light['font-mono'] && !themes.dark['font-mono']) {
    themes.dark['font-mono'] = themes.light['font-mono'];
  }
  themes.dark['spacing'] = '0.25rem';

  return themes;
}

/**
 * Extract CSS custom properties from a CSS block
 */
function extractVariables(cssBlock) {
  const variables = {};
  const lines = cssBlock.split('\n');

  for (const line of lines) {
    const trimmed = line.trim();
    
    // Skip empty lines and non-variable lines
    if (!trimmed || !trimmed.startsWith('--')) continue;
    
    // Skip color-scheme declaration
    if (trimmed.startsWith('color-scheme:')) continue;

    // Parse variable: --variable-name: value;
    const match = trimmed.match(/^--([\w-]+):\s*(.+?);?$/);
    if (match) {
      const [, name, value] = match;
      
      // Skip common/shared variables that aren't theme-specific
      const shouldSkip = COMMON_STYLES.some(common => name.startsWith(common.replace(/-/g, '-')));
      if (shouldSkip) continue;

      // Convert CSS variable name to camelCase key (with hyphens)
      const key = name;
      variables[key] = value.trim();
    }
  }

  return variables;
}

/**
 * Format value for TypeScript output
 */
function formatValue(value) {
  // Already a string, just ensure it's properly quoted
  return `'${value.replace(/'/g, "\\'")}'`;
}

/**
 * Generate TypeScript theme object
 */
function generateThemeObject(theme, indent = 2) {
  const entries = Object.entries(theme);
  if (entries.length === 0) return '{}';

  const indentStr = ' '.repeat(indent);
  const lines = entries.map(([key, value]) => {
    return `${indentStr}'${key}': ${formatValue(value)}`;
  });

  return `{\n${lines.join(',\n')}\n${' '.repeat(indent - 2)}}`;
}

/**
 * Generate JavaScript (CommonJS) file content
 */
function generateJavaScriptFile(themes) {
  const { light, dark } = themes;

  return `// Auto-generated theme configuration (ESM)
// DO NOT EDIT MANUALLY - Generated from tokens.theme.css

export const COMMON_STYLES = ${JSON.stringify(COMMON_STYLES, null, 2)}

const DEFAULT_FONT_SANS =
  ${formatValue(DEFAULT_FONT_SANS)}

const DEFAULT_FONT_SERIF =
  ${formatValue(DEFAULT_FONT_SERIF)}

const DEFAULT_FONT_MONO =
  ${formatValue(DEFAULT_FONT_MONO)}

// Default light theme styles
const defaultLightThemeStyles = ${generateThemeObject(light)}

// Default dark theme styles
const defaultDarkThemeStyles = ${generateThemeObject(dark)}

// Default theme state
const defaultThemeState = {
  light: defaultLightThemeStyles,
  dark: defaultDarkThemeStyles
}

// ES Module exports
export {
  DEFAULT_FONT_SANS,
  DEFAULT_FONT_SERIF,
  DEFAULT_FONT_MONO,
  defaultLightThemeStyles,
  defaultDarkThemeStyles,
  defaultThemeState
}

// Default export
export default {
  COMMON_STYLES,
  DEFAULT_FONT_SANS,
  DEFAULT_FONT_SERIF,
  DEFAULT_FONT_MONO,
  defaultLightThemeStyles,
  defaultDarkThemeStyles,
  defaultThemeState
}
`;
}

/**
 * Generate TypeScript file content
 */
function generateTypeScriptFile(themes) {
  const { light, dark } = themes;

  return `// Type Imports
import type { ThemeStyles } from '../types/theme'

export const COMMON_STYLES = ${JSON.stringify(COMMON_STYLES, null, 2)}

export const DEFAULT_FONT_SANS =
  ${formatValue(DEFAULT_FONT_SANS)}

export const DEFAULT_FONT_SERIF =
  ${formatValue(DEFAULT_FONT_SERIF)}

export const DEFAULT_FONT_MONO =
  ${formatValue(DEFAULT_FONT_MONO)}

// Default light theme styles
export const defaultLightThemeStyles: ThemeStyles['light'] = ${generateThemeObject(light)}

// Default dark theme styles
export const defaultDarkThemeStyles: ThemeStyles['dark'] = ${generateThemeObject(dark)}

// Default theme state
export const defaultThemeState: ThemeStyles = {
  light: defaultLightThemeStyles,
  dark: defaultDarkThemeStyles
}
`;
}

/**
 * Generate TypeScript type definitions
 */
function generateTypeDefinitions(themes) {
  const lightKeys = Object.keys(themes.light);
  const darkKeys = Object.keys(themes.dark);
  
  // Get all unique keys from both themes
  const allKeys = [...new Set([...lightKeys, ...darkKeys])];
  
  return `

/**
 * Theme style values - CSS custom property values
 */
export interface ThemeStyleProps {
  ${allKeys.map(k => `'${k}'?: string`).join('\n  ')}
  radius?: string
  spacing?: string
  'letter-spacing'?: string
  'shadow-color'?: string
  'shadow-opacity'?: string
  'shadow-spread'?: string
  'shadow-blur'?: string
  'shadow-offset-x'?: string
  'shadow-offset-y'?: string
}

/**
 * Theme metadata
 */
export type ThemeMetadata = {
  badge?: string
}

/**
 * Complete theme styles structure
 */
export interface ThemeStyles {
  light: ThemeStyleProps
  dark: ThemeStyleProps
  css?: Record<string, Record<string, string>>
  meta?: ThemeMetadata
}
  
export type ThemeEditorState = {
  styles: ThemeStyles
}

/**
 * Theme preset configuration
 */
export type ThemePreset = {
  light?: Partial<ThemeStyleProps>
  dark?: Partial<ThemeStyleProps>
  css?: Record<string, Record<string, string>>
  meta?: ThemeMetadata
}
`;
}

/**
 * Generate TypeScript type definitions for config exports
 */
function generateConfigTypeDefinitions() {
  return `// Auto-generated type definitions for theme configuration
// DO NOT EDIT MANUALLY - Generated from tokens.theme.css

export type { ThemeStyles, ThemeStyleProps, ThemePreset, ThemeMetadata } from '../types/theme'

export declare const COMMON_STYLES: readonly string[]

export declare const DEFAULT_FONT_SANS: string

export declare const DEFAULT_FONT_SERIF: string

export declare const DEFAULT_FONT_MONO: string

export declare const defaultLightThemeStyles: Record<string, string>

export declare const defaultDarkThemeStyles: Record<string, string>

export declare const defaultThemeState: {
  light: Record<string, string>
  dark: Record<string, string>
}
`;
}

/**
 * Main execution
 */
function main() {
  try {
    console.log('🎨 Generating theme.ts from tokens.theme.css...\n');

    // Check if input file exists
    if (!fs.existsSync(CSS_INPUT_PATH)) {
      console.error(`❌ Error: Input file not found at ${CSS_INPUT_PATH}`);
      console.error('   Please run the token generation script first.');
      process.exit(1);
    }

    // Read CSS file
    console.log(`📖 Reading CSS file: ${CSS_INPUT_PATH}`);
    const cssContent = fs.readFileSync(CSS_INPUT_PATH, 'utf-8');

    // Parse themes
    console.log('🔍 Parsing theme variables...');
    const themes = parseCSSThemes(cssContent);

    console.log(`   - Light theme: ${Object.keys(themes.light).length} variables`);
    console.log(`   - Dark theme: ${Object.keys(themes.dark).length} variables`);

    // Generate TypeScript content
    console.log('\n📝 Generating TypeScript file...');
    const tsContent = generateTypeScriptFile(themes);

    // Ensure output directory exists
    const outputDir = path.dirname(TS_OUTPUT_PATH);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    // Note: We don't write the TypeScript source file to dist as it's not needed
    // and would cause bundler issues when consumers try to import
    // Only the compiled JS and .d.ts files are needed
    // fs.writeFileSync(TS_OUTPUT_PATH, tsContent, 'utf-8');
    // console.log(`✅ Generated: ${TS_OUTPUT_PATH}`);

    // Generate JavaScript (CommonJS) content
    console.log('\n📝 Generating JavaScript (CommonJS) file...');
    const jsContent = generateJavaScriptFile(themes);
    fs.writeFileSync(JS_OUTPUT_PATH, jsContent, 'utf-8');
    console.log(`✅ Generated: ${JS_OUTPUT_PATH}`);

    // Generate type definitions
    console.log('\n📝 Generating type definitions...');
    const typeContent = generateTypeDefinitions(themes);
    
    const typesDir = path.dirname(TYPES_OUTPUT_PATH);
    if (!fs.existsSync(typesDir)) {
      fs.mkdirSync(typesDir, { recursive: true });
    }
    
    fs.writeFileSync(TYPES_OUTPUT_PATH, typeContent, 'utf-8');
    console.log(`✅ Generated: ${TYPES_OUTPUT_PATH}`);

    // Generate config type definitions
    console.log('\n📝 Generating config type definitions...');
    const configTypeContent = generateConfigTypeDefinitions();
    fs.writeFileSync(CONFIG_TYPES_OUTPUT_PATH, configTypeContent, 'utf-8');
    console.log(`✅ Generated: ${CONFIG_TYPES_OUTPUT_PATH}`);

    console.log('\n✨ Theme generation complete!\n');
  } catch (error) {
    console.error('❌ Error generating theme.ts:', error.message);
    console.error(error.stack);
    process.exit(1);
  }
}

// Run the script
main();
