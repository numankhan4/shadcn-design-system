import { createTheme } from '../core/utils';

/**
 * Light Theme - Uses default colorTokens (your beautiful brand colors)
 * This is the default theme and uses base token values
 */
export const lightTheme = createTheme("light");

/**
 * Dark Theme - Professional dark mode with your brand colors
 * Overrides base tokens with dark-optimized values
 */
export const darkTheme = createTheme("dark", {
  // Base colors - dark background
  background: "223 47% 11%",            // Very dark blue (#041145 area)
  foreground: "215 100% 97%",           // Light text (#F4FAFF)
  
  // Primary colors (slightly lighter for dark mode)
  primary: "224 100% 70%",              // Lighter brand blue for visibility
  "primary-foreground": "223 47% 11%",  // Dark text on primary
  
  // Secondary colors
  secondary: "222 39% 19%",             // Dark blue background (#081A66 area)
  "secondary-foreground": "215 100% 95%", // Light text
  
  // Muted colors
  muted: "222 44% 15%",                 // Darker blue (#041145)
  "muted-foreground": "215 50% 70%",    // Medium light text
  
  // Accent colors
  accent: "224 100% 62%",               // Your brand-300
  "accent-foreground": "223 47% 11%",   // Dark text on accent
  
  // Status colors (adjusted for dark mode)
  success: "142 76% 45%",               // Slightly lighter green
  "success-foreground": "223 47% 11%",
  warning: "38 92% 55%",                // Slightly lighter orange  
  "warning-foreground": "223 47% 11%",
  destructive: "0 84% 65%",             // Slightly lighter red
  "destructive-foreground": "0 0% 100%",
  
  // UI elements
  border: "222 39% 23%",                // Dark blue border
  input: "222 39% 23%",                 // Same as border
  ring: "224 100% 70%",                 // Same as primary
  
  // Cards and popovers
  card: "222 44% 13%",                  // Slightly lighter than background
  "card-foreground": "215 100% 95%",    // Light text
  popover: "222 44% 13%",               // Same as card
  "popover-foreground": "215 100% 95%", // Light text
  
  // Brand colors
  "brand-primary": "224 100% 70%",      // Lighter for dark mode
  "brand-secondary": "222 39% 19%",     // Dark secondary
  "brand-accent": "224 100% 75%",       // Even lighter accent
  "brand-neutral": "215 50% 70%",       // Light neutral
});

/**
 * High Contrast Theme - WCAG AAA accessibility
 * Maximum contrast for accessibility compliance
 */
export const contrastTheme = createTheme("contrast", {
  // Maximum contrast - pure black and white
  background: "0 0% 100%",              // Pure white
  foreground: "0 0% 0%",                // Pure black
  
  // High contrast primary (your darkest brand)
  primary: "223 73% 20%",               // Very dark brand (#020923 area)
  "primary-foreground": "0 0% 100%",    // Pure white
  
  // High contrast secondary
  secondary: "0 0% 96%",                // Light gray
  "secondary-foreground": "0 0% 0%",    // Pure black
  
  // Muted with strong contrast
  muted: "0 0% 90%",                    // Light gray
  "muted-foreground": "0 0% 20%",       // Dark gray
  
  // Accent with high contrast
  accent: "224 100% 25%",               // Dark brand color
  "accent-foreground": "0 0% 100%",     // Pure white
  
  // Status colors with maximum contrast
  success: "120 100% 25%",              // Dark green
  "success-foreground": "0 0% 100%",
  warning: "38 100% 35%",               // Dark orange
  "warning-foreground": "0 0% 100%",
  destructive: "0 100% 35%",            // Dark red
  "destructive-foreground": "0 0% 100%",
  
  // UI elements with strong borders
  border: "0 0% 70%",                   // Medium gray border
  input: "0 0% 70%",                    // Same as border
  ring: "223 73% 20%",                  // Same as primary
  
  // Cards with contrast
  card: "0 0% 98%",                     // Very light gray
  "card-foreground": "0 0% 0%",         // Pure black
  popover: "0 0% 98%",                  // Same as card
  "popover-foreground": "0 0% 0%",      // Pure black
  
  // Brand colors with high contrast
  "brand-primary": "223 73% 20%",       // Darkest brand
  "brand-secondary": "0 0% 90%",        // Light gray
  "brand-accent": "224 100% 30%",       // Dark accent
  "brand-neutral": "0 0% 30%",          // Dark neutral
});