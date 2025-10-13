/**
 * Core Design Tokens - Single source of truth for all theme variables
 * 
 * These tokens form the foundation of the design system and should not be 
 * changed lightly. They are used to generate CSS variables, Tailwind theme,
 * and other platform-specific outputs.
 */

// Base color tokens - Your beautiful brand light theme as defaults
export const colorTokens = {
  BrandNewColor: "280 100% 60%",
  // Base colors - clean light background
  background: "0 0% 100%",              // Pure white
  foreground: "220 13% 18%",            // Dark gray text
  
  // Primary brand colors (your brand-500 hsla(0, 91%, 50%, 1.00))
  primary: "230 87% 51%",              // hsla(230, 87%, 51%, 1.00) converted to HSL
  "primary-foreground": "0 0% 100%",    // White text on primary
  
  // Secondary colors (lighter brand colors)
  secondary: "215 100% 95%",            // Very light blue (#E5F3FF area)
  "secondary-foreground": "220 13% 18%", // Dark text on light secondary
  
  // Muted colors (subtle backgrounds)
  muted: "215 100% 97%",                // Almost white blue (#F4FAFF area)
  "muted-foreground": "220 8% 46%",     // Medium gray text
  
  // Accent colors (your brand-300 #3F71FF)
  accent: "224 100% 62%",               // #3F71FF converted
  "accent-foreground": "0 0% 100%",     // White text on accent
  
  // Status colors
  destructive: "0 84% 60%",             // Red
  "destructive-foreground": "0 0% 100%",
  success: "142 76% 36%",               // Green
  "success-foreground": "0 0% 100%",
  warning: "38 92% 50%",                // Orange
  "warning-foreground": "0 0% 0%",
  info: "217 91% 60%",                  // Blue info color
  "info-foreground": "0 0% 100%",
  danger: "0 84% 60%",                  // Red danger (alias for destructive)
  "danger-foreground": "0 0% 100%",
  
  // UI elements
  border: "215 100% 91%",               // Light blue border (#C7E2FF area)
  input: "215 100% 91%",                // Same as border
  ring: "224 100% 58%",                 // Same as primary
  
  // Cards and popovers
  popover: "0 0% 100%",                 // White
  "popover-foreground": "220 13% 18%",  // Dark text
  card: "0 0% 100%",                    // White
  "card-foreground": "220 13% 18%",     // Dark text
  
  // Brand colors (your full palette)
  "brand-primary": "224 100% 58%",      // brand-500
  "brand-secondary": "215 100% 95%",    // brand-50
  "brand-accent": "224 100% 70%",       // brand-250
  "brand-neutral": "220 8% 46%",        // Neutral gray
  
  // Utility colors (commonly needed)
  overlay: "0 0% 0%",                   // Modal overlays
  "overlay-foreground": "0 0% 100%",    // Text on overlays
  surface: "0 0% 98%",                  // Surface backgrounds
  "surface-foreground": "220 13% 18%",  // Text on surfaces
  highlight: "60 100% 80%",             // Highlight color
  "highlight-foreground": "220 13% 18%", // Text on highlights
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