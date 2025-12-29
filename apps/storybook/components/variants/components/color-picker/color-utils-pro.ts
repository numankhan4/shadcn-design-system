/**
 * @file color-utils.ts
 * @description Color conversion utilities for ColorPicker component
 * Supports HEX, RGB, HSL, and HSV color formats with TypeScript type safety
 */

// ============================================================================
// Types
// ============================================================================

export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface HSL {
  h: number;
  s: number;
  l: number;
}

export interface HSV {
  h: number;
  s: number;
  v: number;
}

export interface RGBA extends RGB {
  a: number;
}

export interface HSLA extends HSL {
  a: number;
}

export type ColorFormat = 'hex' | 'rgb' | 'hsl' | 'hsv';

export interface ColorValue {
  hex: string;
  rgb: RGB;
  hsl: HSL;
  hsv: HSV;
  rgba: RGBA;
  hsla: HSLA;
}

// ============================================================================
// Validation
// ============================================================================

/**
 * Validates if a string is a valid HEX color
 */
export function isValidHex(hex: string): boolean {
  return /^#?([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3}|[A-Fa-f0-9]{8})$/.test(hex);
}

/**
 * Ensures a value is within a specified range
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Rounds a number to specified decimal places
 */
export function round(value: number, decimals = 0): number {
  return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
}

// ============================================================================
// HEX Conversions
// ============================================================================

/**
 * Converts HEX to RGB
 */
export function hexToRgb(hex: string): RGB | null {
  const cleanHex = hex.replace('#', '');
  
  if (!/^[A-Fa-f0-9]{3}$|^[A-Fa-f0-9]{6}$/.test(cleanHex)) {
    return null;
  }

  let r: number, g: number, b: number;

  if (cleanHex.length === 3) {
    r = Number.parseInt(cleanHex[0] + cleanHex[0], 16);
    g = Number.parseInt(cleanHex[1] + cleanHex[1], 16);
    b = Number.parseInt(cleanHex[2] + cleanHex[2], 16);
  } else {
    r = Number.parseInt(cleanHex.substring(0, 2), 16);
    g = Number.parseInt(cleanHex.substring(2, 4), 16);
    b = Number.parseInt(cleanHex.substring(4, 6), 16);
  }

  return { r, g, b };
}

/**
 * Converts RGB to HEX
 */
export function rgbToHex(rgb: RGB): string {
  const toHex = (n: number) => {
    const hex = clamp(Math.round(n), 0, 255).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };

  return `#${toHex(rgb.r)}${toHex(rgb.g)}${toHex(rgb.b)}`.toUpperCase();
}

// ============================================================================
// RGB Conversions
// ============================================================================

/**
 * Converts RGB to HSL
 */
export function rgbToHsl(rgb: RGB): HSL {
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;

  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (delta !== 0) {
    s = l > 0.5 ? delta / (2 - max - min) : delta / (max + min);

    switch (max) {
      case r:
        h = ((g - b) / delta + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / delta + 2) / 6;
        break;
      case b:
        h = ((r - g) / delta + 4) / 6;
        break;
    }
  }

  return {
    h: round(h * 360),
    s: round(s * 100),
    l: round(l * 100),
  };
}

/**
 * Converts RGB to HSV
 */
export function rgbToHsv(rgb: RGB): HSV {
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;

  let h = 0;
  let s = max === 0 ? 0 : delta / max;
  const v = max;

  if (delta !== 0) {
    switch (max) {
      case r:
        h = ((g - b) / delta + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / delta + 2) / 6;
        break;
      case b:
        h = ((r - g) / delta + 4) / 6;
        break;
    }
  }

  return {
    h: round(h * 360),
    s: round(s * 100),
    v: round(v * 100),
  };
}

// ============================================================================
// HSL Conversions
// ============================================================================

/**
 * Converts HSL to RGB
 */
export function hslToRgb(hsl: HSL): RGB {
  const h = hsl.h / 360;
  const s = hsl.s / 100;
  const l = hsl.l / 100;

  let r: number, g: number, b: number;

  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;

    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }

  return {
    r: round(r * 255),
    g: round(g * 255),
    b: round(b * 255),
  };
}

// ============================================================================
// HSV Conversions
/**
 * Converts HSL to HSV
 */
