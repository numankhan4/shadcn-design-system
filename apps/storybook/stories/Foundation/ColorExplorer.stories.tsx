import React, { useState, useEffect, useMemo } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import themeVariables from '@c4/design-tokens/theme-variables.json';
import primitives from '@c4/design-tokens/primitives.json';
import { Button } from '@c4/reactui/components/ui/Button';
import { SearchIcon, CircleCheck } from '@c4/shad-icons';
import { Input } from '@c4/reactui/components/ui/Input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@c4/reactui/components/ui/select';
import { Label } from '@c4/reactui/components/ui/label';

// -----------------------------------------------------------------------------
// Color Conversion Utilities
// -----------------------------------------------------------------------------

// OKLCH to RGB conversion
function oklchToRgb(l: number, c: number, h: number, alpha: number = 1): { r: number; g: number; b: number; a: number } {
    const hRad = (h * Math.PI) / 180;
    const a = c * Math.cos(hRad);
    const b = c * Math.sin(hRad);

    // OKLab to linear RGB
    const L = l / 100;
    const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
    const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
    const s_ = L - 0.0894841775 * a - 1.2914855480 * b;

    const l3 = l_ * l_ * l_;
    const m3 = m_ * m_ * m_;
    const s3 = s_ * s_ * s_;

    const r_linear = +4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3;
    const g_linear = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3;
    const b_linear = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.7076147010 * s3;

    // Linear to sRGB
    const toSrgb = (val: number) => {
        if (val <= 0.0031308) return 12.92 * val;
        return 1.055 * Math.pow(val, 1 / 2.4) - 0.055;
    };

    const R = Math.max(0, Math.min(1, toSrgb(r_linear))) * 255;
    const G = Math.max(0, Math.min(1, toSrgb(g_linear))) * 255;
    const B = Math.max(0, Math.min(1, toSrgb(b_linear))) * 255;

    return { r: Math.round(R), g: Math.round(G), b: Math.round(B), a: alpha };
}

// Parse OKLCH string
function parseOklch(value: string): { l: number; c: number; h: number; a: number } | null {
    const match = value.match(/oklch\(\s*([\d.]+)%?\s+([\d.]+)\s+([\d.]+)\s*(?:\/\s*([\d.]+%?))?\s*\)/i);
    if (!match) return null;

    const l = parseFloat(match[1]);
    const c = parseFloat(match[2]);
    const h = parseFloat(match[3]);
    let a = 1;

    if (match[4]) {
        if (match[4].includes('%')) {
            a = parseFloat(match[4]) / 100;
        } else {
            a = parseFloat(match[4]);
        }
    }

    return { l, c, h, a };
}

// RGB to HSL conversion
function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
    r /= 255;
    g /= 255;
    b /= 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

        switch (max) {
            case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
            case g: h = ((b - r) / d + 2) / 6; break;
            case b: h = ((r - g) / d + 4) / 6; break;
        }
    }

    return {
        h: Math.round(h * 360),
        s: Math.round(s * 100),
        l: Math.round(l * 100)
    };
}

// Convert color to various formats
function convertColor(value: string, format: 'hex' | 'rgb' | 'hsl' | 'oklch' | 'var' | 'className'): string {
    if (typeof value !== 'string') return String(value);

    const trimmed = value.trim();
    const isOklch = /^oklch\(/i.test(trimmed);

    if (!isOklch) {
        if (format === 'oklch') return value;
        return value;
    }

    const parsed = parseOklch(trimmed);
    if (!parsed) return value;

    const rgb = oklchToRgb(parsed.l, parsed.c, parsed.h, parsed.a);

    switch (format) {
        case 'hex': {
            const toHex = (n: number) => n.toString(16).padStart(2, '0');
            return `#${toHex(rgb.r)}${toHex(rgb.g)}${toHex(rgb.b)}`;
        }
        case 'rgb':
            return rgb.a < 1
                ? `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${rgb.a})`
                : `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
        case 'hsl': {
            const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
            return rgb.a < 1
                ? `hsla(${hsl.h}, ${hsl.s}%, ${hsl.l}%, ${rgb.a})`
                : `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
        }
        case 'oklch':
        default:
            return value;
    }
}

// -----------------------------------------------------------------------------
// Color Explorer Component
// -----------------------------------------------------------------------------

