"use client";

import React from 'react';
import { ThemeProvider } from '@c4/reactui';

interface Props {
  children: React.ReactNode;
}

export function ThemeProviderClient({ children }: Props) {
  return (
    <ThemeProvider defaultTheme="light" switcherVariant="button">
      {children}
    </ThemeProvider>
  );
}