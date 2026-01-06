/**
 * Theme Fixtures
 * 
 * Test data for theme-related testing including light/dark modes,
 * CSS variables, and color schemes.
 */

// ============================================================================
// THEME MODES
// ============================================================================

export type ThemeMode = 'light' | 'dark' | 'system';

export const themeModes: ThemeMode[] = ['light', 'dark', 'system'];

/**
 * Sets up the document for theme testing
 * @param theme - Theme mode to apply
 */
export function setupTheme(theme: ThemeMode): void {
  document.documentElement.classList.remove('light', 'dark');
  
  if (theme === 'system') {
    // System preference is mocked via matchMedia in jest.setup.js
    return;
  }
  
  document.documentElement.classList.add(theme);
  document.documentElement.setAttribute('data-theme', theme);
}

/**
 * Cleans up theme-related DOM changes
 */
export function cleanupTheme(): void {
  document.documentElement.classList.remove('light', 'dark');
  document.documentElement.removeAttribute('data-theme');
}

// ============================================================================
// CSS VARIABLES
// ============================================================================

export const lightThemeVariables = {
  '--background': '0 0% 100%',
  '--foreground': '240 10% 3.9%',
  '--card': '0 0% 100%',
  '--card-foreground': '240 10% 3.9%',
  '--popover': '0 0% 100%',
  '--popover-foreground': '240 10% 3.9%',
  '--primary': '240 5.9% 10%',
  '--primary-foreground': '0 0% 98%',
  '--secondary': '240 4.8% 95.9%',
  '--secondary-foreground': '240 5.9% 10%',
  '--muted': '240 4.8% 95.9%',
  '--muted-foreground': '240 3.8% 46.1%',
  '--accent': '240 4.8% 95.9%',
  '--accent-foreground': '240 5.9% 10%',
  '--destructive': '0 84.2% 60.2%',
  '--destructive-foreground': '0 0% 98%',
  '--border': '240 5.9% 90%',
  '--input': '240 5.9% 90%',
  '--ring': '240 5.9% 10%',
  '--radius': '0.5rem',
};

export const darkThemeVariables = {
  '--background': '240 10% 3.9%',
  '--foreground': '0 0% 98%',
  '--card': '240 10% 3.9%',
  '--card-foreground': '0 0% 98%',
  '--popover': '240 10% 3.9%',
  '--popover-foreground': '0 0% 98%',
  '--primary': '0 0% 98%',
  '--primary-foreground': '240 5.9% 10%',
  '--secondary': '240 3.7% 15.9%',
  '--secondary-foreground': '0 0% 98%',
  '--muted': '240 3.7% 15.9%',
  '--muted-foreground': '240 5% 64.9%',
  '--accent': '240 3.7% 15.9%',
  '--accent-foreground': '0 0% 98%',
  '--destructive': '0 62.8% 30.6%',
  '--destructive-foreground': '0 0% 98%',
  '--border': '240 3.7% 15.9%',
  '--input': '240 3.7% 15.9%',
  '--ring': '240 4.9% 83.9%',
  '--radius': '0.5rem',
};

/**
 * Applies CSS variables to document for testing
 * @param variables - CSS variable object
 */
export function applyCSSVariables(variables: Record<string, string>): void {
  Object.entries(variables).forEach(([key, value]) => {
    document.documentElement.style.setProperty(key, value);
  });
}

/**
 * Gets a CSS variable value from document
 * @param variable - CSS variable name (with or without --)
 */
export function getCSSVariable(variable: string): string {
  const varName = variable.startsWith('--') ? variable : `--${variable}`;
  return getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
}

// ============================================================================
// COLOR SCHEME TESTING
// ============================================================================

export const colorSchemeTests = {
  light: {
    expectedBackgroundColor: 'hsl(0 0% 100%)',
    expectedTextColor: 'hsl(240 10% 3.9%)',
    expectedPrimaryColor: 'hsl(240 5.9% 10%)',
  },
  dark: {
    expectedBackgroundColor: 'hsl(240 10% 3.9%)',
    expectedTextColor: 'hsl(0 0% 98%)',
    expectedPrimaryColor: 'hsl(0 0% 98%)',
  },
};

// ============================================================================
// THEME CONTEXT MOCK
// ============================================================================

export interface ThemeContextValue {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  systemTheme: 'light' | 'dark';
  resolvedTheme: 'light' | 'dark';
}

export function createMockThemeContext(
  initialTheme: ThemeMode = 'light'
): ThemeContextValue {
  let currentTheme = initialTheme;
  
  return {
    theme: currentTheme,
    setTheme: (theme: ThemeMode) => {
      currentTheme = theme;
      setupTheme(theme);
    },
    systemTheme: 'light', // Mocked as light by default
    resolvedTheme: initialTheme === 'system' ? 'light' : initialTheme,
  };
}

// ============================================================================
// THEME TRANSITION TESTING
// ============================================================================

export const themeTransitionConfig = {
  // Duration for theme transitions in ms
  transitionDuration: 150,
  
  // CSS transition property
  transitionProperty: 'background-color, border-color, color',
  
  // Test waiting time (slightly longer than transition)
  testWaitTime: 200,
};

/**
 * Waits for theme transition to complete
 */
export async function waitForThemeTransition(): Promise<void> {
  return new Promise(resolve => 
    setTimeout(resolve, themeTransitionConfig.testWaitTime)
  );
}

// ============================================================================
// MEDIA QUERY MOCKS
// ============================================================================

/**
 * Mocks matchMedia for dark mode preference testing
 * @param prefersDark - Whether to prefer dark mode
 */
export function mockColorSchemePreference(prefersDark: boolean): void {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: jest.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-color-scheme: dark)' ? prefersDark : false,
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    })),
  });
}

// ============================================================================
// LOCAL STORAGE MOCKS
// ============================================================================

export const localStorageThemeKey = 'theme';

/**
 * Gets theme from localStorage
 */
export function getStoredTheme(): ThemeMode | null {
  return localStorage.getItem(localStorageThemeKey) as ThemeMode | null;
}

/**
 * Sets theme in localStorage
 * @param theme - Theme to store
 */
export function setStoredTheme(theme: ThemeMode): void {
  localStorage.setItem(localStorageThemeKey, theme);
}

/**
 * Clears theme from localStorage
 */
export function clearStoredTheme(): void {
  localStorage.removeItem(localStorageThemeKey);
}