interface ColorData {
    [key: string]: string | number;
}

interface ThemeData {
    [theme: string]: ColorData;
}

type CopyFormat = 'var' | 'className' | 'hex' | 'rgb' | 'hsl' | 'oklch';
type TabType = 'theme' | 'primitive';

const ColorExplorer: React.FC = () => {
    const [themeColors, setThemeColors] = useState<ThemeData>({});
    const [primitiveColors, setPrimitiveColors] = useState<ColorData>({});
    const [searchQuery, setSearchQuery] = useState('');
    const [currentTheme, setCurrentTheme] = useState('light');
    const [currentTab, setCurrentTab] = useState<TabType>('theme');
    const [copyFormat, setCopyFormat] = useState<CopyFormat>('var');
    const [toast, setToast] = useState<React.ReactNode>(null);
    const [loading, setLoading] = useState(true);

    // Load color data
    useEffect(() => {
        // Load from imported JSON modules directly
        setThemeColors(themeVariables);
        setPrimitiveColors(primitives);
        setLoading(false);
    }, []);

    // Extract group key from variable name
    const extractGroupKey = (varName: string): string => {
        const name = varName.replace(/^--/, '');

        if (name.startsWith('shadow-')) return 'shadow';
        if (name.startsWith('border-radius-')) return 'border-radius';
        if (name.startsWith('typography-')) return 'typography';
        if (name.startsWith('custom-')) return 'custom';
        if (name.startsWith('font-family-')) return 'font-family';

        if (name.startsWith('colors-')) {
            if (name.startsWith('colors-exception-colors-')) {
                return 'colors-exception-colors';
            }
            if (name.startsWith('colors-gray-dark-mode-')) {
                return 'colors-gray-dark-mode';
            }
            if (name.startsWith('colors-base-')) {
                return 'colors-base';
            }
            const match = name.match(/^colors-([a-z]+)/);
            if (match) return `colors-${match[1]}`;
        }

        const baseName = name.replace(/-dark$/, '');
        if (baseName.startsWith('chart-')) return 'chart';
        if (baseName.startsWith('sidebar-')) return 'sidebar';

        const firstPart = baseName.split('-')[0];
        return firstPart;
    };

    // Get group title
    const getGroupTitle = (groupName: string): string => {
        return groupName
            .split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    // Helper to check if a value is a color
    const isColorValue = (value: string | number): boolean => {
        if (typeof value !== 'string') return false;
        return value.startsWith('oklch') || value.startsWith('#') || value.startsWith('rgb');
    };

    // Group colors - only return color items, filter out non-color items completely
    const groupColors = (colorsObj: ColorData) => {
        const groups: { [key: string]: [string, string | number][] } = {};
        const entries = Object.entries(colorsObj);

        // First pass: only add items that have color values
        entries.forEach(([name, value]) => {
            // Skip non-color values entirely
            if (!isColorValue(value)) {
                return;
            }

            const groupKey = extractGroupKey(name);
            if (!groups[groupKey]) {
                groups[groupKey] = [];
            }
            groups[groupKey].push([name, value]);
        });

        // Sort groups alphabetically and return only color groups
        const sortedGroups: { [key: string]: [string, string | number][] } = {};
        Object.keys(groups).sort().forEach(key => {
            sortedGroups[key] = groups[key];
        });

        return sortedGroups;
    };

    // Filter colors based on search
    const matchesQuery = (raw: any, query: string): boolean => {
        if (!query) return true;
        if (raw == null) return false;
        const str = String(raw).toLowerCase();
        return str.includes(query);
    };

    const matchesConvertedFormats = (value: string, query: string): boolean => {
        if (!query) return false;
        if (typeof value !== 'string') return false;
        const lower = value.toLowerCase();
        if (!(lower.startsWith('oklch') || lower.startsWith('#') || lower.startsWith('rgb'))) return false;

        try {
            const hex = convertColor(value, 'hex').toLowerCase();
            if (hex.includes(query)) return true;
            const rgb = convertColor(value, 'rgb').toLowerCase();
            if (rgb.includes(query)) return true;
            const hsl = convertColor(value, 'hsl').toLowerCase();
            if (hsl.includes(query)) return true;
        } catch (_) { /* silent */ }
        return false;
    };

    const getClassName = (varName: string): string => {
        return varName.replace(/^--/, '');
    };

    // Filtered colors
    const filteredColors = useMemo(() => {
        const query = searchQuery.toLowerCase().trim();
        const currentData = currentTab === 'theme' ? (themeColors[currentTheme] || {}) : primitiveColors;

        const filtered = Object.entries(currentData).filter(([name, value]) => {
            if (!query) return true;
            if (matchesQuery(name, query)) return true;
            if (matchesQuery(getClassName(name), query)) return true;
            if (matchesQuery(value, query)) return true;
            if (typeof value === 'string' && matchesConvertedFormats(value, query)) return true;
            return false;
        });

        return Object.fromEntries(filtered);
    }, [searchQuery, currentTheme, currentTab, themeColors, primitiveColors]);

    // Grouped colors
    const groupedColors = useMemo(() => {
        return groupColors(filteredColors);
    }, [filteredColors]);

    // Copy to clipboard
    const copyToClipboard = (text: string, message?: string | React.ReactNode) => {
        navigator.clipboard.writeText(text).then(() => {
            setToast(message || `Copied: ${text}`);
            setTimeout(() => setToast(null), 3000);
        }).catch(err => {
            console.error('Failed to copy:', err);
        });
    };

    // Handle color card click
    const handleColorClick = (name: string, value: string | number, format: CopyFormat) => {
        let textToCopy: string;
        let message: React.ReactNode;

        switch (format) {
            case 'var':
                textToCopy = `var(${name})`;
                message = <div className='flex items-center'>
                            <CircleCheck className='mr-1 w-5 h-5' />
                            <div className='mr-2'>Copied CSS Variable:</div>  <b>var({name})</b>
                        </div>;
                break;
            case 'className':
                textToCopy = getClassName(name);
                message = <div className='flex items-center'>
                            <CircleCheck className='mr-1 w-5 h-5' />
                            <div className='mr-2'>Copied Class Name:</div> <b>{textToCopy}</b>
                        </div>;
                break;
            case 'hex':
                textToCopy = convertColor(String(value), 'hex');
                message = <div className='flex items-center'>
                <CircleCheck className='mr-1 w-5 h-5' />
                <div className='mr-2'>Copied HEX:</div> <b>{textToCopy}</b>
                </div>;
                break;
            case 'rgb':
                textToCopy = convertColor(String(value), 'rgb');
                message = <div className='flex items-center'>
                            <CircleCheck className='mr-1 w-5 h-5' />
                            <div className='mr-2'>Copied RGB:</div> <b>{textToCopy}</b>
                        </div>;
                break;
            case 'hsl':
                textToCopy = convertColor(String(value), 'hsl');
                message = <div className='flex items-center'>
                <CircleCheck className='mr-1 w-5 h-5' />
                <div className='mr-2'>Copied HSL:</div> <b>{textToCopy}</b>
                </div>;
                break;
            case 'oklch':
            default:
                textToCopy = String(value);
                message = <div className='flex items-center'>
                <CircleCheck className='mr-1 w-5 h-5' />
                <div className='mr-2'>Copied OKLCH:</div> <b>{textToCopy}</b>
                </div>;
        }
        copyToClipboard(textToCopy, message);
    };

    return (
        <>
            <style>{`
                .color-card-hover:hover .copy-indicator {
                    opacity: 1 !important;
                }
                @keyframes slideInTop {
                    from {
                        transform: translateX(-50%) translateY(-40px);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(-50%) translateY(0);
                        opacity: 1;
                    }
                }
            `}</style>
            <div style={{ backgroundColor: 'var(--background)' }}>
                {/* Header */}
                {/*<header style={{
                    background: 'linear-gradient(135deg, #1434cb 0%, #0d24a3 100%)',
                    color: 'white',
                    padding: '2rem 0',
                    textAlign: 'center',
                    boxShadow: '0 4px 20px rgba(20, 52, 203, 0.2)'
                }}>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                        🎨 C4 Color Explorer
                    </h1>
                    <p style={{ fontSize: '1.1rem', opacity: 0.9 }}>
                        Explore and copy design system color variables
                    </p>
                </header>*/}

                {/* Tabs */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    padding: '1.5rem',
                    background: 'var(--background)',
                    borderBottom: '1px solid var(--border)'
                }}>
                    <Button
                        onClick={() => setCurrentTab('theme')}
                        size="lg"
                        variant={currentTab === 'theme' ? 'default' : 'outline'}
                    >
                        Theme Colors
                    </Button>
                    <Button
                        onClick={() => setCurrentTab('primitive')}
                        variant={currentTab === 'primitive' ? 'default' : 'outline'}
                        size="lg"
                    >
                        Primitive Colors
                    </Button>
                </div>

                {/* Controls */}
                <div style={{
                    background: 'var(--background)',
                    padding: '1.5rem',
                    borderBottom: '1px solid var(--border)'
                }}>
                    <div style={{
                        maxWidth: '1400px',
                        margin: '0 auto',
                        display: 'grid',
                        gridTemplateColumns: '1fr auto',
                        gap: '1rem',
                        alignItems: 'center'
                    }}>
                        {/* Search */}
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                <SearchIcon className="w-4 h-4" strokeWidth={2} />
                            </span>
                            <Input id="search-icon" type="search" placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="h-10 px-3.5 py-2 text-sm pl-8" />
                        </div>

                        {/* Theme Selector (only for Theme tab) */}
                        {currentTab === 'theme' && (

                            <Select value={currentTheme} onValueChange={(e) => setCurrentTheme(e)}>
                                    <SelectTrigger className="w-72 !h-10 rounded-md text-sm px-3.5" aria-label="Theme Selector">
                                    <SelectValue placeholder="Theme" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="light" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt text-sm font-medium">Light</SelectItem>
                                    <SelectItem value="dark" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt text-sm font-medium">Dark</SelectItem>
                                    <SelectItem value="highContrast" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt text-sm font-medium">High Contrast</SelectItem>
                                    <SelectItem value="highContrastDark" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt text-sm font-medium">High Contrast Dark</SelectItem>
                                </SelectContent>
                            </Select>
                        )}
                    </div>
                </div>

                {/* Stats */}
                <div style={{
                    textAlign: 'center',
                    padding: '1rem',
                    background: 'var(--background)',
                    fontSize: '1rem',
                    color: 'var(--muted-foreground)',
                    borderBottom: '1px solid var(--border)'
                }}>
                    {loading ? 'Loading colors...' : `Showing ${Object.keys(filteredColors).length} colors`}
                </div>

                {/* Main Content */}
                <main style={{ maxWidth: '1400px', margin: '2rem auto', padding: '0 1rem' }}>
                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--muted-foreground)' }}>
                            Loading...
                        </div>
                    ) : Object.keys(filteredColors).length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--muted-foreground)' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>No colors found</h3>
                            <p>Try adjusting your search terms</p>
                        </div>
                    ) : (
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                            gap: '1rem',
                            marginBottom: '2rem'
                        }}>
                            {Object.entries(groupedColors).map(([groupName, group]) => {
                                const title = getGroupTitle(groupName);

                                return (
                                    <React.Fragment key={groupName}>
                                        {/* Group Separator */}
                                        <div style={{
                                            gridColumn: '1 / -1',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '1rem',
                                            margin: '2rem 0 1rem 0',
                                            paddingTop: '1rem'
                                        }}>
                                            <div style={{
                                                fontSize: '1.125rem',
                                                fontWeight: 600,
                                                color: 'var(--foreground)',
                                                whiteSpace: 'nowrap'
                                            }}>
                                                {title}
                                            </div>
                                            <div style={{
                                                flex: 1,
                                                height: '2px',
                                                background: 'linear-gradient(to right, var(--border), transparent)'
                                            }} />
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                <Label style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>
                                                    Copy as:
                                                </Label>
                                                <Select
                                                    value={copyFormat}
                                                    onValueChange={(value) => setCopyFormat(value as CopyFormat)}
                                                >
                                                        <SelectTrigger className="w-40 !h-8 rounded-md text-sm px-3.5" aria-label="Copy Format Selector">
                                                        <SelectValue placeholder="Select format" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="var">CSS Variable</SelectItem>
                                                        <SelectItem value="className">Class Name</SelectItem>
                                                        <SelectItem value="hex">HEX</SelectItem>
                                                        <SelectItem value="rgb">RGB</SelectItem>
                                                        <SelectItem value="hsl">HSL</SelectItem>
                                                        <SelectItem value="oklch">OKLCH</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                        </div>

                                        {/* Color Cards */}
                                        {group.map(([name, value]) => (
                                            <div
                                                key={name}
                                                className="color-card-hover"
                                                onClick={() => handleColorClick(name, value, copyFormat)}
                                                style={{
                                                    background: 'var(--background)',
                                                    border: '2px solid var(--border)',
                                                    borderRadius: '12px',
                                                    overflow: 'hidden',
                                                    cursor: 'pointer',
                                                    transition: 'all 0.2s ease',
                                                    position: 'relative'
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.borderColor = 'var(--primary)';
                                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(20, 52, 203, 0.15)';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.borderColor = 'var(--border)';
                                                    e.currentTarget.style.transform = 'translateY(0)';
                                                    e.currentTarget.style.boxShadow = 'none';
                                                }}
                                            >
                                                {/* Color Preview */}
                                                <div style={{
                                                    width: '100%',
                                                    height: '120px',
                                                    position: 'relative',
                                                    backgroundColor: String(value)
                                                }}>
                                                    <div style={{
                                                        position: 'absolute',
                                                        top: '0.5rem',
                                                        right: '0.5rem',
                                                        background: 'rgba(20, 52, 203, 0.9)',
                                                        color: 'white',
                                                        padding: '0.25rem 0.5rem',
                                                        borderRadius: '4px',
                                                        fontSize: '0.75rem',
                                                        opacity: 0,
                                                        pointerEvents: 'none',
                                                        transition: 'opacity 0.2s ease'
                                                    }}
                                                        className="copy-indicator"
                                                    >
                                                        Click to copy
                                                    </div>
                                                </div>

                                                {/* Color Info */}
                                                <div style={{ padding: '1rem' }}>
                                                    <div style={{
                                                        fontSize: '0.875rem',
                                                        fontWeight: 600,
                                                        color: 'var(--foreground)',
                                                        marginBottom: '0.5rem',
                                                        wordBreak: 'break-word'
                                                    }}>
                                                        {name.replace(/^--/, '')}
                                                    </div>
                                                    <div style={{
                                                        fontFamily: "'Courier New', monospace",
                                                        fontSize: '0.75rem',
                                                        color: 'var(--muted-foreground)',
                                                        wordBreak: 'break-all'
                                                    }}>
                                                        {(() => {
                                                            switch (copyFormat) {
                                                                case 'var':
                                                                    return `var(${name})`;
                                                                case 'className':
                                                                    return getClassName(name);
                                                                case 'hex':
                                                                    return convertColor(String(value), 'hex');
                                                                case 'rgb':
                                                                    return convertColor(String(value), 'rgb');
                                                                case 'hsl':
                                                                    return convertColor(String(value), 'hsl');
                                                                case 'oklch':
                                                                default:
                                                                    return value;
                                                            }
                                                        })()}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </React.Fragment>
                                );
                            })}
                        </div>
                    )}
                </main>

                {/* Toast */}
                {toast && (
                    <div style={{
                        position: 'fixed',
                        top: '0.5rem',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        background: 'var(--primary)',
                        color: '#FFFFFF',
                        padding: '0.75rem 1rem',
                        borderRadius: '8px',
                        boxShadow: '0 4px 12px rgba(20, 52, 203, 0.3)',
                        zIndex: 2000,
                        animation: 'slideInTop 0.3s ease'
                    }}>
                        {toast}
                    </div>
                )}
            </div>
        </>
    );
};

// -----------------------------------------------------------------------------
// Storybook Configuration
// -----------------------------------------------------------------------------

const meta: Meta = {
    title: "Foundation/Color Explorer",
    parameters: {
        layout: 'fullscreen',
        viewport: {
            defaultViewport: 'responsive'
        },
        docs: {
            description: {
                component: `
## 🎨 Color Explorer

Interactive exploration of the design system color palette with support for:
- Theme colors (Light, Dark, High Contrast)
- Primitive colors
- Search functionality
- Multiple copy formats (CSS Variable, Class Name, HEX, RGB, HSL, OKLCH)
- Color grouping and organization
                `
            },
            canvas: {
                style: {
                    width: '100%',
                    maxWidth: '100%'
                }
            }
        }
    }
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
    render: () => <ColorExplorer />,
};
