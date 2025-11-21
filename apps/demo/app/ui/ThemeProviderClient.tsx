"use client";

import React from 'react';
import { ThemeProvider } from '@c4/reactui';

type ThemeName = "light" | "dark" | "highContrast" | "highContrastDark";
interface Props {
  children: React.ReactNode;
  defaultTheme?: ThemeName;
  switcherVariant?: 'select' | 'button';
}

export function ThemeProviderClient({ children, defaultTheme = "light", switcherVariant = "button" }: Readonly<Props>) {
  return (
    <ThemeProvider defaultTheme={defaultTheme} switcherVariant={switcherVariant}>
      {children}
    </ThemeProvider>
  );
}