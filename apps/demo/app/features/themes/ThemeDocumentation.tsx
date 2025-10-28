'use client';


import {Star, User} from '@c4/icons/react/components';
import {Card} from '@c4/reactui';
import {CodeBlock} from "@/app/ui";

export function ThemeDocumentation() {
    return (
        <div className="space-y-8">
            {/* Getting Started */}
            <Card>
                <div className="flex items-center gap-3 mb-4">
                    <Star className="w-6 h-6 text-blue-600 dark:text-blue-400"/>
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                        Getting Started with Themes
                    </h2>
                </div>

                <div className="prose dark:prose-invert max-w-none">
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                        The C4 Design System provides a comprehensive theme system that allows you to customize
                        the appearance of your application with ease. Themes control colors, typography, spacing,
                        and component styles.
                    </p>

                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
                        Key Features
                    </h3>

                    <ul className="space-y-2 text-gray-600 dark:text-gray-400 mb-6">
                        <li>• <strong>Light & Dark Modes:</strong> Built-in support for light and dark themes</li>
                        <li>• <strong>System Preference:</strong> Automatic theme detection based on OS settings</li>
                        <li>• <strong>CSS Variables:</strong> Dynamic theme switching without page reload</li>
                        <li>• <strong>TypeScript Support:</strong> Full type safety for theme tokens</li>
                        <li>• <strong>Customizable:</strong> Override any design token to match your brand</li>
                    </ul>
                </div>
            </Card>

            {/* Usage Examples */}
            <Card>
                <div className="flex items-center gap-3 mb-4">
                    <User className="w-6 h-6 text-green-600 dark:text-green-400"/>
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                        Usage Examples
                    </h2>
                </div>

                <div className="space-y-6">
                    {/* Hook Usage */}
                    <div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-3">
                            Using the Theme Hook
                        </h3>
                        <CodeBlock
                            code={`import { useTheme } from '@/hooks';

export function ThemeToggle() {
  const { theme, toggleTheme, setTheme } = useTheme();
  
  return (
    <div>
      <p>Current theme: {theme}</p>
      <button onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'dark' : 'light'} mode
      </button>
      
      {/* Or set specific theme */}
      <button onClick={() => setTheme('light')}>Light Mode</button>
      <button onClick={() => setTheme('dark')}>Dark Mode</button>
    </div>
  );
}`}
                            language="typescript"
                            title="Theme Hook Example"
                            showCopy
                        />
                    </div>

                    {/* CSS Classes */}
                    <div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-3">
                            CSS Classes & Variables
                        </h3>
                        <CodeBlock
                            code={`/* Tailwind CSS classes with dark mode support */
<div className="bg-white dark:bg-gray-900">
  <h1 className="text-gray-900 dark:text-gray-100">
    Hello World
  </h1>
  <p className="text-gray-600 dark:text-gray-400">
    This text adapts to the theme
  </p>
</div>

/* Custom CSS with CSS variables */
.custom-component {
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border);
}`}
                            language="css"
                            title="CSS Usage"
                            showCopy
                        />
                    </div>

                    {/* Component Props */}
                    <div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-3">
                            Component Theme Props
                        </h3>
                        <CodeBlock
                            code={`import { Button, Card } from '@c4/reactui';

export function ThemedComponents() {
  return (
    <div>
      {/* Components automatically adapt to current theme */}
      <Button variant="primary">Primary Button</Button>
      <Button variant="secondary">Secondary Button</Button>
      
      <Card className="mt-4">
        <h3>Themed Card</h3>
        <p>Content adapts to light/dark theme</p>
      </Card>
    </div>
  );
}`}
                            language="typescript"
                            title="Component Usage"
                            showCopy
                        />
                    </div>
                </div>
            </Card>

            {/* Customization Guide */}
            <Card>
                <div className="flex items-center gap-3 mb-4">
                    <Star className="w-6 h-6 text-purple-600 dark:text-purple-400"/>
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                        Customization
                    </h2>
                </div>

                <div className="space-y-6">
                    <div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-3">
                            Custom Theme Configuration
                        </h3>
                        <CodeBlock
                            code={`// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Custom brand colors
        brand: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          600: '#2563eb',
          900: '#1e3a8a',
        },
        // Semantic colors
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        surface: 'var(--color-surface)',
      }
    }
  }
}`}
                            language="javascript"
                            title="Tailwind Configuration"
                            showCopy
                        />
                    </div>

                    <div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-3">
                            CSS Custom Properties
                        </h3>
                        <CodeBlock
                            code={`/* globals.css */
:root {
  /* Light theme variables */
  --color-primary: #3b82f6;
  --color-secondary: #6b7280;
  --color-surface: #ffffff;
  --color-background: #f9fafb;
  --color-text-primary: #111827;
  --color-text-secondary: #6b7280;
  --color-border: #e5e7eb;
}

.dark {
  /* Dark theme variables */
  --color-primary: #60a5fa;
  --color-secondary: #9ca3af;
  --color-surface: #1f2937;
  --color-background: #111827;
  --color-text-primary: #f9fafb;
  --color-text-secondary: #d1d5db;
  --color-border: #374151;
}`}
                            language="css"
                            title="CSS Variables"
                            showCopy
                        />
                    </div>
                </div>
            </Card>

            {/* Best Practices */}
            <Card className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
                    💡 Best Practices
                </h3>
                <ul className="space-y-2 text-blue-800 dark:text-blue-200">
                    <li>• Always test your components in both light and dark modes</li>
                    <li>• Use semantic color names (primary, secondary) instead of specific colors</li>
                    <li>• Provide sufficient contrast ratios for accessibility</li>
                    <li>• Use the theme hook for programmatic theme changes</li>
                    <li>• Test with system theme preference changes</li>
                    <li>• Consider user preferences and save theme choice in localStorage</li>
                </ul>
            </Card>
        </div>
    );
}