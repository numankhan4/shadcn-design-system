import React, { useState, useEffect, useMemo } from "react";
import type { Meta, StoryObj } from "@storybook/react";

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
    const [toast, setToast] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    // Load color data
    useEffect(() => {
        const loadColors = async () => {
            try {
                // Load theme colors
                const themeResponse = await fetch('/node_modules/@c4/design-tokens/dist/theme-variables.json');
                if (themeResponse.ok) {
                    const themeData = await themeResponse.json();
                    setThemeColors(themeData);
                }

                // Load primitive colors
                const primitiveResponse = await fetch('/node_modules/@c4/design-tokens/dist/primitives.json');
                if (primitiveResponse.ok) {
                    const primitiveData = await primitiveResponse.json();
                    setPrimitiveColors(primitiveData);
                }

                setLoading(false);
            } catch (error) {
                console.error('Error loading colors:', error);
                setLoading(false);
            }
        };

        loadColors();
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
    const copyToClipboard = (text: string, message?: string) => {
        navigator.clipboard.writeText(text).then(() => {
            setToast(message || `Copied: ${text}`);
            setTimeout(() => setToast(null), 2000);
        }).catch(err => {
            console.error('Failed to copy:', err);
        });
    };

    // Handle color card click
    const handleColorClick = (name: string, value: string | number, format: CopyFormat) => {
        let textToCopy: string;
        let message: string;
        
        switch (format) {
            case 'var':
                textToCopy = `var(${name})`;
                message = `✓ Copied CSS Variable: var(${name})`;
                break;
            case 'className':
                textToCopy = getClassName(name);
                message = `✓ Copied Class Name: ${textToCopy}`;
                break;
            case 'hex':
                textToCopy = convertColor(String(value), 'hex');
                message = `✓ Copied HEX: ${textToCopy}`;
                break;
            case 'rgb':
                textToCopy = convertColor(String(value), 'rgb');
                message = `✓ Copied RGB: ${textToCopy}`;
                break;
            case 'hsl':
                textToCopy = convertColor(String(value), 'hsl');
                message = `✓ Copied HSL: ${textToCopy}`;
                break;
            case 'oklch':
            default:
                textToCopy = String(value);
                message = `✓ Copied OKLCH: ${textToCopy}`;
        }
        copyToClipboard(textToCopy, message);
    };

    return (
        <>
            <style>{`
                .color-card-hover:hover .copy-indicator {
                    opacity: 1 !important;
                }
                @keyframes slideIn {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
            `}</style>
            <div style={{ minHeight: '100vh', width: '100vw', backgroundColor: '#f8fafc' }}>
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
                background: 'white',
                borderBottom: '1px solid #e2e8f0'
            }}>
                <button
                    onClick={() => setCurrentTab('theme')}
                    style={{
                        padding: '0.75rem 2rem',
                        border: '2px solid #e2e8f0',
                        background: currentTab === 'theme' ? '#1434cb' : 'white',
                        color: currentTab === 'theme' ? 'white' : '#64748b',
                        cursor: 'pointer',
                        borderRadius: '8px',
                        fontSize: '1rem',
                        fontWeight: 500,
                        transition: 'all 0.2s ease'
                    }}
                >
                    Theme Colors
                </button>
                <button
                    onClick={() => setCurrentTab('primitive')}
                    style={{
                        padding: '0.75rem 2rem',
                        border: '2px solid #e2e8f0',
                        background: currentTab === 'primitive' ? '#1434cb' : 'white',
                        color: currentTab === 'primitive' ? 'white' : '#64748b',
                        cursor: 'pointer',
                        borderRadius: '8px',
                        fontSize: '1rem',
                        fontWeight: 500,
                        transition: 'all 0.2s ease'
                    }}
                >
                    Primitive Colors
                </button>
            </div>

            {/* Controls */}
            <div style={{
                background: 'white',
                padding: '1.5rem',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
                position: 'sticky',
                top: 0,
                zIndex: 100,
                borderBottom: '1px solid #e2e8f0'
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
                    <div style={{ position: 'relative' }}>
                        <svg
                            style={{
                                position: 'absolute',
                                left: '0.75rem',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                color: '#64748b',
                                pointerEvents: 'none'
                            }}
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                        >
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.35-4.35" />
                        </svg>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search colors..."
                            style={{
                                width: '100%',
                                padding: '0.75rem 1rem 0.75rem 2.5rem',
                                border: '2px solid #e2e8f0',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                outline: 'none',
                                background: '#f8fafc'
                            }}
                        />
                    </div>

                    {/* Theme Selector (only for Theme tab) */}
                    {currentTab === 'theme' && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <label style={{ fontWeight: 500, color: '#64748b' }}>Theme:</label>
                            <select
                                value={currentTheme}
                                onChange={(e) => setCurrentTheme(e.target.value)}
                                style={{
                                    padding: '0.75rem 1rem',
                                    border: '2px solid #e2e8f0',
                                    borderRadius: '8px',
                                    fontSize: '1rem',
                                    background: 'white',
                                    cursor: 'pointer',
                                    outline: 'none'
                                }}
                            >
                                <option value="light">Light</option>
                                <option value="dark">Dark</option>
                                <option value="highContrast">High Contrast</option>
                                <option value="highContrastDark">High Contrast Dark</option>
                            </select>
                        </div>
                    )}
                </div>
            </div>

            {/* Stats */}
            <div style={{
                textAlign: 'center',
                padding: '1rem',
                background: 'white',
                fontSize: '1rem',
                color: '#64748b',
                borderBottom: '1px solid #e2e8f0'
            }}>
                {loading ? 'Loading colors...' : `Showing ${Object.keys(filteredColors).length} colors`}
            </div>

            {/* Main Content */}
            <main style={{ maxWidth: '1400px', margin: '2rem auto', padding: '0 1rem' }}>
                {loading ? (
                    <div style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>
                        Loading...
                    </div>
                ) : Object.keys(filteredColors).length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '4rem 2rem', color: '#64748b' }}>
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
                                            color: '#1e293b',
                                            whiteSpace: 'nowrap'
                                        }}>
                                            {title}
                                        </div>
                                        <div style={{
                                            flex: 1,
                                            height: '2px',
                                            background: 'linear-gradient(to right, #e2e8f0, transparent)'
                                        }} />
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <label style={{ fontSize: '0.875rem', color: '#64748b' }}>
                                                Copy as:
                                            </label>
                                            <select
                                                value={copyFormat}
                                                onChange={(e) => setCopyFormat(e.target.value as CopyFormat)}
                                                style={{
                                                    padding: '0.5rem 0.75rem',
                                                    border: '2px solid #e2e8f0',
                                                    borderRadius: '6px',
                                                    fontSize: '0.875rem',
                                                    background: 'white',
                                                    cursor: 'pointer',
                                                    outline: 'none'
                                                }}
                                            >
                                                <option value="var">CSS Variable</option>
                                                <option value="className">Class Name</option>
                                                <option value="hex">HEX</option>
                                                <option value="rgb">RGB</option>
                                                <option value="hsl">HSL</option>
                                                <option value="oklch">OKLCH</option>
                                            </select>
                                        </div>
                                    </div>

                                    {/* Color Cards */}
                                    {group.map(([name, value]) => (
                                        <div
                                            key={name}
                                            className="color-card-hover"
                                            onClick={() => handleColorClick(name, value, copyFormat)}
                                            style={{
                                                background: 'white',
                                                border: '2px solid #e2e8f0',
                                                borderRadius: '12px',
                                                overflow: 'hidden',
                                                cursor: 'pointer',
                                                transition: 'all 0.2s ease',
                                                position: 'relative'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.borderColor = '#1434cb';
                                                e.currentTarget.style.transform = 'translateY(-2px)';
                                                e.currentTarget.style.boxShadow = '0 8px 20px rgba(20, 52, 203, 0.15)';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.borderColor = '#e2e8f0';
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
                                                    color: '#1e293b',
                                                    marginBottom: '0.5rem',
                                                    wordBreak: 'break-word'
                                                }}>
                                                    {name.replace(/^--/, '')}
                                                </div>
                                                <div style={{
                                                    fontFamily: "'Courier New', monospace",
                                                    fontSize: '0.75rem',
                                                    color: '#64748b',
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
                    bottom: '2rem',
                    right: '2rem',
                    background: '#1434cb',
                    color: 'white',
                    padding: '1rem 1.5rem',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(20, 52, 203, 0.3)',
                    zIndex: 2000,
                    animation: 'slideIn 0.3s ease'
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
