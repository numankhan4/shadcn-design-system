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
import { Sun, Moon, Monitor } from '@c4/icons/react/components';


interface ThemeContextType {
  currentTheme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
  availableThemes: ("light" | "dark")[];
  switcherVariant: 'select' | 'button';
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: "light" | "dark";
  storageKey?: string;
  /** Choose switcher type for ThemeSwitcher component */
  switcherVariant?: 'select' | 'button';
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

export function ThemeProvider({
  children,
  defaultTheme = 'light',
  storageKey = 'i2c-dsm-theme',
  switcherVariant = 'select'
}: ThemeProviderProps) {
  const [currentTheme, setCurrentTheme] = useState<"light" | "dark">(defaultTheme);

  // Load theme from localStorage on mount
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(storageKey) as "light" | "dark";
      if (savedTheme && tokens[savedTheme]) {
        setCurrentTheme(savedTheme);
      }
    } catch (error) {
      // localStorage not available, use default
      console.warn('Theme persistence not available:', error);
    }
  }, [storageKey]);

  // Apply theme when it changes
  useEffect(() => {
    // Set CSS variables for the selected theme
    const themeVars = tokens[currentTheme];
    Object.entries(themeVars).forEach(([key, value]) => {
      document.documentElement.style.setProperty(key, value as string);
    });
    // Update data-theme attribute and Tailwind mode class
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      root.setAttribute('data-theme', currentTheme);
      // Remove all theme classes, add current
      Object.keys(tokens).forEach((theme) => {
        root.classList.remove(theme);
      });
      root.classList.add(currentTheme);
    }
    // Save to localStorage
    try {
      localStorage.setItem(storageKey, currentTheme);
    } catch (error) {
      // localStorage not available, continue without persistence
    }
  }, [currentTheme, storageKey]);

  const setTheme = (theme: "light" | "dark") => {
    setCurrentTheme(theme);
  };

  const value: ThemeContextType = {
    currentTheme,
    setTheme,
    availableThemes: Object.keys(tokens) as ("light" | "dark")[],
    switcherVariant,
  };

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
  const { currentTheme, setTheme, availableThemes } = useTheme();

  return (
    <Select
      value={currentTheme}
  onValueChange={(value) => setTheme(value as "light" | "dark")}
    >
  <SelectTrigger className={`px-3 py-2 border rounded-md bg-background text-foreground ${className}`}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {availableThemes.map((theme) => (
          <SelectItem key={theme} value={theme}>
            {theme.charAt(0).toUpperCase() + theme.slice(1)}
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
  const [currentTheme, setCurrentTheme] = useState<"light" | "dark">('light');
  const availableThemes = Object.keys(tokens) as ("light" | "dark")[];

  // Apply default theme on mount
  React.useEffect(() => {
    // Set CSS variables for the selected theme
    const themeVars = tokens[currentTheme];
    Object.entries(themeVars).forEach(([key, value]) => {
      document.documentElement.style.setProperty(key, value as string);
    });
  }, []);

  // Cycle theme and apply
  const cycleTheme = () => {
    const idx = availableThemes.indexOf(currentTheme);
    const next = availableThemes[(idx + 1) % availableThemes.length];
    // Set CSS variables for the selected theme
    const themeVars = tokens[next];
    Object.entries(themeVars).forEach(([key, value]) => {
      document.documentElement.style.setProperty(key, value as string);
    });
    setCurrentTheme(next);
  };

  // Choose icon based on current theme
  const Icon =
    currentTheme === 'light' ? Moon :
    currentTheme === 'dark' ? Monitor : Sun;

  return (
    <Button
      variant="ghost"
      onClick={cycleTheme}
      className={className}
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