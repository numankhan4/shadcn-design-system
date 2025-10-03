/**
 * Theme System - Clean, modular theme management for Component4 Design System
 * 
 * This is the main API for theme management. It provides:
 * - Theme registry with light, dark, and contrast themes
 * - Theme application utilities
 * - Integration with build systems
 */

import { applyTheme as applyThemeUtil, generateRootCSS as generateRootCSSUtil, generateThemeCSS, getCurrentTheme as getCurrentThemeUtil } from './core/utils';
import { contrastTheme, darkTheme, lightTheme } from './themes';

/**
 * All available themes registry
 * Apps can use these theme names to switch themes
 */
export const themes = {
  light: lightTheme,     // Default light theme
  dark: darkTheme,       // Dark mode theme
  contrast: contrastTheme, // High contrast accessibility theme
} as const;

export type ThemeName = keyof typeof themes;

/**
 * Apply a theme by name - sets CSS custom properties on document root
 */
export function applyTheme(themeName: ThemeName) {
  const theme = themes[themeName];
  applyThemeUtil(theme);
}

/**
 * Initialize the design system with default theme
 */
export function initializeTheme(themeName: ThemeName = 'light') {
  applyTheme(themeName);
}

/**
 * Get all available theme names
 */
export function getAvailableThemes(): ThemeName[] {
  return Object.keys(themes) as ThemeName[];
}

/**
 * Get current theme values from DOM
 */
export function getCurrentTheme() {
  return getCurrentThemeUtil();
}

/**
 * Generate CSS for a specific theme
 */
export function generateThemeCSSForTheme(themeName: ThemeName, className?: string) {
  const theme = themes[themeName];
  return generateThemeCSS(theme, className);
}

/**
 * Generate complete CSS for all themes
 */
export function generateAllThemesCSS() {
  return Object.entries(themes)
    .map(([name, theme]) => {
      const className = name === 'light' ? undefined : name === 'dark' ? '.dark' : `.theme-${name}`;
      return generateThemeCSS(theme, className);
    })
    .join('\n\n');
}

// Export theme objects for direct use
export { contrastTheme, darkTheme, lightTheme };

// Export platform utilities
    export { getTailwindTheme } from './platforms/tailwind.js';

// Export utilities for advanced use cases
export { generateRootCSSUtil as generateRootCSS };

