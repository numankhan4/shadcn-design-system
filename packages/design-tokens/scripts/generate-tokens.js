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

// Utility: Convert color values to oklch format if needed
function convertColorsToOklch(tokens) {
  // Example: If value is hex or rgb, convert to oklch
  // For now, assume values are already oklch or valid CSS
  return tokens;
}

// Utility: Deep merge custom variables over Figma tokens
function mergeCustomTokens(base, custom) {
  return { ...base, ...custom };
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
function generateOutputs({ lightTokens, darkTokens }) {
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

    const themeVars = Object.entries(light)
      .map(([key, value]) => `  ${key}: ${value};`)
      .join('\n');

    let out = customTop;
    out += ':root {\n' + themeVars + '\n}\n';

    if (dark && Object.keys(dark).length > 0) {
      const darkVars = Object.entries(dark)
        .map(([key, value]) => `  ${key}: ${value};`)
        .join('\n');
      out += '\n@theme dark {\n' + darkVars + '\n}\n';
    }

    // --- PATCH: Map all base primitives in @theme inline ---
    // Group primitives by type for Tailwind v4
    const primitivePrefixes = [
      'color-', 'colors-', 'primary-', 'secondary-', 'accent-', 'neutral-', 'success-', 'warning-', 'destructive-', 'info-',
      'background', 'foreground', 'border', 'input', 'ring', 'popover', 'card', 'brand-', 'overlay', 'surface', 'highlight',
      'spacing-', 'font-size-', 'border-radius-', 'shadow-', 'font-family-', 'typography-', 'custom-', 'exception-', 'radius'
    ];
    const inlineVars = Object.keys(light)
      .map((key) => {
        const name = key.replace(/^--/, '');
        // Find the prefix for mapping
        let twPrefix = '';
        if (name.startsWith('color-') || name.startsWith('colors-')) {
          twPrefix = '--' + name;
        } else if (name.startsWith('spacing-')) {
          twPrefix = '--spacing-' + name.replace('spacing-', '');
        } else if (name.startsWith('font-size-')) {
          twPrefix = '--font-size-' + name.replace('font-size-', '');
        } else if (name.startsWith('border-radius-')) {
          twPrefix = '--border-radius-' + name.replace('border-radius-', '');
        } else if (name.startsWith('shadow-')) {
          twPrefix = '--shadow-' + name.replace('shadow-', '');
        } else if (name.startsWith('font-family-')) {
          twPrefix = '--font-family-' + name.replace('font-family-', '');
        } else if (name.startsWith('typography-')) {
          twPrefix = '--' + name;
        } else if (name.startsWith('custom-')) {
          twPrefix = '--' + name;
        } else if (name.startsWith('exception-')) {
          twPrefix = '--' + name;
        } else {
          // Default: map as --color-{name} for color tokens, else --{name}
          if (/^(primary|secondary|accent|muted|destructive|success|warning|info|danger|background|foreground|border|input|ring|popover|card|brand|overlay|surface|highlight|radius)/.test(name)) {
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

  const normalizedLight = filterAndNormalize(lightTokens);
  const normalizedDark = filterAndNormalize(darkTokens);

  // Write theme block after normalizedLight and normalizedDark are initialized
  fs.writeFileSync(
    path.join(__dirname, '../dist/tokens.theme.css'),
    themeBlock(normalizedLight, normalizedDark)
  );

  // CSS Custom Properties for both modes
  const cssLight = Object.entries(normalizedLight)
    .map(([key, value]) => `  ${key}: ${value};`)
    .join('\n');
  const cssDark = Object.entries(normalizedDark)
    .map(([key, value]) => `  ${key}: ${value};`)
    .join('\n');
  fs.writeFileSync(
    path.join(__dirname, '../dist/tokens.css'),
    `:root {\n${cssLight}\n}\n[data-theme="dark"] {\n${cssDark}\n}`
  );

  // JS/TS Object (both modes)
  fs.writeFileSync(
    path.join(__dirname, '../dist/tokens.js'),
    `module.exports = { light: ${JSON.stringify(normalizedLight, null, 2)}, dark: ${JSON.stringify(normalizedDark, null, 2)} };`
  );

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
      } else if (/^(typography-font-size-)/.test(cleanKey)) {
        config.fontSize[cleanKey.replace('typography-font-size-', '')] = value;
      } else if (/^(shadow-)/.test(cleanKey)) {
        config.boxShadow[cleanKey] = value;
      } else if (/^(border-radius-)/.test(cleanKey)) {
        config.borderRadius[cleanKey.replace('border-radius-', '')] = value;
      } else if (/^(font-family-)/.test(cleanKey)) {
        config.fontFamily[cleanKey.replace('font-family-', '')] = value;
      }
      // Add more mappings as needed
    }
    // Remove empty keys
    Object.keys(config).forEach(k => { if (Object.keys(config[k]).length === 0) delete config[k]; });
    return config;
  }
  const tailwindConfig = groupForTailwind(normalizedLight);
  fs.writeFileSync(
    path.join(__dirname, '../dist/tailwind.tokens.js'),
    `module.exports = ${JSON.stringify(tailwindConfig, null, 2)};`
  );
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

  // 2. Build semantic variable map for each mode (light/dark)
  function buildTokens(modeVars) {
    const tokens = {};
    for (const v of modeVars) {
      let value = v.value;
      if (v.isAlias) {
        value = resolveValue(v);
      }
      // Only include color, string, number
      if (!['color', 'string', 'number'].includes(v.type)) continue;
      // Convert hex to oklch if needed
      if (v.type === 'color' && typeof value === 'string' && /^#([A-Fa-f0-9]{6,8})$/.test(value)) {
        value = hexToOklch(value);
      }
      if (typeof value === 'object') continue;
      // Normalize name: theme/primary -> --primary, etc.
      let name = v.name.replace(/^theme\//, '');
      name = normalizeCssVarName(name);
      tokens[`--${name}`] = value;
    }
    return tokens;
  }

  // 3. Build tokens for light/dark
  let lightTokens = buildTokens(modeVars.light);
  let darkTokens = buildTokens(modeVars.dark);

  // 4. Add custom tokens if any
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
    lightTokens = { ...lightTokens, ...normalizeTokens(customVars) };
    darkTokens = { ...darkTokens, ...normalizeTokens(customVars) };
  }

  // 5. Validate and output
  validateTokens(lightTokens);
  validateTokens(darkTokens);
  generateOutputs({ lightTokens, darkTokens });
  console.log('✅ Design tokens generated and outputs written for both modes.');
}

run();
