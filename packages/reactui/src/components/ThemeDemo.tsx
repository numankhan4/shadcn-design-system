"use client";

import { applyTheme, getAvailableThemes, type ThemeName } from "@c4/design-tokens";
import React, { useState } from 'react';
import { Button } from './ui/Button';

/**
 * Theme Switcher Component - Demo all available themes
 */
export function ThemeDemo() {
  const [currentTheme, setCurrentTheme] = useState<ThemeName>('light');
  const availableThemes = getAvailableThemes();

  // Apply default theme on mount
  React.useEffect(() => {
    applyTheme(currentTheme);
  }, []); // Only run once on mount

  const switchTheme = (themeName: ThemeName) => {
    applyTheme(themeName);
    setCurrentTheme(themeName);
  };

  return (
    <div className="p-8 space-y-8">
      {/* Theme Selector */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Theme Demo</h2>
        <p className="text-muted-foreground">
          Current theme: <span className="font-semibold text-primary">{currentTheme}</span>
        </p>
        
        <div className="flex gap-2 flex-wrap">
          {availableThemes.map((theme) => (
            <Button
              key={theme}
              variant={currentTheme === theme ? "default" : "outline"}
              size="sm"
              onClick={() => switchTheme(theme)}
            >
              {theme.charAt(0).toUpperCase() + theme.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      {/* Color Palette Demo */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-foreground">Color Palette</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Primary Colors */}
          <div className="space-y-2">
            <h4 className="font-medium text-foreground">Primary</h4>
            <div className="bg-primary h-16 rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-medium">Primary</span>
            </div>
            <div className="bg-primary-foreground border-2 border-primary h-12 rounded-md flex items-center justify-center">
              <span className="text-primary font-medium">Primary FG</span>
            </div>
          </div>

          {/* Secondary Colors */}
          <div className="space-y-2">
            <h4 className="font-medium text-foreground">Secondary</h4>
            <div className="bg-secondary h-16 rounded-md flex items-center justify-center">
              <span className="text-secondary-foreground font-medium">Secondary</span>
            </div>
            <div className="bg-secondary-foreground h-12 rounded-md flex items-center justify-center">
              <span className="text-secondary font-medium">Sec FG</span>
            </div>
          </div>

          {/* Accent Colors */}
          <div className="space-y-2">
            <h4 className="font-medium text-foreground">Accent</h4>
            <div className="bg-accent h-16 rounded-md flex items-center justify-center">
              <span className="text-accent-foreground font-medium">Accent</span>
            </div>
            <div className="bg-muted h-12 rounded-md flex items-center justify-center">
              <span className="text-muted-foreground font-medium">Muted</span>
            </div>
          </div>

          {/* Status Colors */}
          <div className="space-y-2">
            <h4 className="font-medium text-foreground">Status</h4>
            <div className="bg-success h-12 rounded-md flex items-center justify-center">
              <span className="text-success-foreground text-sm font-medium">Success</span>
            </div>
            <div className="bg-warning h-12 rounded-md flex items-center justify-center">
              <span className="text-warning-foreground text-sm font-medium">Warning</span>
            </div>
          </div>
        </div>
      </div>

      {/* Component Examples */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-foreground">Components</h3>
        <div className="grid gap-4">
          {/* Buttons */}
          <div className="space-y-3">
            <h4 className="font-medium text-foreground">Buttons</h4>
            <div className="flex gap-2 flex-wrap">
              <Button variant="default">Primary Button</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
            </div>
          </div>

          {/* Cards */}
          <div className="space-y-3">
            <h4 className="font-medium text-foreground">Cards</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
                <h5 className="font-semibold text-card-foreground mb-2">Default Card</h5>
                <p className="text-muted-foreground text-sm">
                  This is a card with default styling using the current theme colors.
                </p>
              </div>
              
              <div className="bg-secondary border border-border rounded-lg p-4">
                <h5 className="font-semibold text-secondary-foreground mb-2">Secondary Card</h5>
                <p className="text-muted-foreground text-sm">
                  This card uses secondary background colors.
                </p>
              </div>

              <div className="bg-accent border border-border rounded-lg p-4">
                <h5 className="font-semibold text-accent-foreground mb-2">Accent Card</h5>
                <p className="text-accent-foreground/80 text-sm">
                  This card uses accent colors for emphasis.
                </p>
              </div>
            </div>
          </div>

          {/* Typography */}
          <div className="space-y-3">
            <h4 className="font-medium text-foreground">Typography</h4>
            <div className="space-y-2">
              <h1 className="text-4xl font-bold text-foreground">Heading 1</h1>
              <h2 className="text-2xl font-semibold text-foreground">Heading 2</h2>
              <p className="text-foreground">
                Regular paragraph text with <span className="text-primary font-semibold">primary highlights</span> and 
                <span className="text-muted-foreground"> muted sections</span>.
              </p>
              <p className="text-sm text-muted-foreground">
                Small muted text for captions and helper information.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Brand Colors Scale */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-foreground">Brand Color Scales</h3>
        <div className="space-y-3">
          <div className="flex gap-1 rounded-lg overflow-hidden">
            <div className="bg-highlight-50 h-12 flex-1 flex items-center justify-center">
              <span className="text-xs font-medium text-highlight-foreground">50</span>
            </div>
            <div className="bg-highlight-100 h-12 flex-1 flex items-center justify-center">
              <span className="text-xs font-medium text-highlight-foreground">100</span>
            </div>
            <div className="bg-highlight-300 h-12 flex-1 flex items-center justify-center">
              <span className="text-xs font-medium text-highlight-foreground">300</span>
            </div>
            <div className="bg-highlight-500 h-12 flex-1 flex items-center justify-center">
              <span className="text-xs font-medium text-highlight-foreground">500</span>
            </div>
            <div className="bg-highlight-700 h-12 flex-1 flex items-center justify-center">
              <span className="text-xs font-medium text-highlight-foreground">700</span>
            </div>
            <div className="bg-highlight-900 h-12 flex-1 flex items-center justify-center">
              <span className="text-xs font-medium text-highlight-foreground">900</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Quick Theme Switcher - Minimal component for app header
 */
export function QuickThemeSwitcher() {
  const [currentTheme, setCurrentTheme] = useState<ThemeName>('light');

  // Apply default theme on mount
  React.useEffect(() => {
    applyTheme(currentTheme);
  }, []); // Only run once on mount

  const toggleTheme = () => {
    const themes: ThemeName[] = ['light', 'dark', 'contrast'];
    const currentIndex = themes.indexOf(currentTheme);
    const nextTheme = themes[(currentIndex + 1) % themes.length];
    
    applyTheme(nextTheme);
    setCurrentTheme(nextTheme);
  };

  return (
    <Button 
      variant="outline" 
      size="sm" 
      onClick={toggleTheme}
      className="min-w-[100px]"
    >
      {currentTheme === 'light' && '☀️ Light'}
      {currentTheme === 'dark' && '🌙 Dark'}
      {currentTheme === 'contrast' && '⚡ Contrast'}
    </Button>
  );
}