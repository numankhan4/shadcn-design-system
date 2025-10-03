"use client";

import { applyTheme, ThemeName, themes } from '@c4/design-tokens';
import React, { createContext, useContext, useEffect, useState } from 'react';

interface ThemeContextType {
  currentTheme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  availableThemes: ThemeName[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: ThemeName;
  storageKey?: string;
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
  storageKey = 'i2c-dsm-theme'
}: ThemeProviderProps) {
  const [currentTheme, setCurrentTheme] = useState<ThemeName>(defaultTheme);

  // Load theme from localStorage on mount
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(storageKey) as ThemeName;
      if (savedTheme && themes[savedTheme]) {
        setCurrentTheme(savedTheme);
      }
    } catch (error) {
      // localStorage not available, use default
      console.warn('Theme persistence not available:', error);
    }
  }, [storageKey]);

  // Apply theme when it changes
  useEffect(() => {
    applyTheme(currentTheme);
    
    // Save to localStorage
    try {
      localStorage.setItem(storageKey, currentTheme);
    } catch (error) {
      // localStorage not available, continue without persistence
    }
  }, [currentTheme, storageKey]);

  const setTheme = (theme: ThemeName) => {
    setCurrentTheme(theme);
  };

  const value: ThemeContextType = {
    currentTheme,
    setTheme,
    availableThemes: Object.keys(themes) as ThemeName[],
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
 * For standalone use without provider, use QuickThemeSwitcher from ThemeDemo instead
 */
export function ThemeSwitcher({ className = "" }: { className?: string }) {
  const { currentTheme, setTheme, availableThemes } = useTheme();

  return (
    <select 
      value={currentTheme}
      onChange={(e) => setTheme(e.target.value as ThemeName)}
      className={`px-3 py-2 border rounded-md bg-background text-foreground ${className}`}
    >
      {availableThemes.map((theme) => (
        <option key={theme} value={theme}>
          {themes[theme].name}
        </option>
      ))}
    </select>
  );
}

/**
 * Standalone Theme Switcher (No Provider Required)
 * Self-contained theme switcher that works without ThemeProvider
 * 
 * Usage:
 * <StandaloneThemeSwitcher />
 */
export function StandaloneThemeSwitcher({ className = "" }: { className?: string }) {
  const [currentTheme, setCurrentTheme] = useState<ThemeName>('light');
  const availableThemes = Object.keys(themes) as ThemeName[];

  // Apply default theme on mount
  React.useEffect(() => {
    applyTheme(currentTheme);
  }, []); // Only run once on mount

  const handleThemeChange = (themeName: ThemeName) => {
    applyTheme(themeName);
    setCurrentTheme(themeName);
  };

  return (
    <select 
      value={currentTheme}
      onChange={(e) => handleThemeChange(e.target.value as ThemeName)}
      className={`px-3 py-2 border rounded-md bg-background text-foreground ${className}`}
    >
      {availableThemes.map((theme) => (
        <option key={theme} value={theme}>
          {themes[theme].name}
        </option>
      ))}
    </select>
  );
}