// mediaQuery.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { useMediaQuery } from '../../../hooks/use-media-query';
import { Badge } from '../../../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../../components/ui/card';
import { cn } from '../../../utils/cn';
import { Monitor, Smartphone, Tablet, Moon, Sun, Eye, EyeOff, RotateCcw } from '@c4/shad-icons';
import { useState } from 'react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Label } from '../../../components/ui/Label';

// ------------------------------------------------------
// Example 1: Breakpoint Indicator
// Shows current viewport breakpoint using multiple useMediaQuery calls
// ------------------------------------------------------

function BreakpointIndicator() {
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
// Demonstrates a card grid that adapts columns based on breakpoints
// ------------------------------------------------------

function ResponsiveGridDemo() {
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
// Detects color scheme, reduced motion, and orientation
// ------------------------------------------------------

function SystemPreferencesDemo() {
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
// Interactive input to test any media query
// ------------------------------------------------------

function CustomQueryTester({ initialQuery = '(min-width: 768px)' }: { initialQuery?: string }) {
    const [query, setQuery] = useState(initialQuery);
    const [appliedQuery, setAppliedQuery] = useState(initialQuery);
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
// Shows how navigation changes based on screen size
// ------------------------------------------------------

function ResponsiveNavigationDemo() {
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
// Storybook Config
// ------------------------------------------------------

const meta: Meta = {
    title: 'Components/Hooks/useMediaQuery',
    parameters: {
        layout: 'centered',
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
                story: 'Displays the current viewport breakpoint. Resize the browser to see it update in real-time.',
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
                story: 'A card grid that adapts its column count based on screen size: 1 column on mobile, 2 on tablet, 4 on desktop.',
            },
        },
    },
};

export const SystemPreferences: Story = {
    render: () => <SystemPreferencesDemo />,
    parameters: {
        docs: {
            description: {
                story: 'Detects various system preferences including color scheme, reduced motion, orientation, and more.',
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
                story: 'Interactive tester for any CSS media query. Enter a query or select from presets to see live results.',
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
                story: 'Demonstrates a navigation component that switches between horizontal (desktop) and hamburger menu (mobile) layouts.',
            },
        },
    },
};
