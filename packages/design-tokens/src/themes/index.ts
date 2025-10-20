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
  background: "0 0% 100%",              // Pure white
  foreground: "228 89% 14%",           // Light text (#F4FAFF)
  
  // Primary colors (slightly lighter for dark mode)
  primary: "230 82% 44%",              // hsla(230, 82%, 44%, 1.00) converted to HSL
  "primary-foreground": "208 100% 95%", // Dark text on primary
  
  // Secondary colors
  secondary: "211 100% 89%",            // Very light blue (#E5F3FF area)
  "secondary-foreground": "226 36% 17%", // Light text
  
  // Muted colors
  muted: "211 100% 89%",                // Almost white blue (#F4FAFF area)
  "muted-foreground": "226 9% 46%",    // Medium light text
  
  // Accent colors
  accent: "240 10% 96%",               // #3F71FF converted
  "accent-foreground": "226 36% 17%",   // Dark text on accent
  
  // Status colors (adjusted for dark mode)
  success: "142 76% 45%",               // Slightly lighter green
  "success-foreground": "223 47% 11%",
  warning: "38 92% 55%",                // Slightly lighter orange  
  "warning-foreground": "223 47% 11%",
  destructive: "0 84% 65%",             // Slightly lighter red
  "destructive-foreground": "0 0% 100%",
  
  // UI elements
  border: "214 100% 80%",               // Light blue border (#C7E2FF area)
  input: "214 100% 80%",                // Same as border
  ring: "265 6% 60%",                   // Same as primary


  sidebar: "240 7% 97%",               // Same as border
  "sidebar-foreground": "264 5% 19%",     // Text on sidebar
  sidebarPrimary: "260 5% 24%",      // brand-500
  "sidebar-primary-foreground": "240 7% 97%", // White text on sidebar primary
  sidebarAccent: "270 6% 94%",    // brand-50
  "sidebar-accent-foreground": "260 5% 24%",


    // charts
  chart1: "21 90% 48%",                // Chart color 1
  chart2: "175 84% 32%",                // Chart color 2
  chart3: "196 64% 24%",                // Chart color 3
  chart4: "41 96% 68%",                  // Chart color 4
  chart5: "38 97% 55%",                  // Chart color 5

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

   // Base colors
  Black: "0 0% 0%",
  White: "0 0% 100%",
  Neutral: "230 87% 51%",
  Gray: "231 7% 66%", 
  Orange: "30 96% 55%",
  Red: "357 87% 60%",
  Green: "135 59% 49%",
  Purple: "280 68% 60%",
  Cyan: "196 82% 53%",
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