import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { useMediaQuery } from '../../../hooks/use-media-query';
import { Badge } from '../../../components/ui/badge';
import { Button } from '../../../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../../components/ui/card';
import { Input } from '../../../components/ui/Input';
import { Label } from '../../../components/ui/Label';
import { cn } from '../../../utils/cn';
import { Monitor, Smartphone, Tablet, Moon, Sun, Eye, EyeOff, RotateCcw } from '@c4/shad-icons';

// ------------------------------------------------------
// Example 1: Breakpoint Indicator Demo
// ------------------------------------------------------

/**
 * BreakpointIndicator - Displays current viewport breakpoint
 * 
 * Shows how to use multiple useMediaQuery hooks to detect
 * different breakpoints and display the active one.
 * 
 * @example
 * ```tsx
 * const isXs = useMediaQuery('(max-width: 639px)');
 * const isSm = useMediaQuery('(min-width: 640px) and (max-width: 767px)');
 * const isMd = useMediaQuery('(min-width: 768px) and (max-width: 1023px)');
 * ```
 */
function BreakpointIndicator() {
    // Define multiple media queries for different breakpoints
    const isXs = useMediaQuery('(max-width: 639px)');
    const isSm = useMediaQuery('(min-width: 640px) and (max-width: 767px)');
    const isMd = useMediaQuery('(min-width: 768px) and (max-width: 1023px)');
    const isLg = useMediaQuery('(min-width: 1024px) and (max-width: 1279px)');
    const isXl = useMediaQuery('(min-width: 1280px) and (max-width: 1535px)');
    const is2xl = useMediaQuery('(min-width: 1536px)');

    const breakpoints = [
        { name: 'xs', label: 'Extra Small', range: '< 640px', active: isXs, icon: Smartphone },
        { name: 'sm', label: 'Small', range: '640px - 767px', active: isSm, icon: Smartphone },
        { name: 'md', label: 'Medium', range: '768px - 1023px', active: isMd, icon: Tablet },
        { name: 'lg', label: 'Large', range: '1024px - 1279px', active: isLg, icon: Monitor },
        { name: 'xl', label: 'Extra Large', range: '1280px - 1535px', active: isXl, icon: Monitor },
        { name: '2xl', label: '2X Large', range: '≥ 1536px', active: is2xl, icon: Monitor },
    ];

    const currentBreakpoint = breakpoints.find((bp) => bp.active);

    return (
        <Card className="w-full max-w-md">
            <CardHeader className="text-center">
                <CardTitle className="flex items-center justify-center gap-2">
                    {currentBreakpoint && <currentBreakpoint.icon className="h-5 w-5" />}
                    Current Breakpoint
                </CardTitle>
                <CardDescription>Resize your browser to see changes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Current breakpoint highlight */}
                <div className="flex justify-center">
                    <Badge variant="default" className="text-lg px-4 py-2">
                        {currentBreakpoint?.name.toUpperCase() || 'Unknown'}
                    </Badge>
                </div>

                {/* All breakpoints grid */}
                <div className="grid grid-cols-3 gap-2">
                    {breakpoints.map((bp) => (
                        <div
                            key={bp.name}
                            className={cn(
                                'rounded-lg border p-3 text-center transition-all',
                                bp.active
                                    ? 'border-primary bg-primary/10 ring-2 ring-primary'
                                    : 'border-muted bg-muted/30'
                            )}
                        >
                            <bp.icon
                                className={cn(
                                    'mx-auto h-4 w-4 mb-1',
                                    bp.active ? 'text-primary' : 'text-muted-foreground'
                                )}
                            />
                            <div
                                className={cn(
                                    'text-sm font-medium',
                                    bp.active ? 'text-primary' : 'text-muted-foreground'
                                )}
                            >
                                {bp.name}
                            </div>
                            <div className="text-xs text-muted-foreground">{bp.range}</div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}

// ------------------------------------------------------
// Example 2: Responsive Grid Demo
// ------------------------------------------------------

/**
 * ResponsiveGridDemo - Adapts grid columns based on viewport
 * 
 * Demonstrates how to use useMediaQuery to change layout
 * based on screen size (1→2→4 columns).
 * 
 * @example
 * ```tsx
 * const isMobile = useMediaQuery('(max-width: 639px)');
 * const isTablet = useMediaQuery('(min-width: 640px) and (max-width: 1023px)');
 * const isDesktop = useMediaQuery('(min-width: 1024px)');
 * 
 * const columns = isMobile ? 1 : isTablet ? 2 : 4;
 * ```
 */
function ResponsiveGridDemo() {
    // Query for different device types
    const isMobile = useMediaQuery('(max-width: 639px)');
    const isTablet = useMediaQuery('(min-width: 640px) and (max-width: 1023px)');
    const isDesktop = useMediaQuery('(min-width: 1024px)');

    const getColumnsInfo = () => {
        if (isMobile) return { cols: 1, label: 'Mobile (1 column)' };
        if (isTablet) return { cols: 2, label: 'Tablet (2 columns)' };
        if (isDesktop) return { cols: 4, label: 'Desktop (4 columns)' };
        return { cols: 1, label: 'Unknown' };
    };

    const { cols, label } = getColumnsInfo();

    const items = [
        { id: 1, title: 'Card 1', color: 'bg-[var(--opacity-info-10)]' },
        { id: 2, title: 'Card 2', color: 'bg-[var(--opacity-success-10)]' },
        { id: 3, title: 'Card 3', color: 'bg-[var(--opacity-neutral-10)]' },
        { id: 4, title: 'Card 4', color: 'bg-[var(--opacity-warning-10)]' },
    ];

    return (
        <div className="w-full max-w-4xl space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Responsive Grid</h3>
                <Badge variant="outline">{label}</Badge>
            </div>

            <div
                className="grid gap-4"
                style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
            >
                {items.map((item) => (
                    <Card key={item.id} className={cn('transition-all', item.color)}>
                        <CardContent className="flex items-center justify-center p-8">
                            <span className="text-lg font-medium">{item.title}</span>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <p className="text-sm text-muted-foreground text-center">
                Resize the browser window to see the grid adapt
            </p>
        </div>
    );
}

// ------------------------------------------------------
// Example 3: System Preferences Demo
// ------------------------------------------------------

/**
 * SystemPreferencesDemo - Detects browser/OS preferences
 * 
 * Shows how to detect system preferences like dark mode,
 * reduced motion, orientation, and more using media queries.
 * 
 * @example
 * ```tsx
 * const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
 * const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
 * const isPortrait = useMediaQuery('(orientation: portrait)');
 * const supportsHover = useMediaQuery('(hover: hover)');
 * ```
 */
function SystemPreferencesDemo() {
    // Query for various system preferences
    const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
    const prefersLight = useMediaQuery('(prefers-color-scheme: light)');
    const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
    const isPortrait = useMediaQuery('(orientation: portrait)');
    const isLandscape = useMediaQuery('(orientation: landscape)');
    const prefersHighContrast = useMediaQuery('(prefers-contrast: more)');
    const supportsHover = useMediaQuery('(hover: hover)');

    const preferences = [
        {
            label: 'Color Scheme',
            value: prefersDark ? 'Dark' : prefersLight ? 'Light' : 'No Preference',
            icon: prefersDark ? Moon : Sun,
            active: prefersDark || prefersLight,
        },
        {
            label: 'Reduced Motion',
            value: prefersReducedMotion ? 'Enabled' : 'Disabled',
            icon: prefersReducedMotion ? EyeOff : Eye,
            active: prefersReducedMotion,
            description: 'User prefers less animation',
        },
        {
            label: 'Orientation',
            value: isPortrait ? 'Portrait' : isLandscape ? 'Landscape' : 'Unknown',
            icon: RotateCcw,
            active: true,
        },
        {
            label: 'High Contrast',
            value: prefersHighContrast ? 'Enabled' : 'Disabled',
            icon: Eye,
            active: prefersHighContrast,
        },
        {
            label: 'Hover Support',
            value: supportsHover ? 'Yes (Mouse)' : 'No (Touch)',
            icon: Monitor,
            active: supportsHover,
        },
    ];

    return (
        <Card className="w-full max-w-md">
            <CardHeader>
                <CardTitle>System Preferences</CardTitle>
                <CardDescription>Detected from your browser/OS settings</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-3">
                    {preferences.map((pref) => (
                        <div
                            key={pref.label}
                            className="flex items-center justify-between rounded-lg border p-3"
                        >
                            <div className="flex items-center gap-3">
                                <div
                                    className={cn(
                                        'flex h-8 w-8 items-center justify-center rounded-full',
                                        pref.active ? 'bg-primary/10' : 'bg-muted'
                                    )}
                                >
                                    <pref.icon
                                        className={cn(
                                            'h-4 w-4',
                                            pref.active ? 'text-primary' : 'text-muted-foreground'
                                        )}
                                    />
                                </div>
                                <div>
                                    <div className="text-sm font-medium">{pref.label}</div>
                                    {pref.description && (
                                        <div className="text-xs text-muted-foreground">
                                            {pref.description}
                                        </div>
                                    )}
                                </div>
                            </div>
                            <Badge variant={pref.active ? 'default' : 'secondary'}>{pref.value}</Badge>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}

// ------------------------------------------------------
// Example 4: Custom Query Tester
// ------------------------------------------------------

/**
 * CustomQueryTester - Interactive media query testing tool
 * 
 * Allows testing any CSS media query in real-time with
 * preset examples and custom input.
 * 
 * @example
 * ```tsx
 * const [query, setQuery] = useState('(min-width: 768px)');
 * const matches = useMediaQuery(query);
 * 
 * // Result: matches is true/false based on current viewport
 * ```
 */
function CustomQueryTester({ initialQuery = '(min-width: 768px)' }: { initialQuery?: string }) {
    const [query, setQuery] = useState(initialQuery);
    const [appliedQuery, setAppliedQuery] = useState(initialQuery);
    
    // Test the applied media query
    const matches = useMediaQuery(appliedQuery);

    const presetQueries = [
        { label: 'Min Width 768px', query: '(min-width: 768px)' },
        { label: 'Max Width 640px', query: '(max-width: 640px)' },
        { label: 'Dark Mode', query: '(prefers-color-scheme: dark)' },
        { label: 'Reduced Motion', query: '(prefers-reduced-motion: reduce)' },
        { label: 'Portrait', query: '(orientation: portrait)' },
        { label: 'Hover Support', query: '(hover: hover)' },
        { label: 'Touch Device', query: '(pointer: coarse)' },
        { label: 'Retina Display', query: '(min-resolution: 2dppx)' },
    ];

    const handleApply = () => {
        setAppliedQuery(query);
    };

    const handlePresetClick = (presetQuery: string) => {
        setQuery(presetQuery);
        setAppliedQuery(presetQuery);
    };

    return (
        <Card className="w-full max-w-lg">
            <CardHeader>
                <CardTitle>Custom Query Tester</CardTitle>
                <CardDescription>Test any CSS media query in real-time</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Query Input */}
                <div className="space-y-2">
                    <Label htmlFor="query-input">Media Query</Label>
                    <div className="flex gap-2">
                        <Input
                            id="query-input"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="(min-width: 768px)"
                            className="flex-1 font-mono text-sm"
                        />
                        <Button onClick={handleApply}>Test</Button>
                    </div>
                </div>

                {/* Result */}
                <div
                    className={cn(
                        'rounded-lg border-2 p-4 text-center transition-all',
                        matches
                            ? 'border-success bg-[var(--opacity-success-10)]'
                            : 'border-destructive bg-[var(--opacity-destructive-10)]'
                    )}
                >
                    <div className="text-2xl font-bold mb-1">{matches ? '✓ MATCHES' : '✗ NO MATCH'}</div>
                    <code className="text-xs text-muted-foreground break-all">{appliedQuery}</code>
                </div>

                {/* Preset Queries */}
                <div className="space-y-2">
                    <Label>Quick Presets</Label>
                    <div className="flex flex-wrap gap-2">
                        {presetQueries.map((preset) => (
                            <Button
                                key={preset.query}
                                variant="outline"
                                size="sm"
                                onClick={() => handlePresetClick(preset.query)}
                                className={cn(
                                    'text-xs',
                                    appliedQuery === preset.query && 'border-primary bg-primary/10'
                                )}
                            >
                                {preset.label}
                            </Button>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

// ------------------------------------------------------
// Example 5: Responsive Navigation Demo
// ------------------------------------------------------

/**
 * ResponsiveNavigationDemo - Mobile vs Desktop navigation
 * 
 * Shows how to create responsive navigation that switches
 * between horizontal nav (desktop) and hamburger menu (mobile).
 * 
 * @example
 * ```tsx
 * const isMobile = useMediaQuery('(max-width: 767px)');
 * 
 * return isMobile ? <HamburgerMenu /> : <HorizontalNav />;
 * ```
 */
function ResponsiveNavigationDemo() {
    // Query for mobile viewport
    const isMobile = useMediaQuery('(max-width: 767px)');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navItems = ['Home', 'Products', 'Services', 'About', 'Contact'];

    return (
        <Card className="w-full max-w-2xl overflow-hidden">
            <CardHeader className="pb-2">
                <CardTitle>Responsive Navigation</CardTitle>
                <CardDescription>
                    {isMobile ? 'Mobile view - hamburger menu' : 'Desktop view - horizontal nav'}
                </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
                <div className="border-t bg-muted/30">
                    {/* Navigation Bar */}
                    <div className="flex items-center justify-between p-4">
                        <div className="font-bold text-lg">Logo</div>

                        {isMobile ? (
                            /* Mobile: Hamburger Menu */
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            >
                                <div className="flex flex-col gap-1">
                                    <span
                                        className={cn(
                                            'block h-0.5 w-4 bg-current transition-all',
                                            mobileMenuOpen && 'translate-y-1.5 rotate-45'
                                        )}
                                    />
                                    <span
                                        className={cn(
                                            'block h-0.5 w-4 bg-current transition-all',
                                            mobileMenuOpen && 'opacity-0'
                                        )}
                                    />
                                    <span
                                        className={cn(
                                            'block h-0.5 w-4 bg-current transition-all',
                                            mobileMenuOpen && '-translate-y-1.5 -rotate-45'
                                        )}
                                    />
                                </div>
                            </Button>
                        ) : (
                            /* Desktop: Horizontal Navigation */
                            <nav className="flex items-center gap-4">
                                {navItems.map((item) => (
                                    <Button key={item} variant="ghost" size="sm">
                                        {item}
                                    </Button>
                                ))}
                            </nav>
                        )}
                    </div>

                    {/* Mobile Menu Dropdown */}
                    {isMobile && mobileMenuOpen && (
                        <nav className="border-t p-2 space-y-1">
                            {navItems.map((item) => (
                                <Button
                                    key={item}
                                    variant="ghost"
                                    className="w-full justify-start"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {item}
                                </Button>
                            ))}
                        </nav>
                    )}
                </div>

                <div className="p-4 text-center text-sm text-muted-foreground">
                    Current mode:{' '}
                    <Badge variant="outline">{isMobile ? 'Mobile' : 'Desktop'}</Badge>
                </div>
            </CardContent>
        </Card>
    );
}

// ------------------------------------------------------
// Storybook Meta Configuration
// ------------------------------------------------------

const meta: Meta = {
    title: 'Components/Hooks/useMediaQuery',
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: `
# useMediaQuery Hook

A React hook that enables responsive behavior by listening to CSS media queries.

## Basic Usage

\`\`\`tsx
import { useMediaQuery } from '@c4/reactui/hooks';

function MyComponent() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  
  return (
    <div>
      {isMobile ? <MobileView /> : <DesktopView />}
    </div>
  );
}
\`\`\`

## Features

- ✅ Responds to viewport size changes in real-time
- ✅ Supports any valid CSS media query
- ✅ Works with system preferences (dark mode, reduced motion, etc.)
- ✅ SSR-safe with proper hydration
- ✅ Automatic cleanup of event listeners

## Common Use Cases

- Responsive layouts based on screen size
- Detecting dark/light mode preferences
- Adapting to system accessibility settings
- Device orientation detection
- Hover capability detection (mouse vs touch)
                `,
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;

export type Story = StoryObj;

export const BreakpointDemo: Story = {
    render: () => <BreakpointIndicator />,
    parameters: {
        docs: {
            description: {
                story: `
Displays the current viewport breakpoint using multiple media queries.

**Implementation:**
\`\`\`tsx
const isXs = useMediaQuery('(max-width: 639px)');
const isSm = useMediaQuery('(min-width: 640px) and (max-width: 767px)');
const isMd = useMediaQuery('(min-width: 768px) and (max-width: 1023px)');
\`\`\`

Resize your browser window to see the active breakpoint change in real-time.
                `,
            },
            source: {
                code: `import { useMediaQuery } from '@c4/reactui/hooks';

function BreakpointIndicator() {
  const isXs = useMediaQuery('(max-width: 639px)');
  const isSm = useMediaQuery('(min-width: 640px) and (max-width: 767px)');
  const isMd = useMediaQuery('(min-width: 768px) and (max-width: 1023px)');
  const isLg = useMediaQuery('(min-width: 1024px) and (max-width: 1279px)');
  const isXl = useMediaQuery('(min-width: 1280px) and (max-width: 1535px)');
  const is2xl = useMediaQuery('(min-width: 1536px)');

  const breakpoints = [
    { name: 'xs', active: isXs },
    { name: 'sm', active: isSm },
    { name: 'md', active: isMd },
    { name: 'lg', active: isLg },
    { name: 'xl', active: isXl },
    { name: '2xl', active: is2xl },
  ];

  const current = breakpoints.find(bp => bp.active);

  return <div>Current: {current?.name}</div>;
}`,
            },
        },
    },
};

export const ResponsiveGrid: Story = {
    render: () => <ResponsiveGridDemo />,
    parameters: {
        layout: 'padded',
        docs: {
            description: {
                story: `
Adapts grid layout based on viewport size: 1 column on mobile, 2 on tablet, 4 on desktop.

**Implementation:**
\`\`\`tsx
const isMobile = useMediaQuery('(max-width: 639px)');
const isTablet = useMediaQuery('(min-width: 640px) and (max-width: 1023px)');
const isDesktop = useMediaQuery('(min-width: 1024px)');

const cols = isMobile ? 1 : isTablet ? 2 : 4;
\`\`\`

Perfect for responsive card grids, image galleries, or any layout that needs to adapt to screen size.
                `,
            },
            source: {
                code: `import { useMediaQuery } from '@c4/reactui/hooks';

function ResponsiveGrid() {
  const isMobile = useMediaQuery('(max-width: 639px)');
  const isTablet = useMediaQuery('(min-width: 640px) and (max-width: 1023px)');
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  const cols = isMobile ? 1 : isTablet ? 2 : 4;

  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: \`repeat(\${cols}, 1fr)\`,
      gap: '1rem'
    }}>
      {items.map(item => (
        <div key={item.id}>{item.content}</div>
      ))}
    </div>
  );
}`,
            },
        },
    },
};

export const SystemPreferences: Story = {
    render: () => <SystemPreferencesDemo />,
    parameters: {
        docs: {
            description: {
                story: `
Detects various system and browser preferences using media queries.

**Detectable Preferences:**
- Color scheme (dark/light mode)
- Reduced motion preference
- Device orientation (portrait/landscape)
- High contrast mode
- Hover capability (mouse vs touch)

**Implementation:**
\`\`\`tsx
const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
const isPortrait = useMediaQuery('(orientation: portrait)');
const supportsHover = useMediaQuery('(hover: hover)');
\`\`\`

Use these to create accessible, user-friendly experiences that respect system preferences.
                `,
            },
            source: {
                code: `import { useMediaQuery } from '@c4/reactui/hooks';

function SystemPreferences() {
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const isPortrait = useMediaQuery('(orientation: portrait)');
  const supportsHover = useMediaQuery('(hover: hover)');

  return (
    <div>
      <div>Theme: {prefersDark ? 'Dark' : 'Light'}</div>
      <div>Motion: {prefersReducedMotion ? 'Reduced' : 'Normal'}</div>
      <div>Orientation: {isPortrait ? 'Portrait' : 'Landscape'}</div>
      <div>Input: {supportsHover ? 'Mouse' : 'Touch'}</div>
    </div>
  );
}`,
            },
        },
    },
};

export const CustomQuery: Story = {
    render: (args) => <CustomQueryTester {...args} />,
    args: {
        initialQuery: '(min-width: 768px)',
    },
    argTypes: {
        initialQuery: {
            control: 'text',
            description: 'Initial media query to test',
        },
    },
    parameters: {
        docs: {
            description: {
                story: `
Interactive tester for experimenting with any CSS media query.

**Try these queries:**
- \`(min-width: 768px)\` - Minimum width
- \`(max-width: 640px)\` - Maximum width  
- \`(prefers-color-scheme: dark)\` - Dark mode
- \`(orientation: portrait)\` - Portrait orientation
- \`(hover: hover)\` - Hover support
- \`(pointer: coarse)\` - Touch device
- \`(min-resolution: 2dppx)\` - Retina display

**Implementation:**
\`\`\`tsx
const [query, setQuery] = useState('(min-width: 768px)');
const matches = useMediaQuery(query);

// matches updates automatically when query changes or viewport changes
\`\`\`
                `,
            },
            source: {
                code: `import { useState } from 'react';
import { useMediaQuery } from '@c4/reactui/hooks';

function CustomQueryTester() {
  const [query, setQuery] = useState('(min-width: 768px)');
  const matches = useMediaQuery(query);

  return (
    <div>
      <input 
        value={query} 
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Enter media query"
      />
      <div>Result: {matches ? 'MATCHES' : 'NO MATCH'}</div>
    </div>
  );
}`,
            },
        },
    },
};

export const ResponsiveNavigation: Story = {
    render: () => <ResponsiveNavigationDemo />,
    parameters: {
        layout: 'padded',
        docs: {
            description: {
                story: `
Demonstrates adaptive navigation that switches between desktop and mobile layouts.

**Desktop (≥768px):** Horizontal navigation bar  
**Mobile (<768px):** Hamburger menu with dropdown

**Implementation:**
\`\`\`tsx
const isMobile = useMediaQuery('(max-width: 767px)');

return isMobile ? (
  <MobileNav /> // Hamburger menu
) : (
  <DesktopNav /> // Horizontal nav
);
\`\`\`

A common pattern for responsive headers, sidebars, and navigation menus.
                `,
            },
            source: {
                code: `import { useState } from 'react';
import { useMediaQuery } from '@c4/reactui/hooks';

function ResponsiveNav() {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav>
      {isMobile ? (
        // Mobile: Hamburger menu
        <div>
          <button onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </button>
          {menuOpen && (
            <div>
              <a href="/">Home</a>
              <a href="/about">About</a>
            </div>
          )}
        </div>
      ) : (
        // Desktop: Horizontal nav
        <div>
          <a href="/">Home</a>
          <a href="/about">About</a>
        </div>
      )}
    </nav>
  );
}`,
            },
        },
    },
};
