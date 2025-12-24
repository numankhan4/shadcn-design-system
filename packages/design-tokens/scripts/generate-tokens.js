// Token Generator Script for Automated Design Token Pipeline
// Usage: node scripts/generate-tokens.js

const fs = require('fs');
const path = require('path');
const { oklch, parse } = require('culori');

const logger = require('./logger');

const operationLogger = logger.createOperationLogger('generate-tokens');

// Utility: Normalize any string to valid CSS variable name
function normalizeCssVarName(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
}

// Utility: Convert RGB to OKLCH for shadow colors
function rgbToOklch(r, g, b, a = 1) {
  // RGB values from Figma are in 0-255 range
  // Convert to hex first for culori parsing
  const toHex = (val) => Math.round(val).toString(16).padStart(2, '0');
  const hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`;

  const color = parse(hex);
  if (!color) return `rgba(${r}, ${g}, ${b}, ${a})`;
  const oklchColor = oklch(color);
  if (!oklchColor) return `rgba(${r}, ${g}, ${b}, ${a})`;

  const l = (oklchColor.l * 100).toFixed(3);
  const c = oklchColor.c.toFixed(5);
  const h = typeof oklchColor.h === 'number' ? oklchColor.h.toFixed(3) : '0';
  const alpha = a.toFixed(3);
  return `oklch(${l}% ${c} ${h}${alpha < 1 ? ` / ${alpha}` : ''})`;
}

// Utility: Convert Figma effect (DROP_SHADOW) to CSS box-shadow
function effectToBoxShadow(effectValue) {
  if (!effectValue || !effectValue.effects || !Array.isArray(effectValue.effects)) {
    return null;
  }

  const shadows = effectValue.effects
    .filter(effect => effect.type === 'DROP_SHADOW')
    .map(effect => {
      const { color, offset, radius, spread } = effect;
      const x = offset?.x ?? 0;
      const y = offset?.y ?? 0;
      const blur = radius ?? 0;
      const spreadVal = spread ?? 0;

      // Convert color to OKLCH
      const colorStr = rgbToOklch(
        color.r,
        color.g,
        color.b,
        color.a ?? 1
      );

      return `${x}px ${y}px ${blur}px ${spreadVal}px ${colorStr}`;
    });

  return shadows.length > 0 ? shadows.join(', ') : null;
}

// Utility: Normalize Figma token names to Tailwind v4 conventions
function hexToOklch(hex) {
  const color = parse(hex);
  if (!color) return hex;
  const oklchColor = oklch(color);
  if (!oklchColor) return hex;
  // Format: oklch(L C H / alpha)
  const l = (oklchColor.l * 100).toFixed(3); // percent
  const c = oklchColor.c.toFixed(5);
  const h = typeof oklchColor.h === 'number' ? oklchColor.h.toFixed(3) : '0';
  const alpha = (typeof oklchColor.alpha === 'number' ? oklchColor.alpha : 1).toFixed(3);
  return `oklch(${l}% ${c} ${h}${alpha < 1 ? ` / ${alpha}` : ''})`;
}

function normalizeTokens(tokens) {
  const normalized = {};
  for (const variable of tokens) {
    let newKey = variable.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-') // replace all non-alphanumeric with dash
      .replace(/-+/g, '-')         // collapse multiple dashes
      .replace(/^-+/, '')          // trim leading dashes
      .replace(/-+$/, '');         // trim trailing dashes
    // Remove any leading 'opacity-' for color shade tokens
    if (newKey.startsWith('opacity-')) {
      newKey = newKey.replace(/^opacity-/, '');
    }
    // Guarantee valid CSS variable name: must start with a letter
    newKey = newKey.replace(/^[^a-z]+/, '');
    if (!['color', 'string', 'number'].includes(variable.type)) continue;
    let value = variable.value;
    if (variable.type === 'color' && typeof value === 'string' && /^#([A-Fa-f0-9]{6,8})$/.test(value)) {
      value = hexToOklch(value);
    }
    if (typeof value === 'object') continue;
    normalized[`--${newKey}`] = value;
  }
  return normalized;
}

// Utility: Validate token schema (basic)
function validateTokens(tokens) {
  // Example: Ensure required keys and oklch format
  for (const [key, value] of Object.entries(tokens)) {
    if (value === undefined || value === null || value === '') {
      // Skip tokens with missing/empty value
      delete tokens[key];
      continue;
    }
    // Add more validation as needed
  }
}

// Utility: Generate output files
function generateOutputs({ defaultLight, defaultDark, hcLight, hcDark }) {
  // Tailwind v4 CSS-first @theme block output
  function themeBlock(light, dark) {
    // Read custom top and bottom CSS if present
    let customTop = '';
    let customBottom = '';
    const topPath = path.join(__dirname, '../src/core/tokens.theme.top.css');
    const bottomPath = path.join(__dirname, '../src/core/tokens.theme.bottom.css');
    if (fs.existsSync(topPath)) {
      customTop = fs.readFileSync(topPath, 'utf-8') + '\n';
    }
    if (fs.existsSync(bottomPath)) {
      customBottom = '\n' + fs.readFileSync(bottomPath, 'utf-8');
    }

    // For dark, use same variable names as light (no -dark suffix)
    const themeVars = Object.entries(light)
      .map(([key, value]) => `  ${key}: ${value};`)
      .join('\n');

    let out = customTop;
    out += ':root {\n  color-scheme: light;\n' + themeVars + '\n}\n';

    if (dark && Object.keys(dark).length > 0) {
      const darkVars = Object.entries(dark)
        .map(([key, value]) => {
          // Remove -dark suffix for all dark theme variables
          const keyName = key.replace(/-dark$/, '');
          return `  ${keyName}: ${value};`;
        })
        .join('\n');
      out += '\n[data-theme="dark"] {\n  color-scheme: dark;\n' + darkVars + '\n}\n';
    }

    // --- PATCH: Map all base primitives in [data-theme="inline"] ---
    // Group primitives by type for Tailwind v4
    const inlineVars = Object.keys(light)
      .map((key) => {
        const name = key.replace(/^--/, '');
        // Find the prefix for mapping - use Tailwind v4 conventions
        let twPrefix = '';
        if (name.startsWith('color-') || name.startsWith('colors-')) {
          twPrefix = '--' + name;
        } else if (name.startsWith('opacity-')) {
          // Opacity tokens get --color- prefix
          twPrefix = '--color-' + name;
        } else if (name.startsWith('spacing-')) {
          twPrefix = '--' + name;
        } else if (name.startsWith('font-size-')) {
          twPrefix = '--' + name;
        } else if (name.startsWith('radius-')) {
          twPrefix = '--' + name;
        } else if (name.startsWith('shadow-')) {
          twPrefix = '--' + name;
        } else if (name.startsWith('font-')) {
          twPrefix = '--' + name;
        } else if (name.startsWith('custom-')) {
          twPrefix = '--' + name;
        } else if (name.startsWith('exception-')) {
          twPrefix = '--' + name;
        } else if (/^chart-\d+$/.test(name)) {
          twPrefix = '--color-' + name;
        } else if (name.startsWith('sidebar') || name.startsWith('sidebar-')) {
          twPrefix = '--color-' + name;
        } else {
          // Default: map as --color-{name} for semantic color tokens
          if (/^(primary|secondary|accent|muted|destructive|success|warning|info|danger|background|foreground|border|input|ring|popover|card|brand|overlay|surface|highlight)/.test(name)) {
            twPrefix = '--color-' + name;
          } else {
            twPrefix = '--' + name;
          }
        }
        return `  ${twPrefix}: var(--${name});`;
      })
      .join('\n');
    out += '\n@theme inline {\n' + inlineVars + '\n}\n';

    out += customBottom;
    return out;
  }

  // Helper to filter and normalize
  function filterAndNormalize(tokens) {
    if (!tokens || typeof tokens !== 'object') return {};
    // Keep all tokens including opacity tokens
    const filtered = Object.fromEntries(Object.entries(tokens));
    const normalized = {};
    for (const [key, value] of Object.entries(filtered)) {
      let cleanKey = key.replace(/^--+/, '');
      cleanKey = cleanKey.replace(/\s+/g, '-');
      const normKey = `--${normalizeCssVarName(cleanKey)}`;
      normalized[normKey] = value;
    }
    return normalized;
  }

  // Destructure arguments for clarity and avoid ReferenceError
  const args = arguments[0] || {};
  const _defaultLight = args.defaultLight || {};
  const _defaultDark = args.defaultDark || {};
  const _hcLight = args.hcLight || {};
  const _hcDark = args.hcDark || {};
  let themeCss = '';
  themeCss += themeBlock(filterAndNormalize(_defaultLight), filterAndNormalize(_defaultDark));
  // Insert high contrast blocks before @theme inline
  let hcCss = '';
  hcCss += '\n[data-theme="highContrast"] {\n';
  hcCss += Object.entries(filterAndNormalize(_hcLight)).map(([key, value]) => `  ${key}: ${value};`).join('\n');
  hcCss += '\n}\n';
  if (_hcDark && Object.keys(_hcDark).length > 0) {
    hcCss += '[data-theme="highContrastDark"] {\n';
    hcCss += Object.entries(filterAndNormalize(_hcDark)).map(([key, value]) => {
      const keyName = key.replace(/-dark$/, '');
      return `  ${keyName}: ${value};`;
    }).join('\n');
    hcCss += '\n}\n';
  }

  // --- NEW: Write theme-variables.json ---
  // Helper to strip -dark suffix from keys
  function stripDarkSuffix(obj) {
    return Object.fromEntries(
      Object.entries(obj).map(([k, v]) => [k.replace(/-dark$/, ''), v])
    );
  }
  const themeVariables = {
    light: filterAndNormalize(defaultLight),
    dark: stripDarkSuffix(filterAndNormalize(defaultDark)),
    highContrast: filterAndNormalize(hcLight),
    highContrastDark: stripDarkSuffix(filterAndNormalize(hcDark))
  };
  fs.writeFileSync(
    path.join(__dirname, '../dist/theme-variables.json'),
    JSON.stringify(themeVariables, null, 2)
  );

  // Copy colors-explorer.html to dist and fix JSON paths
  const explorerHtmlPath = path.join(__dirname, '../explorer/colors-explorer.html');
  const distExplorerPath = path.join(__dirname, '../dist/colors-explorer.html');

  if (fs.existsSync(explorerHtmlPath)) {
    let htmlContent = fs.readFileSync(explorerHtmlPath, 'utf-8');

    // Fix JSON fetch paths to work from dist folder
    // Change ../dist/ to ./
    htmlContent = htmlContent.replace(
      /\.\.\//g,
      "./"
    );

    fs.writeFileSync(distExplorerPath, htmlContent);
    operationLogger.info({
      action: 'explorer_copied',
      source: 'explorer/explorer.html',
      destination: 'dist/colors-explorer.html',
      status: 'success'
    });
  }

  // --- NEW: Write primitives.json ---
  // Primitives: all variables from 💨 Tailwind collection (colors, radii, font sizes, etc.)
  // This requires access to tailwindColors from the main pipeline, so we pass it in as a global
  if (globalThis._tailwindPrimitives) {
    const primitives = {};
    for (const [name, v] of Object.entries(globalThis._tailwindPrimitives)) {
      let value = v.value;
      if (v.isAlias && typeof value === 'object') {
        // Try to resolve alias if possible
        value = value.name || value;
      }
      if (v.type === 'color' && typeof value === 'string' && /^#([A-Fa-f0-9]{6,8})$/.test(value)) {
        value = hexToOklch(value);
      }
      if (typeof value === 'object') continue;
      primitives[`--${normalizeCssVarName(name)}`] = value;
    }
    fs.writeFileSync(
      path.join(__dirname, '../dist/primitives.json'),
      JSON.stringify(primitives, null, 2)
    );
  }
  // Find @theme inline and insert hcCss before it
  const inlineIdx = themeCss.indexOf('@theme inline');
  let finalCss;
  if (inlineIdx !== -1) {
    finalCss = themeCss.slice(0, inlineIdx) + hcCss + themeCss.slice(inlineIdx);
  } else {
    finalCss = themeCss + hcCss;
  }
  fs.writeFileSync(
    path.join(__dirname, '../dist/tokens.theme.css'),
    finalCss
  );

  // CSS Custom Properties for both modes
  // This function now expects: { defaultLight, defaultDark, hcLight, hcDark }
  // Defensive: filter and normalize all theme objects
  const safeDefaultLight = filterAndNormalize(defaultLight || {});
  const safeDefaultDark = filterAndNormalize(defaultDark || {});
  const safeHCLight = filterAndNormalize(hcLight || {});
  const safeHCDark = filterAndNormalize(hcDark || {});
  const cssDefaultLight = Object.entries(safeDefaultLight)
    .map(([key, value]) => `  ${key}: ${value};`)
    .join('\n');
  const cssDefaultDark = Object.entries(safeDefaultDark)
    .map(([key, value]) => `  ${key}: ${value};`)
    .join('\n');
  const cssHCLight = Object.entries(safeHCLight)
    .map(([key, value]) => `  ${key}: ${value};`)
    .join('\n');
  const cssHCDark = Object.entries(safeHCDark)
    .map(([key, value]) => `  ${key}: ${value};`)
    .join('\n');
  fs.writeFileSync(
    path.join(__dirname, '../dist/tokens.css'),
    `:root {\n${cssDefaultLight}\n}\n.dark {\n${cssDefaultDark}\n}\n.high-contrast {\n${cssHCLight}\n}\n.high-contrast.dark {\n${cssHCDark}\n}`
  );

  // JS/TS Object (both modes)
  // JS/TS Object (Default theme only)
  fs.writeFileSync(
    path.join(__dirname, '../dist/tokens.js'),
    `module.exports = {
      light: ${JSON.stringify(safeDefaultLight, null, 2)},
      dark: ${JSON.stringify(safeDefaultDark, null, 2)},
      highContrast: ${JSON.stringify(safeHCLight, null, 2)},
      highContrastDark: ${JSON.stringify(safeHCDark, null, 2)}
    };`
  );

  const dtsPath = path.join(__dirname, "../dist/tokens.d.ts");

  // Infer keys dynamically from generated tokens
  const lightKeys = Object.keys(safeDefaultLight || {});
  const darkKeys = Object.keys(safeDefaultDark || {});
  const hcLightKeys = Object.keys(safeHCLight || {});
  const hcDarkKeys = Object.keys(safeHCDark || {});
  const allKeys = Array.from(new Set([...lightKeys, ...darkKeys, ...hcLightKeys, ...hcDarkKeys]));

  const dts = `// Auto-generated file. Do not edit manually.
// Generated by scripts/generate-tokens.js

export interface BaseToken {
  name: string;
  value: string | number;
  type?: string;
}

export interface ColorToken extends BaseToken {
  category: 'color';
}

export interface LayoutToken extends BaseToken {
  category: 'layout';
}

export const baseTokens: Record<string, BaseToken>;
export const colorTokens: Record<string, ColorToken>;
export const layoutTokens: Record<string, LayoutToken>;

export const light: {
${lightKeys.map(k => `  "${k}": string;`).join("\n")}
};

export const dark: {
${darkKeys.map(k => `  "${k}": string;`).join("\n")}
};

export const highContrast: {
${hcLightKeys.map(k => `  "${k}": string;`).join("\n")}
};

export const highContrastDark: {
${hcDarkKeys.map(k => `  "${k}": string;`).join("\n")}
};

declare const tokens: {
  baseTokens: typeof baseTokens;
  colorTokens: typeof colorTokens;
  layoutTokens: typeof layoutTokens;
  light: typeof light;
  dark: typeof dark;
  highContrast: typeof highContrast;
  highContrastDark: typeof highContrastDark;
};

export default tokens;
`;

  fs.writeFileSync(dtsPath, dts, "utf8");
  operationLogger.info({
    action: 'type_definitions_generated',
    file: 'dist/tokens.d.ts',
    size: dts.length,
    status: 'success'
  });

  // Tailwind Config Extension (light mode only for now)
  // Group tokens by type for Tailwind v4 compatibility
  function groupForTailwind(tokens) {
    const config = {
      colors: {},
      spacing: {},
      fontSize: {},
      boxShadow: {},
      borderRadius: {},
      fontFamily: {},
      // Add more as needed
    };
    for (const [key, value] of Object.entries(tokens)) {
      // Remove leading dashes for matching
      const cleanKey = key.replace(/^--+/, '');
      if (/^(colors?-|accent-|primary-|secondary-|neutral-|success-|warning-|destructive-|info-)/.test(cleanKey)) {
        config.colors[cleanKey] = value;
      } else if (/^(spacing-)/.test(cleanKey)) {
        config.spacing[cleanKey.replace('spacing-', '')] = value;
      } else if (/^(font-size-)/.test(cleanKey)) {
        config.fontSize[cleanKey.replace('font-size-', '')] = value;
      } else if (/^(shadow-)/.test(cleanKey)) {
        config.boxShadow[cleanKey.replace('shadow-', '')] = value;
      } else if (/^(radius-)/.test(cleanKey)) {
        config.borderRadius[cleanKey.replace('radius-', '')] = value;
      } else if (/^(font-)/.test(cleanKey) && !cleanKey.startsWith('font-size-')) {
        config.fontFamily[cleanKey.replace('font-', '')] = value;
      }
      // Add more mappings as needed
    }
    // Remove empty keys
    Object.keys(config).forEach(k => { if (Object.keys(config[k]).length === 0) delete config[k]; });
    return config;
  }
}


// Main Pipeline
function run() {
  const figmaPath = path.join(__dirname, '../src/core/variables.json');
  const customPath = path.join(__dirname, '../src/core/custom-variables.json');
  const figmaRaw = JSON.parse(fs.readFileSync(figmaPath, 'utf-8'));

  // 1. Extract base color primitives from 💨 Tailwind
  let tailwindColors = {};
  let ThemeVars = {};
  let modeVars = { light: [], dark: [] };
  let effectVars = { light: [], dark: [] };
  let modeVarsLookup = {}; // Lookup map for ☀️ Mode variables by name

  for (const collection of figmaRaw.collections || []) {
    if (collection.name === '💨 Tailwind') {
      for (const mode of collection.modes || []) {
        for (const v of mode.variables || []) {
          tailwindColors[v.name] = v;
        }
      }
    }
    if (collection.name === '🚀 Theme') {
      for (const mode of collection.modes || []) {
        for (const v of mode.variables || []) {
          ThemeVars[v.name] = v;
        }
      }
    }
    if (collection.name === '☀️  Mode') {
      for (const mode of collection.modes || []) {
        if (/dark/i.test(mode.name)) {
          modeVars.dark.push(...(mode.variables || []));
        } else {
          modeVars.light.push(...(mode.variables || []));
        }
        // Build lookup for all mode variables
        for (const v of mode.variables || []) {
          modeVarsLookup[v.name] = v;
        }
      }
    }
    // Extract box-shadow effects from Effects collection
    if (collection.name === 'Effects') {
      for (const mode of collection.modes || []) {
        for (const v of mode.variables || []) {
          if (v.type === 'effect' && v.name.includes('box-shadow')) {
            // Categorize by Light/Dark prefix
            if (v.name.startsWith('Light/')) {
              effectVars.light.push(v);
            } else if (v.name.startsWith('Dark/')) {
              effectVars.dark.push(v);
            }
          }
        }
      }
    }
  }

  // Helper to resolve aliases recursively
  function resolveValue(variable, seen = new Set()) {
    if (!variable) return undefined;
    if (typeof variable.value === 'string' || typeof variable.value === 'number') return variable.value;
    if (seen.has(variable)) return undefined; // prevent cycles
    seen.add(variable);
    // Alias: value is { name, collection? }
    let ref = variable.value;
    let refVar;
    if (ref.collection === '🚀 Theme' && ThemeVars[ref.name]) {
      refVar = ThemeVars[ref.name];
    } else if (ref.collection === '💨 Tailwind' && tailwindColors[ref.name]) {
      refVar = tailwindColors[ref.name];
    } else if (ref.collection === '☀️  Mode' && modeVarsLookup[ref.name]) {
      refVar = modeVarsLookup[ref.name];
    } else if (tailwindColors[ref.name]) {
      refVar = tailwindColors[ref.name];
    } else if (ThemeVars[ref.name]) {
      refVar = ThemeVars[ref.name];
    } else if (modeVarsLookup[ref.name]) {
      refVar = modeVarsLookup[ref.name];
    }
    if (refVar) return resolveValue(refVar, seen);
    return undefined;
  }

  // Helper: Find theme modes by name
  function findThemeModes(themeName) {
    for (const collection of figmaRaw.collections || []) {
      if (collection.name === '🚀 Theme') {
        for (const mode of collection.modes || []) {
          if (mode.name === themeName) {
            // Split variables by dark/non-dark
            const lightVars = [];
            const darkVars = [];
            for (const v of mode.variables || []) {
              if (v.name.endsWith('-dark')) {
                darkVars.push(v);
              } else {
                lightVars.push(v);
              }
            }
            return { lightVars, darkVars };
          }
        }
      }
    }
    return { lightVars: [], darkVars: [] };
  }

  // Build tokens for Default and High Contrast
  function buildTokens(vars) {
    const tokens = {};
    const shadowGroups = {}; // Track shadow components for combining

    for (const v of vars) {
      let value = v.value;
      if (v.isAlias) {
        value = resolveValue(v);
      }

      // Handle effect type (box-shadow)
      if (v.type === 'effect' && typeof v.value === 'object') {
        const shadowValue = effectToBoxShadow(v.value);
        if (shadowValue) {
          let name = v.name;
          // Remove Light/Dark/ prefix and box-shadow/ prefix
          name = name.replace(/^Light\/box-shadow\//i, '');
          name = name.replace(/^Dark\/box-shadow\//i, '');
          name = normalizeCssVarName(name);
          name = name.replace(/-dark$/, '');
          tokens[`--shadow-${name}`] = shadowValue;
        }
        continue;
      }

      if (!['color', 'string', 'number'].includes(v.type)) continue;
      if (v.type === 'color' && typeof value === 'string' && /^#([A-Fa-f0-9]{6,8})$/.test(value)) {
        value = hexToOklch(value);
      }
      if (typeof value === 'object') continue;
      let name = v.name.replace(/^theme\//, '');
      name = normalizeCssVarName(name);
      // Remove -dark suffix for all dark/highContrastDark tokens
      name = name.replace(/-dark$/, '');

      // Transform to Tailwind v4 conventions
      // 1. Border radius: --border-radius-* → --radius-* with px units
      if (name.startsWith('border-radius-')) {
        const radiusName = name.replace('border-radius-', '');
        name = `radius-${radiusName}`;
        if (typeof value === 'number') {
          value = value === 9999 ? '9999px' : `${value}px`;
        }
      }

      // 2. Typography: --typography-* → --font-size-* with px units
      else if (name.startsWith('typography-')) {
        const typeName = name.replace('typography-', '');
        name = `font-size-${typeName}`;
        if (typeof value === 'number') {
          value = `${value}px`;
        }
      }

      // 3. Font families: --font-family-font-* → --font-* with fallbacks
      else if (name.startsWith('font-family-font-')) {
        const fontName = name.replace('font-family-font-', '');
        name = `font-${fontName}`;
        // Add fallback stacks
        if (fontName === 'sans') {
          value = `${value}, ui-sans-serif, system-ui, sans-serif`;
        } else if (fontName === 'serif') {
          value = `${value}, ui-serif, Georgia, serif`;
        } else if (fontName === 'mono') {
          value = `${value}, ui-monospace, monospace`;
        }
      }

      // 4. Shadows: Group decomposed properties for later combining
      else if (name.match(/^shadow-(.+?)-(offset-x|offset-y|blur-radius|spread-radius|color)$/)) {
        const match = name.match(/^shadow-(.+?)-(offset-x|offset-y|blur-radius|spread-radius|color)$/);
        const shadowName = match[1];
        const prop = match[2];

        if (!shadowGroups[shadowName]) {
          shadowGroups[shadowName] = {};
        }
        shadowGroups[shadowName][prop] = value;
        continue; // Don't add decomposed properties directly
      }

      tokens[`--${name}`] = value;
    }

    // Combine shadow properties into box-shadow values
    for (const [shadowName, props] of Object.entries(shadowGroups)) {
      const x = props['offset-x'] || '0';
      const y = props['offset-y'] || '0';
      const blur = props['blur-radius'] || '0';
      const spread = props['spread-radius'] || '0';
      const color = props['color'] || 'transparent';

      // Add px units to numeric values
      const xPx = typeof x === 'number' ? `${x}px` : x;
      const yPx = typeof y === 'number' ? `${y}px` : y;
      const blurPx = typeof blur === 'number' ? `${blur}px` : blur;
      const spreadPx = typeof spread === 'number' ? `${spread}px` : spread;

      tokens[`--shadow-${shadowName}`] = `${xPx} ${yPx} ${blurPx} ${spreadPx} ${color}`;
    }

    return tokens;
  }

  // Filter opacity tokens from Mode collection
  // Only include tokens matching pattern: opacity/{color}/{level}
  const opacityTokenPattern = /^opacity\/[^\/]+\/\d+$/;
  const opacityLight = modeVars.light.filter(v => opacityTokenPattern.test(v.name));
  const opacityDark = modeVars.dark.filter(v => opacityTokenPattern.test(v.name));

  // Helper: Extract custom variables from theme modes (similar to opacity pattern)
  // Separates light/dark variants by -dark suffix AND by mode position
  function extractCustomVariablesFromThemeModes(themeName) {
    const customVarsLight = [];
    const customVarsDark = [];
    const customVarNamesFromTheme = new Set(); // Track which custom vars are already in 🚀 Theme
    const customVarsFromMode = { light: {}, dark: {} }; // Track custom vars from ☀️ Mode with their source info
    
    for (const collection of figmaRaw.collections || []) {
      if (collection.name === '🚀 Theme') {
        for (const mode of collection.modes || []) {
          if (mode.name === themeName) {
            for (const v of mode.variables || []) {
              // Match custom/* pattern
              if (v.name.startsWith('custom/')) {
                customVarNamesFromTheme.add(v.name);
                if (v.name.endsWith('-dark')) {
                  // Explicit -dark suffix → dark theme variant
                  customVarsDark.push(v);
                } else {
                  // No -dark suffix → could be light-only or shared
                  // Check if same variable exists with -dark suffix in the same mode
                  const hasDarkVariant = mode.variables?.some(var_v => var_v.name === `${v.name}-dark`);
                  
                  if (hasDarkVariant) {
                    // Light-only (dark variant exists separately with -dark suffix)
                    customVarsLight.push(v);
                  } else {
                    // Shared (no explicit dark variant, used in both light and dark)
                    // Add to both light and dark to ensure they appear in all themes
                    customVarsLight.push(v);
                    customVarsDark.push(v);
                  }
                }
              }
            }
          }
        }
      }
      // Also extract custom variables from ☀️ Mode collection
      // Use mode-specific dark variables to override shared variables in dark themes
      if (collection.name === '☀️  Mode') {
        for (const mode of collection.modes || []) {
          for (const v of mode.variables || []) {
            // Match custom/* pattern
            if (v.name.startsWith('custom/')) {
              if (/dark/i.test(mode.name)) {
                // Dark mode - store for potential dark theme override
                customVarsFromMode.dark[v.name] = v;
              } else {
                // Light mode - store for potential light theme override
                customVarsFromMode.light[v.name] = v;
              }
            }
          }
        }
      }
    }
    
    // Apply mode-specific overrides from ☀️ Mode:
    // For variables that exist in both 🚀 Theme AND ☀️ Mode,
    // use the ☀️ Mode dark version for dark themes
    for (const [varName, darkModeVar] of Object.entries(customVarsFromMode.dark)) {
      if (customVarNamesFromTheme.has(varName)) {
        // This variable exists in both collections
        // Replace the dark theme version with the mode-specific one
        const indexInDark = customVarsDark.findIndex(v => v.name === varName);
        if (indexInDark >= 0) {
          customVarsDark[indexInDark] = darkModeVar;
        } else {
          // Add it if not found (in case it wasn't added earlier)
          customVarsDark.push(darkModeVar);
        }
      } else {
        // Variable only in ☀️ Mode, not in 🚀 Theme
        customVarsDark.push(darkModeVar);
      }
    }
    
    // Similarly for light mode
    for (const [varName, lightModeVar] of Object.entries(customVarsFromMode.light)) {
      if (customVarNamesFromTheme.has(varName)) {
        // Variable exists in both collections
        // Use 🚀 Theme light version (already added, keep it)
        // But we could override if needed
      } else {
        // Variable only in ☀️ Mode, not in 🚀 Theme
        const indexInLight = customVarsLight.findIndex(v => v.name === varName);
        if (indexInLight < 0) {
          customVarsLight.push(lightModeVar);
        }
      }
    }
    
    return { customVarsLight, customVarsDark };
  }

  // Extract Default theme
  const defaultTheme = findThemeModes('Default');
  const defaultCustomVars = extractCustomVariablesFromThemeModes('Default');
  const defaultLight = buildTokens([...defaultTheme.lightVars, ...effectVars.light, ...opacityLight, ...defaultCustomVars.customVarsLight]);
  const defaultDark = buildTokens([...defaultTheme.darkVars, ...effectVars.dark, ...opacityDark, ...defaultCustomVars.customVarsDark]);
  
  // Extract High Contrast theme
  const hcTheme = findThemeModes('High Contrast');
  const hcCustomVars = extractCustomVariablesFromThemeModes('High Contrast');
  const hcLight = buildTokens([...hcTheme.lightVars, ...effectVars.light, ...opacityLight, ...hcCustomVars.customVarsLight]);
  const hcDark = buildTokens([...hcTheme.darkVars, ...effectVars.dark, ...opacityDark, ...hcCustomVars.customVarsDark]);

  // Add custom tokens if any
  let customVars = [];
  if (fs.existsSync(customPath)) {
    const customRaw = JSON.parse(fs.readFileSync(customPath, 'utf-8'));
    if (Array.isArray(customRaw)) {
      customVars = customRaw;
    } else if (customRaw.variables) {
      customVars = customRaw.variables;
    }
  }
  if (customVars.length > 0) {
    Object.assign(defaultLight, normalizeTokens(customVars));
    Object.assign(defaultDark, normalizeTokens(customVars));
    Object.assign(hcLight, normalizeTokens(customVars));
    Object.assign(hcDark, normalizeTokens(customVars));
  }

  // Validate
  const startTime = Date.now();
  operationLogger.info({
    action: 'validation_starting',
    status: 'processing'
  });

  validateTokens(defaultLight);
  validateTokens(defaultDark);
  validateTokens(hcLight);
  validateTokens(hcDark);

  // Output
  // Pass tailwindColors to global for primitives output
  globalThis._tailwindPrimitives = tailwindColors;
  generateOutputs({ defaultLight, defaultDark, hcLight, hcDark });
  delete globalThis._tailwindPrimitives;

  operationLogger.info({
    action: 'tokens_generated',
    defaultLight: Object.keys(defaultLight).length,
    defaultDark: Object.keys(defaultDark).length,
    highContrastLight: Object.keys(hcLight).length,
    highContrastDark: Object.keys(hcDark).length,
    status: 'success'
  });

  const duration = Date.now() - startTime;
  operationLogger.info({
    action: 'complete',
    duration: `${duration}ms`,
    totalTokens: Object.keys(defaultLight).length + Object.keys(defaultDark).length,
    status: 'success'
  });
}

run();
