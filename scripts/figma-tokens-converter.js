/**
 * Script to convert Figma tokens JSON to CSS variables
 * Usage: node scripts/figma-tokens-converter.js
 */

const fs = require('fs');
const path = require('path');

// Sample Figma tokens structure (adjust based on your export)
const figmaTokens = {
  "colors": {
    "brand": {
      "primary": {
        "value": "#3366FF",
        "type": "color"
      },
      "secondary": {
        "value": "#6B7280", 
        "type": "color"
      }
    },
    "neutral": {
      "white": {
        "value": "#FFFFFF",
        "type": "color"
      },
      "black": {
        "value": "#000000",
        "type": "color"
      }
    }
  },
  "spacing": {
    "sm": {
      "value": "8px",
      "type": "spacing"
    },
    "md": {
      "value": "16px", 
      "type": "spacing"
    }
  }
};

// Convert HEX to HSL
function hexToHsl(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0; // achromatic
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

  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

// Convert Figma tokens to your theme format
function convertTokensToTheme(tokens) {
  const theme = {
    name: "Figma Design System",
    cssVars: {}
  };

  // Map color tokens
  if (tokens.colors?.brand?.primary?.value) {
    theme.cssVars["--primary"] = hexToHsl(tokens.colors.brand.primary.value);
  }
  
  if (tokens.colors?.brand?.secondary?.value) {
    theme.cssVars["--secondary"] = hexToHsl(tokens.colors.brand.secondary.value);
  }

  // Map other tokens...
  // Add your specific mapping logic here

  return theme;
}

// Generate theme file
function generateThemeFile() {
  const theme = convertTokensToTheme(figmaTokens);
  
  const themeCode = `
// Auto-generated from Figma tokens
export const figmaTheme = ${JSON.stringify(theme, null, 2)};
`;

  fs.writeFileSync(
    path.join(__dirname, '../packages/dsm/src/lib/figma-theme.ts'), 
    themeCode
  );
  
  console.log('✅ Figma theme generated successfully!');
}

generateThemeFile();