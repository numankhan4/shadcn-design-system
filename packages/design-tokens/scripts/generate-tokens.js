// Utility: Normalize any string to valid CSS variable name
function normalizeCssVarName(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
}
// Token Generator Script for Automated Design Token Pipeline
// Usage: node scripts/generate-tokens.js

const fs = require('fs');
const path = require('path');
const { oklch, parse } = require('culori');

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
    out += ':root {\n' + themeVars + '\n}\n';

    if (dark && Object.keys(dark).length > 0) {
      const darkVars = Object.entries(dark)
        .map(([key, value]) => {
          // Remove -dark suffix for all dark theme variables
          const keyName = key.replace(/-dark$/, '');
          return `  ${keyName}: ${value};`;
        })
        .join('\n');
      out += '\n@theme dark {\n' + darkVars + '\n}\n';
    }

    // --- PATCH: Map all base primitives in @theme inline ---
    // Group primitives by type for Tailwind v4
    const inlineVars = Object.keys(light)
      .map((key) => {
        const name = key.replace(/^--/, '');
        // Find the prefix for mapping - use Tailwind v4 conventions
        let twPrefix = '';
        if (name.startsWith('color-') || name.startsWith('colors-')) {
          twPrefix = '--' + name;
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
    const filtered = Object.fromEntries(
      Object.entries(tokens).filter(([key]) => !key.replace(/^--/, '').startsWith('opacity-'))
    );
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
  hcCss += '\n.high-contrast {\n';
  hcCss += Object.entries(filterAndNormalize(_hcLight)).map(([key, value]) => `  ${key}: ${value};`).join('\n');
  hcCss += '\n}\n';
  if (_hcDark && Object.keys(_hcDark).length > 0) {
    hcCss += '.high-contrast.dark {\n';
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

  // Ensure explorer directory exists before writing files
  const explorerDistDir = path.join(__dirname, '../dist/explorer');
  if (!fs.existsSync(explorerDistDir)) {
    fs.mkdirSync(explorerDistDir, { recursive: true });
  }

  // for explorer
   fs.writeFileSync(
    path.join(__dirname, '../dist/explorer/theme-variables.json'),
    JSON.stringify(themeVariables, null, 2)
  );

  // Copy colors-explorer.html to dist and resolve all dependencies
  const explorerHtmlPath = path.join(__dirname, '../explorer/colors-explorer.html');
  const distExplorerPath = path.join(__dirname, '../dist/explorer/colors-explorer.html');
  
  if (fs.existsSync(explorerHtmlPath)) {
    let htmlContent = fs.readFileSync(explorerHtmlPath, 'utf-8');
    
    // Fix JSON fetch paths: ./dist/ becomes ./
    htmlContent = htmlContent.replace(
      /fetch\s*\(\s*['"`]\.\/dist\//g,
      "fetch('./"
    );
    
    // Remove the import map and ES module import dependencies
    // Replace the importmap section with inline color conversion functions
    htmlContent = htmlContent.replace(
      /<script type="importmap">[\s\S]*?<\/script>/,
      ''
    );
    
    // Replace the ES module import with inline color functions
    htmlContent = htmlContent.replace(
      /import \{ Color \} from 'color-core';/,
      `// Inline color conversion functions (replaces color-core dependency)
        function parseHex(hex) {
          const r = parseInt(hex.slice(1, 3), 16) / 255;
          const g = parseInt(hex.slice(3, 5), 16) / 255;
          const b = parseInt(hex.slice(5, 7), 16) / 255;
          return { r, g, b };
        }
        
        function rgbToHsl(r, g, b) {
          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          let h, s, l = (max + min) / 2;
          
          if (max === min) {
            h = s = 0;
          } else {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch (max) {
              case r: h = (g - b) / d + (g < b ? 6 : 0); break;
              case g: h = (b - r) / d + 2; break;
              case b: h = (r - g) / d + 4; break;
            }
            h /= 6;
          }
          
          return { h: h * 360, s: s * 100, l: l * 100 };
        }
        
        function Color(colorString) {
          return {
            toHex: function() {
              if (colorString.startsWith('#')) return colorString;
              if (colorString.startsWith('rgb')) {
                const matches = colorString.match(/\d+/g);
                if (matches && matches.length >= 3) {
                  const r = parseInt(matches[0]);
                  const g = parseInt(matches[1]);
                  const b = parseInt(matches[2]);
                  return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
                }
              }
              return colorString;
            },
            toRgb: function() {
              if (colorString.startsWith('#')) {
                const { r, g, b } = parseHex(colorString);
                return { r: r * 255, g: g * 255, b: b * 255 };
              }
              if (colorString.startsWith('rgb')) {
                const matches = colorString.match(/\d+/g);
                if (matches && matches.length >= 3) {
                  return { r: parseInt(matches[0]), g: parseInt(matches[1]), b: parseInt(matches[2]) };
                }
              }
              return { r: 0, g: 0, b: 0 };
            },
            toHsl: function() {
              let rgb;
              if (colorString.startsWith('#')) {
                const parsed = parseHex(colorString);
                rgb = { r: parsed.r, g: parsed.g, b: parsed.b };
              } else if (colorString.startsWith('rgb')) {
                const matches = colorString.match(/\d+/g);
                if (matches && matches.length >= 3) {
                  rgb = { r: parseInt(matches[0]) / 255, g: parseInt(matches[1]) / 255, b: parseInt(matches[2]) / 255 };
                } else {
                  rgb = { r: 0, g: 0, b: 0 };
                }
              } else {
                rgb = { r: 0, g: 0, b: 0 };
              }
              
              const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
              return { h: hsl.h, s: hsl.s, l: hsl.l };
            }
          };
        }`
    );
    
    fs.writeFileSync(distExplorerPath, htmlContent);
    console.log('✅ Copied colors-explorer.html to dist with all dependencies resolved');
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
    // Ensure explorer directory exists before writing files (already created above, but being explicit)
    if (!fs.existsSync(explorerDistDir)) {
      fs.mkdirSync(explorerDistDir, { recursive: true });
    }
    // for explorer
    fs.writeFileSync(
      path.join(__dirname, '../dist/explorer/primitives.json'),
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
    console.log("✅ Generated dist/tokens.d.ts");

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
    } else if (tailwindColors[ref.name]) {
      refVar = tailwindColors[ref.name];
    } else if (ThemeVars[ref.name]) {
      refVar = ThemeVars[ref.name];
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

  // Extract Default theme
  const defaultTheme = findThemeModes('Default');
  const defaultLight = buildTokens(defaultTheme.lightVars);
  const defaultDark = buildTokens(defaultTheme.darkVars);
  // Extract High Contrast theme
  const hcTheme = findThemeModes('High Contrast');
  const hcLight = buildTokens(hcTheme.lightVars);
  const hcDark = buildTokens(hcTheme.darkVars);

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
  validateTokens(defaultLight);
  validateTokens(defaultDark);
  validateTokens(hcLight);
  validateTokens(hcDark);

  // Output
  // Pass tailwindColors to global for primitives output
  globalThis._tailwindPrimitives = tailwindColors;
  generateOutputs({ defaultLight, defaultDark, hcLight, hcDark });
  delete globalThis._tailwindPrimitives;
  console.log('✅ Design tokens generated and outputs written for Default and High Contrast themes, plus primitives.json and theme-variables.json.');
}

run();
