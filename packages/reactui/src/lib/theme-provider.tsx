"use client";

// Import tokens using require (CommonJS)
const tokens = require("@c4/design-tokens/tokens.js");
import React, { createContext, useContext, useEffect, useState } from 'react';
import { Button } from '../components/ui/Button';
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectValue,
  SelectItem
} from '../components/ui/select';
import { Sun, Moon, Monitor } from '@c4/shad-icons';


type ThemeName = "light" | "dark" | "highContrast" | "highContrastDark" | "system";
interface ThemeContextType {
  currentTheme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  availableThemes: ThemeName[];
  switcherVariant: 'select' | 'button';
  themeDisplayNames: Record<ThemeName, string>;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: ThemeName;
  storageKey?: string;
  /** Choose switcher type for ThemeSwitcher component */
  switcherVariant?: 'select' | 'button';
  themeDisplayNames?: Partial<Record<ThemeName, string>>;
  allowAllThemes?: boolean;
}

/**
 * Theme Provider Component
 * Manages theme state and persistence
 * 
 * Usage:
 * <ThemeProvider defaultTheme="default">
 *   <App />
 * </ThemeProvider>
 */
const defaultThemeDisplayNames: Record<ThemeName, string> = {
  "light": "Light",
  "dark": "Dark",
  "highContrast": "High Contrast",
  "highContrastDark": "High Contrast Dark",
  "system": "System",
}

