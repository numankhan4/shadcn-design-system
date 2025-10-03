'use client';

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Separator,
  StandaloneThemeSwitcher
} from '@c4/reactui';
import { useState } from 'react';

export function ThemeDemo() {
  const [selectedColor, setSelectedColor] = useState<string>('primary');

  const colorPalette = [
    { name: 'primary', label: 'Primary', value: 'hsl(224, 100%, 58%)' },
    { name: 'secondary', label: 'Secondary', value: 'hsl(224, 30%, 95%)' },
    { name: 'accent', label: 'Accent', value: 'hsl(224, 100%, 65%)' },
    { name: 'muted', label: 'Muted', value: 'hsl(224, 20%, 96%)' },
    { name: 'destructive', label: 'Destructive', value: 'hsl(0, 84%, 60%)' },
    { name: 'success', label: 'Success', value: 'hsl(142, 76%, 36%)' },
    { name: 'warning', label: 'Warning', value: 'hsl(38, 92%, 50%)' },
    { name: 'info', label: 'Info', value: 'hsl(199, 89%, 48%)' }
  ];

  const themeVariables = [
    '--background',
    '--foreground', 
    '--card',
    '--card-foreground',
    '--popover',
    '--popover-foreground',
    '--primary',
    '--primary-foreground',
    '--secondary',
    '--secondary-foreground',
    '--muted',
    '--muted-foreground',
    '--accent',
    '--accent-foreground',
    '--destructive',
    '--destructive-foreground',
    '--border',
    '--input',
    '--ring',
    '--radius'
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4">Theme System</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Explore our comprehensive theme system with light, dark, and contrast modes. 
          Built with your brand colors as the foundation.
        </p>
      </div>

      {/* Theme Switcher */}
      <Card>
        <CardHeader>
          <CardTitle>Live Theme Switching</CardTitle>
          <CardDescription>
            Switch between different themes to see how components adapt
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center">
            <StandaloneThemeSwitcher />
          </div>
        </CardContent>
      </Card>

      {/* Color Palette */}
      <Card>
        <CardHeader>
          <CardTitle>Brand Color Palette</CardTitle>
          <CardDescription>
            Based on your brand color #1336EF with harmonious variations
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Color Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {colorPalette.map((color) => (
              <div
                key={color.name}
                className={`p-4 rounded-lg cursor-pointer transition-all hover:scale-105 ${
                  selectedColor === color.name 
                    ? 'ring-2 ring-primary ring-offset-2' 
                    : ''
                }`}
                style={{ backgroundColor: color.value }}
                onClick={() => setSelectedColor(color.name)}
              >
                <div className="text-white font-medium text-sm">
                  {color.label}
                </div>
                <div className="text-white/80 text-xs mt-1">
                  {color.value}
                </div>
              </div>
            ))}
          </div>

          {/* Selected Color Details */}
          <div className="p-4 bg-muted rounded-lg">
            <h4 className="font-medium mb-2">
              Selected: {colorPalette.find(c => c.name === selectedColor)?.label}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="font-medium">HSL: </span>
                <span className="font-mono">
                  {colorPalette.find(c => c.name === selectedColor)?.value}
                </span>
              </div>
              <div>
                <span className="font-medium">CSS Variable: </span>
                <span className="font-mono">--{selectedColor}</span>
              </div>
              <div>
                <span className="font-medium">Tailwind: </span>
                <span className="font-mono">{selectedColor}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Theme Components Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Component Theme Preview</CardTitle>
          <CardDescription>
            See how different components look across themes
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Buttons */}
          <div>
            <h4 className="font-medium mb-3">Buttons</h4>
            <div className="flex flex-wrap gap-2">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
            </div>
          </div>

          <Separator />

          {/* Badges */}
          <div>
            <h4 className="font-medium mb-3">Badges</h4>
            <div className="flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Destructive</Badge>
            </div>
          </div>

          <Separator />

          {/* Cards */}
          <div>
            <h4 className="font-medium mb-3">Cards</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Standard Card</CardTitle>
                  <CardDescription>Regular card appearance</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    This card uses the default theme colors.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-accent/10 border-accent/20">
                <CardHeader>
                  <CardTitle className="text-accent-foreground">Accent Card</CardTitle>
                  <CardDescription>Card with accent colors</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    This card uses accent theme colors.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* CSS Variables Reference */}
      <Card>
        <CardHeader>
          <CardTitle>CSS Variables Reference</CardTitle>
          <CardDescription>
            All available CSS variables in the design system
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {themeVariables.map((variable) => (
              <div key={variable} className="flex items-center justify-between p-3 border rounded-lg">
                <code className="text-sm font-mono">{variable}</code>
                <div 
                  className="w-6 h-6 rounded border"
                  style={{ 
                    backgroundColor: `hsl(var(${variable}))`,
                    borderColor: 'hsl(var(--border))'
                  }}
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Theme Implementation */}
      <Card>
        <CardHeader>
          <CardTitle>Implementation Guide</CardTitle>
          <CardDescription>
            How the theme system works under the hood
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 bg-muted rounded-lg">
            <h4 className="font-medium mb-2">1. CSS Variables Foundation</h4>
            <pre className="text-sm overflow-x-auto">
              <code>{`:root {
  --primary: 224 100% 58%;
  --primary-foreground: 210 40% 98%;
  --secondary: 224 30% 95%;
  /* ... more variables */
}`}</code>
            </pre>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <h4 className="font-medium mb-2">2. Tailwind Configuration</h4>
            <pre className="text-sm overflow-x-auto">
              <code>{`// tailwind.config.js
colors: {
  primary: {
    DEFAULT: "hsl(var(--primary))",
    foreground: "hsl(var(--primary-foreground))",
  },
  // ... more colors
}`}</code>
            </pre>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <h4 className="font-medium mb-2">3. Component Usage</h4>
            <pre className="text-sm overflow-x-auto">
              <code>{`// In your components
<Button className="bg-primary text-primary-foreground">
  Primary Button
</Button>

// Or with CSS
.custom-component {
  background-color: hsl(var(--primary));
  color: hsl(var(--primary-foreground));
}`}</code>
            </pre>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}