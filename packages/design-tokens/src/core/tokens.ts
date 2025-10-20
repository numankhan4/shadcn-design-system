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
  foreground: "228 89% 14%",            // Dark gray text

  card: "0 0% 100%",                    
  "card-foreground": "228 89% 14%",     

  popover: "0 0% 100%",                 
  "popover-foreground": "228 89% 14%",  

  // Primary brand colors (your brand-500 hsla(0, 91%, 50%, 1.00))
  primary: "230 82% 44%",              // hsla(230, 82%, 44%, 1.00) converted to HSL
  "primary-foreground": "208 100% 95%",    // White text on primary
  
  // Secondary colors (lighter brand colors)
  secondary: "211 100% 89%",            // Very light blue (#E5F3FF area)
  "secondary-foreground": "226 36% 17%", // Dark text on light secondary
  
  // Muted colors (subtle backgrounds)
  muted: "211 100% 89%",                // Almost white blue (#F4FAFF area)
  "muted-foreground": "226 9% 46%",     // Medium gray text
  
  // Accent colors (your brand-300 #3F71FF)
  accent: "240 10% 96%",               // #3F71FF converted
  "accent-foreground": "226 36% 17%",     // White text on accent
  
  // Status colors
  destructive: "350 82% 44%",             // Red
  "destructive-foreground": "30 100% 98%",

  success: "142 76% 36%",               // Green
  "success-foreground": "0 0% 100%",

  warning: "38 92% 50%",                // Orange
  "warning-foreground": "0 0% 0%",

  info: "217 91% 60%",                  // Blue info color
  "info-foreground": "0 0% 100%",

  danger: "0 84% 60%",                  // Red danger (alias for destructive)
  "danger-foreground": "0 0% 100%",
  
  // UI elements
  border: "214 100% 80%",               // Light blue border (#C7E2FF area)
  input: "214 100% 80%",                // Same as border
  ring: "265 6% 60%",                   // Same as primary


  // sidebar
  sidebar: "240 7% 97%",               // Same as border
  "sidebar-foreground": "264 5% 19%",     // Text on sidebar
  sidebarPrimary: "260 5% 24%",      // brand-500
  "sidebar-primary-foreground": "240 7% 97%", // White text on sidebar primary
  sidebarAccent: "270 6% 94%",    // brand-50
  "sidebar-accent-foreground": "260 5% 24%", // Dark text on light sidebar secondary


  // charts
  chart1: "21 90% 48%",                // Chart color 1
  chart2: "175 84% 32%",                // Chart color 2
  chart3: "196 64% 24%",                // Chart color 3
  chart4: "41 96% 68%",                  // Chart color 4
  chart5: "38 97% 55%",                  // Chart color 5
  
  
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



  // Base colors Light
  Black: "0 0% 0%",
  White: "0 0% 100%",
  Neutral: "230 87% 51%",
  Gray: "231 7% 66%", 
  Orange: "30 96% 55%",
  Red: "357 87% 60%",
  Green: "135 59% 49%",
  Purple: "280 68% 60%",
  Cyan: "196 82% 53%",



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