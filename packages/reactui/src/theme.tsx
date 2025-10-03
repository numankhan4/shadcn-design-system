"use client";

import * as React from 'react';

interface ThemeProviderProps {
  children: React.ReactNode;
  theme?: 'light' | 'dark';
}


export const ThemeProvider = ({ children, theme = 'light' }: ThemeProviderProps) => {
  React.useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', theme);
    }
  }, [theme]);
  return <>{children}</>;
};