export function hslToHsv(hsl: HSL): HSV {
  // hsl: h [0-360], s [0-100], l [0-100]
  const h = hsl.h;
  const s = hsl.s / 100;
  const l = hsl.l / 100;
  const v = l + s * Math.min(l, 1 - l);
  const newS = v === 0 ? 0 : 2 * (1 - l / v);
  return {
    h,
    s: round(newS * 100),
    v: round(v * 100),
  };
}

/**
 * Converts HSV to HSL
 */
export function hsvToHsl(hsv: HSV): HSL {
  // hsv: h [0-360], s [0-100], v [0-100]
  const h = hsv.h;
  const s = hsv.s / 100;
  const v = hsv.v / 100;
  const l = v * (1 - s / 2);
  const newS = l === 0 || l === 1 ? 0 : (v - l) / Math.min(l, 1 - l);
  return {
    h,
    s: round(newS * 100),
    l: round(l * 100),
  };
}
// ============================================================================

/**
 * Converts HSV to RGB
 */
export function hsvToRgb(hsv: HSV): RGB {
  const h = hsv.h / 360;
  const s = hsv.s / 100;
  const v = hsv.v / 100;

  const i = Math.floor(h * 6);
  const f = h * 6 - i;
  const p = v * (1 - s);
  const q = v * (1 - f * s);
  const t = v * (1 - (1 - f) * s);

  let r: number, g: number, b: number;

  switch (i % 6) {
    case 0:
      r = v; g = t; b = p;
      break;
    case 1:
      r = q; g = v; b = p;
      break;
    case 2:
      r = p; g = v; b = t;
      break;
    case 3:
      r = p; g = q; b = v;
      break;
    case 4:
      r = t; g = p; b = v;
      break;
    case 5:
      r = v; g = p; b = q;
      break;
    default:
      r = g = b = 0;
  }

  return {
    r: round(r * 255),
    g: round(g * 255),
    b: round(b * 255),
  };
}

// ============================================================================
// Color String Formatting
// ============================================================================

/**
 * Formats RGB to CSS string
 */
export function rgbToString(rgb: RGB, alpha?: number): string {
  if (alpha !== undefined && alpha < 1) {
    return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
  }
  return `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
}

/**
 * Formats HSL to CSS string
 */
export function hslToString(hsl: HSL, alpha?: number): string {
  if (alpha !== undefined && alpha < 1) {
    return `hsla(${hsl.h}, ${hsl.s}%, ${hsl.l}%, ${alpha})`;
  }
  return `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
}

/**
 * Parses a CSS color string (hex, rgb, hsl) to RGB
 */
export function parseColorString(color: string): RGB | null {
  // Remove whitespace
  const cleanColor = color.trim().toLowerCase();

  // HEX format
  if (cleanColor.startsWith('#')) {
    return hexToRgb(cleanColor);
  }

  // RGB format
    const rgbRegex = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/;
    const rgbMatch = rgbRegex.exec(cleanColor);
  if (rgbMatch) {
      return {
        r: Number.parseInt(rgbMatch[1], 10),
        g: Number.parseInt(rgbMatch[2], 10),
        b: Number.parseInt(rgbMatch[3], 10),
      };
  }

  // HSL format
  const hslRegex = /hsla?\((\d+),\s*(\d+)%,\s*(\d+)%(?:,\s*([\d.]+))?\)/;
  const hslMatch = hslRegex.exec(cleanColor);
  if (hslMatch) {
    const hsl: HSL = {
        h: Number.parseInt(hslMatch[1], 10),
        s: Number.parseInt(hslMatch[2], 10),
        l: Number.parseInt(hslMatch[3], 10),
    };
    return hslToRgb(hsl);
  }

  return null;
}

/**
 * Converts any color format to a complete ColorValue object
 */
export function parseColor(color: string, alpha = 1): ColorValue | null {
  const rgb = parseColorString(color);
  if (!rgb) return null;

  const hsl = rgbToHsl(rgb);
  const hsv = rgbToHsv(rgb);
  const hex = rgbToHex(rgb);

  return {
    hex,
    rgb,
    hsl,
    hsv,
    rgba: { ...rgb, a: alpha },
    hsla: { ...hsl, a: alpha },
  };
}

/**
 * Gets contrast color (black or white) based on background luminance
 */
export function getContrastColor(rgb: RGB): string {
  // Calculate relative luminance
  const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
  return luminance > 0.5 ? '#000000' : '#FFFFFF';
}
