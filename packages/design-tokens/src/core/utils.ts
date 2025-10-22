import { baseTokens } from './tokens';

/**
 * Theme creation utility - creates a theme object with CSS custom properties
 */
export function createTheme(name: string, overrides: Record<string, string> = {}) {
  const mergedTokens = { ...baseTokens, ...overrides };

  // Ensure all color values are wrapped as oklch(...)
  const cssVars = Object.entries(mergedTokens).reduce((vars, [token, value]) => {
    if (typeof value === 'string' && value.startsWith('oklch(')) {
      vars[`--${token}`] = value;
    } else {
      vars[`--${token}`] = value;
    }
    return vars;
  }, {} as Record<string, string>);

  return { name, cssVars };
}

/**
 * Theme application utilities - applies theme by setting CSS custom properties
 */
export function applyTheme(theme: { cssVars: Record<string, string> }) {
  const root = document.documentElement;
  
  Object.entries(theme.cssVars).forEach(([property, value]) => {
    root.style.setProperty(property, value);
  });
}

/**
 * Get current theme values as CSS custom properties object
 */
export function getCurrentTheme(): Record<string, string> {
  const root = document.documentElement;
  const currentTheme: Record<string, string> = {};
  
  // Extract current CSS variable values
  Object.keys(baseTokens).forEach(token => {
    const value = root.style.getPropertyValue(`--${token}`);
    if (value) {
      currentTheme[`--${token}`] = value.trim();
    }
  });
  
  return currentTheme;
}

/**
 * Generate CSS for index.css - automatically creates CSS variables from base tokens
 */
export function generateRootCSS(theme: { cssVars: Record<string, string> }) {
  const cssRules = Object.entries(theme.cssVars)
    .map(([property, value]) => `  ${property}: ${value};`)
    .join('\n');
    
  return `:root {\n${cssRules}\n}`;
}

/**
 * Generate CSS class for a specific theme (e.g., .dark, .theme-contrast)
 */
export function generateThemeCSS(theme: { name: string, cssVars: Record<string, string> }, className?: string) {
  const cssRules = Object.entries(theme.cssVars)
    .map(([property, value]) => `  ${property}: ${value};`)
    .join('\n');
    
  const selector = className || (theme.name === 'light' ? ':root' : `.${theme.name.toLowerCase()}`);
  return `${selector} {\n${cssRules}\n}`;
}