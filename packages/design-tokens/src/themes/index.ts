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
  background: "oklch(0.11 0.08 223)",            // Very dark blue (#041145 area)
  foreground: "oklch(0.97 0.01 215)",           // Light text (#F4FAFF)

  // Primary colors (slightly lighter for dark mode)
  primary: "oklch(0.70 0.22 224)",              // Lighter brand blue for visibility
  "primary-foreground": "oklch(0.11 0.08 223)",  // Dark text on primary

  // Secondary colors
  secondary: "oklch(0.19 0.07 222)",             // Dark blue background (#081A66 area)
  "secondary-foreground": "oklch(0.95 0.03 215)", // Light text

  // Muted colors
  muted: "oklch(0.15 0.06 222)",                 // Darker blue (#041145)
  "muted-foreground": "oklch(0.70 0.02 215)",    // Medium light text

  // Accent colors
  accent: "oklch(0.62 0.21 224)",               // Your brand-300
  "accent-foreground": "oklch(0.11 0.08 223)",   // Dark text on accent

  // Status colors (adjusted for dark mode)
  success: "oklch(0.45 0.16 142)",               // Slightly lighter green
  "success-foreground": "oklch(0.11 0.08 223)",
  warning: "oklch(0.55 0.18 38)",                // Slightly lighter orange  
  "warning-foreground": "oklch(0.11 0.08 223)",
  destructive: "oklch(0.65 0.19 0)",             // Slightly lighter red
  "destructive-foreground": "oklch(1 0 0)",

  // UI elements
  border: "oklch(0.23 0.07 222)",                // Dark blue border
  input: "oklch(0.23 0.07 222)",                 // Same as border
  ring: "oklch(0.70 0.22 224)",                 // Same as primary

  // Cards and popovers
  card: "oklch(0.13 0.06 222)",                  // Slightly lighter than background
  "card-foreground": "oklch(0.95 0.03 215)",    // Light text
  popover: "oklch(0.13 0.06 222)",               // Same as card
  "popover-foreground": "oklch(0.95 0.03 215)", // Light text

  // Brand colors
  "brand-primary": "oklch(0.70 0.22 224)",      // Lighter for dark mode
  "brand-secondary": "oklch(0.19 0.07 222)",     // Dark secondary
  "brand-accent": "oklch(0.75 0.23 224)",       // Even lighter accent
  "brand-neutral": "oklch(0.70 0.02 215)",       // Light neutral
});

/**
 * High Contrast Theme - WCAG AAA accessibility
 * Maximum contrast for accessibility compliance
 */
export const contrastTheme = createTheme("contrast", {
  // Maximum contrast - pure black and white
  background: "oklch(1 0 0)",              // Pure white
  foreground: "oklch(0 0 0)",                // Pure black

  // High contrast primary (your darkest brand)
  primary: "oklch(0.20 0.10 223)",               // Very dark brand (#020923 area)
  "primary-foreground": "oklch(1 0 0)",    // Pure white

  // High contrast secondary
  secondary: "oklch(0.96 0 0)",                // Light gray
  "secondary-foreground": "oklch(0 0 0)",    // Pure black

  // Muted with strong contrast
  muted: "oklch(0.90 0 0)",                    // Light gray
  "muted-foreground": "oklch(0.20 0 0)",       // Dark gray

  // Accent with high contrast
  accent: "oklch(0.25 0.12 224)",               // Dark brand color
  "accent-foreground": "oklch(1 0 0)",     // Pure white

  // Status colors with maximum contrast
  success: "oklch(0.25 0.10 120)",              // Dark green
  "success-foreground": "oklch(1 0 0)",
  warning: "oklch(0.35 0.13 38)",               // Dark orange
  "warning-foreground": "oklch(1 0 0)",
  destructive: "oklch(0.35 0.13 0)",            // Dark red
  "destructive-foreground": "oklch(1 0 0)",

  // UI elements with strong borders
  border: "oklch(0.70 0 0)",                   // Medium gray border
  input: "oklch(0.70 0 0)",                    // Same as border
  ring: "oklch(0.20 0.10 223)",                  // Same as primary

  // Cards with contrast
  card: "oklch(0.98 0 0)",                     // Very light gray
  "card-foreground": "oklch(0 0 0)",         // Pure black
  popover: "oklch(0.98 0 0)",                  // Same as card
  "popover-foreground": "oklch(0 0 0)",      // Pure black

  // Brand colors with high contrast
  "brand-primary": "oklch(0.20 0.10 223)",       // Darkest brand
  "brand-secondary": "oklch(0.90 0 0)",        // Light gray
  "brand-accent": "oklch(0.30 0.13 224)",       // Dark accent
  "brand-neutral": "oklch(0.30 0 0)",          // Dark neutral
});