'use client';

import { useState } from 'react';
import { applyTheme, themes, type ThemeName, getAvailableThemes } from '@c4/design-tokens';
import { Button, Badge, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@c4/reactui';
import { CodeBlock } from '../../shared/components';
import { Sun, Moon, Monitor } from '@c4/icons/react/components';

interface ThemeConfig {
  id: ThemeName;
  name: string;
  description: string;
  icon: any; // Icon component
  preview: React.ReactNode;
}

// Get available themes from the design-tokens package
const availableThemes = getAvailableThemes();

const themeConfigs: ThemeConfig[] = [
  {
    id: 'light',
    name: 'Light Theme',
    description: 'Clean and bright theme perfect for daytime use with your brand colors',
    icon: Sun,
    preview: (
      <div className="p-4 bg-background rounded-lg border border-border">
        <div className="space-y-2">
          <div className="w-full h-2 bg-primary rounded"></div>
          <div className="w-3/4 h-2 bg-secondary rounded"></div>
          <div className="w-1/2 h-2 bg-accent rounded"></div>
        </div>
      </div>
    )
  },
  {
    id: 'dark',
    name: 'Dark Theme',
    description: 'Elegant dark theme for reduced eye strain with brand consistency',
    icon: Moon,
    preview: (
      <div className="p-4 bg-background rounded-lg border border-border">
        <div className="space-y-2">
          <div className="w-full h-2 bg-primary rounded"></div>
          <div className="w-3/4 h-2 bg-secondary rounded"></div>
          <div className="w-1/2 h-2 bg-accent rounded"></div>
        </div>
      </div>
    )
  },
  {
    id: 'contrast',
    name: 'High Contrast Theme',
    description: 'WCAG AAA compliant high contrast theme for maximum accessibility',
    icon: Monitor,
    preview: (
      <div className="p-4 bg-background rounded-lg border-2 border-border">
        <div className="space-y-2">
          <div className="w-full h-2 bg-primary rounded"></div>
          <div className="w-3/4 h-2 bg-secondary rounded"></div>
          <div className="w-1/2 h-2 bg-accent rounded"></div>
        </div>
      </div>
    )
  }
];

export function ThemeBrowser() {
  const [selectedTheme, setSelectedTheme] = useState<ThemeConfig | null>(themeConfigs[0]);

  const handleThemeSelect = (themeConfig: ThemeConfig) => {
    // Apply theme using design-tokens package
    applyTheme(themeConfig.id);
    setSelectedTheme(themeConfig);
  };

  const getThemeIcon = (themeId: ThemeName) => {
    const config = themeConfigs.find(t => t.id === themeId);
    if (config) {
      const IconComponent = config.icon;
      return <IconComponent className="w-5 h-5" />;
    }
    return <Monitor className="w-5 h-5" />;
  };

  return (
    <div className="space-y-8">
      {/* Theme Selection Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {themeConfigs.map((themeConfig) => (
          <ThemeCard
            key={themeConfig.id}
            config={themeConfig}
            isActive={selectedTheme?.id === themeConfig.id}
            onSelect={() => handleThemeSelect(themeConfig)}
            icon={getThemeIcon(themeConfig.id)}
          />
        ))}
      </div>

      {/* Current Theme Details */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Monitor className="w-6 h-6 text-primary" />
          <CardTitle className="text-xl">
            Current Theme: {selectedTheme?.name || 'Light Theme'}
          </CardTitle>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Theme Preview */}
          <div>
            <h3 className="text-lg font-medium mb-3">
              Theme Preview
            </h3>
            <div className="p-4 border rounded-lg">
              {selectedTheme?.preview}
            </div>
          </div>

          {/* Usage Example */}
          <div>
            <h3 className="text-lg font-medium mb-3">
              Usage Example
            </h3>
            <CodeBlock
              code={`// Apply theme using design-tokens
import { applyTheme } from '@c4/design-tokens';

function MyComponent() {
  const handleThemeChange = (theme: 'light' | 'dark' | 'contrast') => {
    applyTheme(theme);
  };
  
  return (
    <div>
      <Button onClick={() => handleThemeChange('dark')}>
        Switch to Dark Theme
      </Button>
    </div>
  );
}`}
              language="typescript"
              title="Theme Usage with Design Tokens"
              showCopy
            />
          </div>
        </div>
      </Card>

      {/* Available Themes Documentation */}
      <Card className="p-6">
        <CardHeader>
          <CardTitle>Available Themes</CardTitle>
          <CardDescription>
            Choose from {availableThemes.length} professionally designed themes from our design-tokens package.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3">
            {availableThemes.map((themeName) => (
              <div key={themeName} className="flex items-center gap-3 p-3 border rounded-lg">
                {getThemeIcon(themeName)}
                <div>
                  <Badge variant="secondary" className="mb-1">{themeName}</Badge>
                  <p className="text-sm text-muted-foreground">
                    {themeConfigs.find(t => t.id === themeName)?.description || 'Theme from design-tokens package'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

interface ThemeCardProps {
  config: ThemeConfig;
  isActive: boolean;
  onSelect: () => void;
  icon: React.ReactNode;
}

function ThemeCard({ config, isActive, onSelect, icon }: ThemeCardProps) {
  return (
    <div 
      className={`
        relative cursor-pointer rounded-lg border-2 transition-all duration-200
        ${isActive 
          ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/20' 
          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 bg-white dark:bg-gray-800'
        }
      `}
      onClick={onSelect}
    >
      {isActive && (
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
          <div className="w-2 h-2 bg-white rounded-full"></div>
        </div>
      )}
      
      <div className="p-6">
        <div className="flex items-center gap-3 mb-4">
          {icon}
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            {config.name}
          </h3>
        </div>
        
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          {config.description}
        </p>
        
        {config.preview}
        
        <Button 
          variant={isActive ? "default" : "outline"}
          size="sm"
          className="w-full mt-4"
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
        >
          {isActive ? 'Current Theme' : 'Apply Theme'}
        </Button>
      </div>
    </div>
  );
}

// Color palette removed - using CSS variables from design-tokens instead

function ThemeCustomizer() {
  const [customColors, setCustomColors] = useState({
    primary: '#3B82F6',
    secondary: '#6B7280',
    accent: '#10B981'
  });

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
        Theme Customizer
      </h3>
      
      <div className="space-y-4">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Customize your theme colors (Coming soon)
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 opacity-50">
          {Object.entries(customColors).map(([name, value]) => (
            <div key={name}>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 capitalize">
                {name} Color
              </label>
              <div className="flex items-center gap-2">
                <input 
                  type="color" 
                  value={value}
                  disabled
                  className="w-8 h-8 rounded border border-gray-300 dark:border-gray-600"
                />
                <input 
                  type="text" 
                  value={value}
                  disabled
                  className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 font-mono text-sm"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}