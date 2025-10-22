/**
 * Core Design Tokens - Single source of truth for all theme variables
 * 
 * These tokens form the foundation of the design system and should not be 
 * changed lightly. They are used to generate CSS variables, Tailwind theme,
 * and other platform-specific outputs.
 */

// Base color tokens - Your beautiful brand light theme as defaults
export const colorTokens = {
  // All color values are now in oklch format: "oklch(L C H)"
  BrandNewColor: "oklch(0.60 0.20 280)",
  // Base colors - clean light background
  background: "oklch(1 0 0)",              // Pure white
  foreground: "oklch(0.18 0.05 220)",      // Dark gray text

  // Primary brand colors
  primary: "oklch(0.51 0.19 230)",         // Brand blue
  "primary-foreground": "oklch(1 0 0)",   // White text on primary

  // Secondary colors
  secondary: "oklch(0.95 0.03 215)",       // Very light blue
  "secondary-foreground": "oklch(0.18 0.05 220)", // Dark text on light secondary

  // Muted colors
  muted: "oklch(0.97 0.01 215)",           // Almost white blue
  "muted-foreground": "oklch(0.46 0.02 220)", // Medium gray text

  // Accent colors
  accent: "oklch(0.62 0.21 224)",          // Accent blue
  "accent-foreground": "oklch(1 0 0)",    // White text on accent

  // Status colors
  destructive: "oklch(0.60 0.19 0)",       // Red
  "destructive-foreground": "oklch(1 0 0)",
  success: "oklch(0.36 0.16 142)",         // Green
  "success-foreground": "oklch(1 0 0)",
  warning: "oklch(0.50 0.18 38)",          // Orange
  "warning-foreground": "oklch(0 0 0)",
  info: "oklch(0.60 0.19 217)",            // Blue info color
  "info-foreground": "oklch(1 0 0)",
  danger: "oklch(0.60 0.19 0)",            // Red danger (alias for destructive)
  "danger-foreground": "oklch(1 0 0)",

  // UI elements
  border: "oklch(0.91 0.02 215)",          // Light blue border
  input: "oklch(0.91 0.02 215)",           // Same as border
  ring: "oklch(0.58 0.21 224)",            // Same as primary

  // Cards and popovers
  popover: "oklch(1 0 0)",                 // White
  "popover-foreground": "oklch(0.18 0.05 220)",  // Dark text
  card: "oklch(1 0 0)",                    // White
  "card-foreground": "oklch(0.18 0.05 220)",     // Dark text

  // Brand colors (your full palette)
  "brand-primary": "oklch(0.58 0.21 224)",      // brand-500
  "brand-secondary": "oklch(0.95 0.03 215)",    // brand-50
  "brand-accent": "oklch(0.70 0.22 224)",       // brand-250
  "brand-neutral": "oklch(0.46 0.02 220)",      // Neutral gray
  
  // Utility colors (commonly needed)
  overlay: "oklch(0 0 0)",                   // Modal overlays
  "overlay-foreground": "oklch(1 0 0)",    // Text on overlays
  surface: "oklch(0.98 0.01 0)",            // Surface backgrounds
  "surface-foreground": "oklch(0.18 0.05 220)",  // Text on surfaces
  highlight: "oklch(0.80 0.18 60)",         // Highlight color
  "highlight-foreground": "oklch(0.18 0.05 220)", // Text on highlights
} as const;

// Layout and spacing tokens
export const layoutTokens = {
  radius: "0.5rem",
} as const;

// Typography tokens (for future expansion)
export const typographyTokens = {
  // Font families could go here in the future
  // "font-family-base": "'Inter', sans-serif",
} as const;

// Animation tokens (for future expansion)  
export const animationTokens = {
  // Animation durations could go here in the future
  // "duration-fast": "150ms",
  // "duration-normal": "300ms",
} as const;

// Combine all base tokens
export const baseTokens = { 
  ...colorTokens, 
  ...layoutTokens,
  ...typographyTokens,
  ...animationTokens 
};

// Type definitions for better TypeScript support
export type ColorToken = keyof typeof colorTokens;
export type LayoutToken = keyof typeof layoutTokens;
export type TypographyToken = keyof typeof typographyTokens;
export type AnimationToken = keyof typeof animationTokens;
export type BaseToken = keyof typeof baseTokens;