export function ThemeProvider({
  children,
  defaultTheme,
  storageKey = 'theme',
  switcherVariant = 'select',
  themeDisplayNames,
  allowAllThemes = false
}: ThemeProviderProps) {

  const initializeTheme = (): "light" | "dark" | "highContrast" | "highContrastDark" | "system" => {
    if (typeof window === 'undefined') {
      // Server-side: return defaultTheme or fallback
      return defaultTheme || "light";
    }
    
    if (defaultTheme) {
      try {
        return localStorage.getItem(storageKey) as ThemeName || defaultTheme;
      } catch {
        return defaultTheme;
      }
    } else {
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
  }
  const [currentTheme, setCurrentTheme] = useState<ThemeName>(initializeTheme);
  const [hydrated, setHydrated] = useState(false);
  const getSystemTheme = (): "light" | "dark" | "highContrast" | "highContrastDark" => {
    if (typeof window === 'undefined') {
      return "light"; // Default fallback for SSR
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  };

  useEffect(() => {
    setHydrated(true);
    try {
      const savedTheme = localStorage.getItem(storageKey) as ThemeName;
      if (savedTheme && tokens[savedTheme]) {
        setCurrentTheme(savedTheme);
      }
    } catch (error) {
      console.warn('Theme persistence not available:', error);
    }
  }, [storageKey]);

  useEffect(() => {
    if (!hydrated) return;
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      root.setAttribute("data-theme", currentTheme);

      // Remove all theme classes
      Object.keys(tokens).forEach((theme) => {
        root.classList.remove(theme);
      });

      // Add class for the current theme
      root.classList.add(currentTheme);

      // Special handling for dark and highContrastDark themes
      if (currentTheme === "dark" || currentTheme === "highContrastDark") {
        root.classList.add("dark");
      } else {
        root.classList.remove("dark");
      }
    }
    try {
      localStorage.setItem(storageKey, currentTheme);
    } catch (error) {
      // localStorage not available, continue without persistence
    }
  }, [currentTheme, storageKey, hydrated]);

  const setTheme = (theme: ThemeName) => {
    if (theme === "system") {
      let systemTheme = getSystemTheme();
      if (defaultTheme?.includes("Contrast")) {
        systemTheme = systemTheme === "dark" ? "highContrastDark" : "highContrast";
      }
      setCurrentTheme(systemTheme);
    } else {
      setCurrentTheme(theme);
    }
  };

  let availableThemes: ThemeName[] = defaultTheme?.includes("Contrast") ? ['highContrast', 'highContrastDark', 'system'] : ['light', 'dark', 'system']
  
  // Merge default theme display names with user-provided overrides
  const mergedThemeDisplayNames = {
    ...defaultThemeDisplayNames,
    ...themeDisplayNames
  };

  const value: ThemeContextType = {
    currentTheme,
    setTheme,
    availableThemes: allowAllThemes ? ['light', 'dark', 'highContrast', 'highContrastDark', 'system'] : availableThemes,
    switcherVariant,
    themeDisplayNames: mergedThemeDisplayNames,
  };

  if (!hydrated) return null;

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * Hook to use theme context
 * 
 * Usage:
 * const { currentTheme, setTheme, availableThemes } = useTheme();
 */
export function useTheme() {
  const context = useContext(ThemeContext);

  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }

  return context;
}

/**
 * Theme Switcher Component (Provider-based)
 * REQUIRES ThemeProvider wrapper
 * 
 * Usage:
 * <ThemeProvider>
 *   <ThemeSwitcher />
 * </ThemeProvider>
 * 
 * For standalone use without provider, use StandaloneThemeSwitcher instead
 */
/**
 * Theme Select Component (Provider-based)
 * Shows a dropdown of available themes. Requires ThemeProvider.
 */
export function ThemeSelect({ className = "" }: { className?: string }) {
  const { currentTheme, setTheme, availableThemes, themeDisplayNames } = useTheme();
  const initialState = ()=>{
    if(typeof window !== 'undefined' && localStorage.getItem('isSystem') === 'true'){
      return "system";
    }
    return currentTheme;
  }
  const [activeTheme, setActiveTheme] = useState<ThemeName>(initialState);

  const handleSelectChange = (value: string) => {
    setTheme(value as ThemeName);
    setActiveTheme(value as ThemeName);
    // Update localStorage immediately when user selects
    if (typeof window !== 'undefined') {
      if (value === "system") {
        localStorage.setItem('isSystem', 'true');
      } else {
        localStorage.setItem('isSystem', 'false');
      }
    }
  };

  // Sync activeTheme with currentTheme only when currentTheme changes
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const isSystemMode = localStorage.getItem('isSystem') === 'true';
      if (isSystemMode) {
        setActiveTheme('system');
      } else {
        setActiveTheme(currentTheme);
      }
    } else {
      setActiveTheme(currentTheme);
    }
  }, [currentTheme]);

  return (
    <Select
      value={activeTheme}
      onValueChange={handleSelectChange}
    >
      <SelectTrigger className={`px-3 py-2 border rounded-md bg-background text-foreground ${className}`}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {availableThemes.map((theme) => (
          <SelectItem key={theme} value={theme}>
            {themeDisplayNames[theme] || theme.charAt(0).toUpperCase() + theme.slice(1)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

/**
 * Standalone Theme Switcher (No Provider Required)
 * Self-contained theme switcher that works without ThemeProvider
 * 
 * Usage:
 * <StandaloneThemeSwitcher />
 */
/**
 * Theme Toggle Button (Standalone)
 * Cycles through themes with one button. No provider needed.
 */
/**
* Theme Toggle Button (Standalone)
* Cycles through themes with an icon-only button.
*/
export function ThemeToggleButton({ className = "" }: { className?: string }) {
  const { currentTheme, setTheme, availableThemes } = useTheme();
  const [activeTheme, setActiveTheme] = useState<ThemeName>(currentTheme);

  const handleThemeChange = React.useCallback(
    () => {
      const toggleThemes = availableThemes.filter(theme => theme !== 'system');
      const currentActiveTheme = activeTheme === 'system' ? toggleThemes[0] : activeTheme;
      const idx = toggleThemes.indexOf(currentActiveTheme);
      const next = toggleThemes[(idx + 1) % toggleThemes.length];
      setTheme(next);
      setActiveTheme(next);
    }, [activeTheme, availableThemes])

  // React.useEffect(() => {
  //   const actualTheme = currentTheme === "system" ? systemTheme() : currentTheme;
  //   const themeVars = tokens[actualTheme];
  //   Object.entries(themeVars).forEach(([key, value]) => {
  //     document.documentElement.style.setProperty(key, value as string);
  //   });
  //   document.documentElement.setAttribute('data-theme', actualTheme);
  //   const root = document.documentElement;
  //   root.setAttribute("data-theme", actualTheme);

  //   // Remove all theme classes
  //   Object.keys(tokens).forEach((theme) => {
  //     root.classList.remove(theme);
  //   });

  //   // Add class for the current theme
  //   root.classList.add(actualTheme);

  //   // Special handling for dark themes using switch
  //   switch (actualTheme) {
  //     case "dark":
  //       root.classList.add("dark");
  //       break;
  //     default:
  //       root.classList.remove("dark");
  //       break;
  //   }
  // }, [currentTheme]);

  // Choose icon based on current theme
  const getThemeIcon = () => {
    switch (activeTheme) {
      case 'light':
        return Moon;
      case 'dark':
        return Sun;
      // case 'system':
      //   return Monitor;
      case 'highContrast':
        return Moon;
      case 'highContrastDark':
        return Sun;
      default:
        return Monitor;
    }
  };

  const Icon = getThemeIcon();

  return (
    <Button
      variant="ghost"
      onClick={handleThemeChange}
      className={className + " border border-gray-300 dark:border-gray-600"}
      aria-label="Toggle theme"
    >
      <Icon className="w-5 h-5" />
    </Button>
  );
}
/**
 * Unified Theme Switcher
 * Renders either a dropdown select or toggle button based on provider config
 * Usage:
 * <ThemeProvider switcherVariant="button">
 *   <ThemeSwitcher />
 * </ThemeProvider>
 */
export function ThemeSwitcher({ className = "" }: { className?: string }) {
  const { switcherVariant } = useTheme();
  return switcherVariant === 'button' ? (
    <ThemeToggleButton className={className} />
  ) : (
    <ThemeSelect className={className} />
  );
}