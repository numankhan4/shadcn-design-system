import React from "react";
import type { Meta, StoryObj } from "@storybook/react";

// -----------------------------------------------------------------------------
// Comprehensive Shadow Token Documentation
// -----------------------------------------------------------------------------
// This story enumerates ALL theme shadow tokens including:
// - Base elevation tokens (2xs, xs, sm-1/2, md-1/2, lg-1/2, xl-1/2, 2xl)
// - Semantic shadow categories (default, primary, secondary, accent, info, success, warning, error)
// - Custom shadow utilities
// All values use OKLCH for perceptually uniform transparency control.

interface ShadowTokenInfo {
    name: string;
    value: string;
    usage: string;
    category?: string;
}

// Base elevation tokens - these are the foundation layer tokens
const baseTokens: ShadowTokenInfo[] = [
    {
        name: "--shadow-2xs",
        value: "0 1px 0 0 oklch(42.992% 0.23059 265.610 / 0.051)",
        usage: "Micro elevation; subtle separation for dividers, input inset backgrounds.",
        category: "base"
    },
    {
        name: "--shadow-xs",
        value: "0 1px 2px 0 oklch(42.992% 0.23059 265.610 / 0.051)",
        usage: "Tiny cards, chips, tags; slight lift without strong blur.",
        category: "base"
    },
    {
        name: "--shadow-sm-1",
        value: "0 1px 3px 0 oklch(42.992% 0.23059 265.610 / 0.102)",
        usage: "Lower layer for small elevation (layer 1).",
        category: "base"
    },
    {
        name: "--shadow-sm-2",
        value: "0 1px 2px -1px oklch(42.992% 0.23059 265.610 / 0.102)",
        usage: "Upper tightening layer for small elevation (layer 2).",
        category: "base"
    },
    {
        name: "--shadow-md-1",
        value: "0 4px 6px -1px oklch(42.992% 0.23059 265.610 / 0.102)",
        usage: "Base spread for medium cards / popovers (layer 1).",
        category: "base"
    },
    {
        name: "--shadow-md-2",
        value: "0 2px 4px -2px oklch(42.992% 0.23059 265.610 / 0.102)",
        usage: "Detail sharpening layer for medium elevation (layer 2).",
        category: "base"
    },
    {
        name: "--shadow-lg-1",
        value: "0 10px 15px -3px oklch(42.992% 0.23059 265.610 / 0.102)",
        usage: "Wide soft layer for large surfaces / modals (layer 1).",
        category: "base"
    },
    {
        name: "--shadow-lg-2",
        value: "0 4px 6px -4px oklch(42.992% 0.23059 265.610 / 0.102)",
        usage: "Crisp inner layer improving perceived edge (layer 2).",
        category: "base"
    },
    {
        name: "--shadow-xl-1",
        value: "0 20px 25px -5px oklch(42.992% 0.23059 265.610 / 0.102)",
        usage: "Expansive layer for high elevation (dropdown stacks, panels).",
        category: "base"
    },
    {
        name: "--shadow-xl-2",
        value: "0 8px 10px -6px oklch(42.992% 0.23059 265.610 / 0.102)",
        usage: "Refinement layer for XL elevation (layer 2).",
        category: "base"
    },
    {
        name: "--shadow-2xl",
        value: "0 25px 50px -12px oklch(42.992% 0.23059 265.610 / 0.102)",
        usage: "Maximum depth / emphasis (interstitial modals, overlays).",
        category: "base"
    }
];

// Semantic shadow tokens - organized by category
const semanticTokens: Record<string, ShadowTokenInfo[]> = {
    custom: [
        {
            name: "--shadow-custom-sm-custom",
            value: "0px 1px 2px -1px oklch(90.227% 0.04921 250.249 / 0.600), 0px 1px 3px 0px oklch(90.227% 0.04921 250.249)",
            usage: "Custom multi-layer shadow with muted color; specialized use cases.",
            category: "custom"
        },
        {
            name: "--custom-shadow",
            value: "oklch(0.000% 0.00000 0 / 0.102)",
            usage: "Utility shadow color using pure black; for specialized shadow effects.",
            category: "custom"
        }
    ],
    default: [
        {
            name: "--shadow-default-2xs",
            value: "0px 1px 0px 0px oklch(42.992% 0.23059 265.610 / 0.100)",
            usage: "Default micro elevation for minimal separation.",
            category: "default"
        },
        {
            name: "--shadow-default-xs",
            value: "0px 1px 2px 0px oklch(42.992% 0.23059 265.610 / 0.050)",
            usage: "Default tiny shadow for small UI elements.",
            category: "default"
        },
        {
            name: "--shadow-default-sm",
            value: "0px 1px 2px -1px oklch(42.992% 0.23059 265.610 / 0.100), 0px 1px 3px 0px oklch(42.992% 0.23059 265.610 / 0.100)",
            usage: "Default small elevation for buttons, chips.",
            category: "default"
        },
        {
            name: "--shadow-default-md",
            value: "0px 2px 4px -2px oklch(42.992% 0.23059 265.610 / 0.100), 0px 4px 6px -1px oklch(42.992% 0.23059 265.610 / 0.100)",
            usage: "Default medium elevation for cards, dropdowns.",
            category: "default"
        },
        {
            name: "--shadow-default-lg",
            value: "0px 4px 6px -4px oklch(42.992% 0.23059 265.610 / 0.100), 0px 10px 15px -3px oklch(42.992% 0.23059 265.610 / 0.100)",
            usage: "Default large elevation for modals, panels.",
            category: "default"
        },
        {
            name: "--shadow-default-xl",
            value: "0px 8px 10px -6px oklch(42.992% 0.23059 265.610 / 0.100), 0px 20px 25px -5px oklch(42.992% 0.23059 265.610 / 0.100)",
            usage: "Default extra-large elevation for high-z surfaces.",
            category: "default"
        },
        {
            name: "--shadow-default-2xl",
            value: "0px 25px 50px -12px oklch(42.992% 0.23059 265.610 / 0.100)",
            usage: "Default maximum elevation for overlays.",
            category: "default"
        }
    ],
    primary: [
        {
            name: "--shadow-primary-2xs",
            value: "0px 1px 0px 0px oklch(42.992% 0.23059 265.610 / 0.100)",
            usage: "Primary branded micro shadow.",
            category: "primary"
        },
        {
            name: "--shadow-primary-xs",
            value: "0px 1px 2px 0px oklch(42.992% 0.23059 265.610 / 0.050)",
            usage: "Primary branded tiny shadow.",
            category: "primary"
        },
        {
            name: "--shadow-primary-sm",
            value: "0px 1px 2px -1px oklch(42.992% 0.23059 265.610 / 0.100)",
            usage: "Primary branded small shadow for CTA buttons.",
            category: "primary"
        },
        {
            name: "--shadow-primary-md",
            value: "0px 2px 4px -2px oklch(42.992% 0.23059 265.610 / 0.100), 0px 4px 6px -1px oklch(42.992% 0.23059 265.610 / 0.100)",
            usage: "Primary branded medium shadow for featured cards.",
            category: "primary"
        },
        {
            name: "--shadow-primary-lg",
            value: "0px 4px 6px -4px oklch(42.992% 0.23059 265.610 / 0.100), 0px 10px 15px -3px oklch(42.992% 0.23059 265.610 / 0.100)",
            usage: "Primary branded large shadow for hero sections.",
            category: "primary"
        },
        {
            name: "--shadow-primary-xl",
            value: "0px 8px 10px -6px oklch(42.992% 0.23059 265.610 / 0.100), 0px 20px 25px -5px oklch(42.992% 0.23059 265.610 / 0.100)",
            usage: "Primary branded XL shadow for key interactions.",
            category: "primary"
        },
        {
            name: "--shadow-primary-2xl",
            value: "0px 25px 50px -12px oklch(42.992% 0.23059 265.610 / 0.100)",
            usage: "Primary branded maximum shadow for modal overlays.",
            category: "primary"
        }
    ],
    secondary: [
        {
            name: "--shadow-secondary-2xs",
            value: "0px 1px 0px 0px oklch(0.000% 0.00000 0 / 0.200)",
            usage: "Secondary neutral micro shadow.",
            category: "secondary"
        },
        {
            name: "--shadow-secondary-xs",
            value: "0px 1px 2px 0px oklch(0.000% 0.00000 0 / 0.200)",
            usage: "Secondary neutral tiny shadow.",
            category: "secondary"
        },
        {
            name: "--shadow-secondary-sm",
            value: "0px 1px 2px -1px oklch(0.000% 0.00000 0 / 0.200), 0px 1px 3px 0px oklch(0.000% 0.00000 0 / 0.200)",
            usage: "Secondary neutral small shadow.",
            category: "secondary"
        },
        {
            name: "--shadow-secondary-md",
            value: "0px 2px 4px -2px oklch(0.000% 0.00000 0 / 0.200), 0px 4px 6px -1px oklch(0.000% 0.00000 0 / 0.200)",
            usage: "Secondary neutral medium shadow.",
            category: "secondary"
        },
        {
            name: "--shadow-secondary-lg",
            value: "0px 4px 6px -4px oklch(0.000% 0.00000 0 / 0.200), 0px 10px 15px -3px oklch(0.000% 0.00000 0 / 0.200)",
            usage: "Secondary neutral large shadow.",
            category: "secondary"
        },
        {
            name: "--shadow-secondary-xl",
            value: "0px 8px 10px -6px oklch(0.000% 0.00000 0 / 0.200), 0px 20px 25px -5px oklch(0.000% 0.00000 0 / 0.200)",
            usage: "Secondary neutral XL shadow.",
            category: "secondary"
        },
        {
            name: "--shadow-secondary-2xl",
            value: "0px 25px 50px -12px oklch(0.000% 0.00000 0 / 0.200)",
            usage: "Secondary neutral maximum shadow.",
            category: "secondary"
        }
    ],
    accent: [
        {
            name: "--shadow-accent-2xs",
            value: "0px 1px 0px 0px oklch(42.992% 0.23059 265.610 / 0.100)",
            usage: "Accent highlight micro shadow.",
            category: "accent"
        },
        {
            name: "--shadow-accent-xs",
            value: "0px 1px 2px 0px oklch(42.992% 0.23059 265.610 / 0.100)",
            usage: "Accent highlight tiny shadow.",
            category: "accent"
        },
        {
            name: "--shadow-accent-sm",
            value: "0px 1px 2px -1px oklch(42.992% 0.23059 265.610 / 0.100), 0px 1px 3px 0px oklch(42.992% 0.23059 265.610 / 0.100)",
            usage: "Accent highlight small shadow for badges.",
            category: "accent"
        },
        {
            name: "--shadow-accent-md",
            value: "0px 2px 4px -2px oklch(42.992% 0.23059 265.610 / 0.100), 0px 4px 6px -1px oklch(42.992% 0.23059 265.610 / 0.100)",
            usage: "Accent highlight medium shadow.",
            category: "accent"
        },
        {
            name: "--shadow-accent-lg",
            value: "0px 4px 6px -4px oklch(42.992% 0.23059 265.610 / 0.100), 0px 10px 15px -3px oklch(42.992% 0.23059 265.610 / 0.100)",
            usage: "Accent highlight large shadow.",
            category: "accent"
        },
        {
            name: "--shadow-accent-xl",
            value: "0px 8px 10px -6px oklch(42.992% 0.23059 265.610 / 0.100), 0px 20px 25px -5px oklch(42.992% 0.23059 265.610 / 0.100)",
            usage: "Accent highlight XL shadow.",
            category: "accent"
        },
        {
            name: "--shadow-accent-2xl",
            value: "0px 25px 50px -12px oklch(42.992% 0.23059 265.610 / 0.100)",
            usage: "Accent highlight maximum shadow.",
            category: "accent"
        }
    ],
    info: [
        {
            name: "--shadow-info-2xs",
            value: "0px 1px 0px 0px oklch(59.869% 0.12602 235.491 / 0.200)",
            usage: "Info state micro shadow (blue).",
            category: "info"
        },
        {
            name: "--shadow-info-xs",
            value: "0px 1px 2px 0px oklch(59.869% 0.12602 235.491 / 0.200)",
            usage: "Info state tiny shadow.",
            category: "info"
        },
        {
            name: "--shadow-info-sm",
            value: "0px 1px 2px -1px oklch(59.869% 0.12602 235.491 / 0.200), 0px 1px 3px 0px oklch(59.869% 0.12602 235.491 / 0.200)",
            usage: "Info state small shadow for notifications.",
            category: "info"
        },
        {
            name: "--shadow-info-md",
            value: "0px 2px 4px -2px oklch(59.869% 0.12602 235.491 / 0.200), 0px 4px 6px -1px oklch(59.869% 0.12602 235.491 / 0.200)",
            usage: "Info state medium shadow.",
            category: "info"
        },
        {
            name: "--shadow-info-lg",
            value: "0px 4px 6px -4px oklch(59.869% 0.12602 235.491 / 0.200), 0px 10px 15px -3px oklch(59.869% 0.12602 235.491 / 0.200)",
            usage: "Info state large shadow.",
            category: "info"
        },
        {
            name: "--shadow-info-xl",
            value: "0px 8px 10px -6px oklch(59.869% 0.12602 235.491 / 0.200), 0px 20px 25px -5px oklch(59.869% 0.12602 235.491 / 0.200)",
            usage: "Info state XL shadow.",
            category: "info"
        },
        {
            name: "--shadow-info-2xl",
            value: "0px 25px 50px -12px oklch(59.869% 0.12602 235.491 / 0.200)",
            usage: "Info state maximum shadow.",
            category: "info"
        }
    ],
    success: [
        {
            name: "--shadow-success-2xs",
            value: "0px 1px 0px 0px oklch(59.438% 0.16178 147.123 / 0.200)",
            usage: "Success state micro shadow (green).",
            category: "success"
        },
        {
            name: "--shadow-success-xs",
            value: "0px 1px 2px 0px oklch(59.438% 0.16178 147.123 / 0.200)",
            usage: "Success state tiny shadow.",
            category: "success"
        },
        {
            name: "--shadow-success-sm",
            value: "0px 1px 2px -1px oklch(59.438% 0.16178 147.123 / 0.200), 0px 1px 3px 0px oklch(59.438% 0.16178 147.123 / 0.200)",
            usage: "Success state small shadow for confirmations.",
            category: "success"
        },
        {
            name: "--shadow-success-md",
            value: "0px 2px 4px -2px oklch(59.438% 0.16178 147.123 / 0.200), 0px 4px 6px -1px oklch(59.438% 0.16178 147.123 / 0.200)",
            usage: "Success state medium shadow.",
            category: "success"
        },
        {
            name: "--shadow-success-lg",
            value: "0px 4px 6px -4px oklch(59.438% 0.16178 147.123 / 0.200), 0px 10px 15px -3px oklch(59.438% 0.16178 147.123 / 0.200)",
            usage: "Success state large shadow.",
            category: "success"
        },
        {
            name: "--shadow-success-xl",
            value: "0px 8px 10px -6px oklch(59.438% 0.16178 147.123 / 0.200), 0px 20px 25px -5px oklch(59.438% 0.16178 147.123 / 0.200)",
            usage: "Success state XL shadow.",
            category: "success"
        },
        {
            name: "--shadow-success-2xl",
            value: "0px 25px 50px -12px oklch(59.438% 0.16178 147.123 / 0.200)",
            usage: "Success state maximum shadow.",
            category: "success"
        }
    ],
    warning: [
        {
            name: "--shadow-warning-2xs",
            value: "0px 1px 0px 0px oklch(71.755% 0.18300 52.629 / 0.200)",
            usage: "Warning state micro shadow (orange/yellow).",
            category: "warning"
        },
        {
            name: "--shadow-warning-xs",
            value: "0px 1px 2px 0px oklch(71.755% 0.18300 52.629 / 0.200)",
            usage: "Warning state tiny shadow.",
            category: "warning"
        },
        {
            name: "--shadow-warning-sm",
            value: "0px 1px 2px -1px oklch(71.755% 0.18300 52.629 / 0.200), 0px 1px 3px 0px oklch(71.755% 0.18300 52.629 / 0.200)",
            usage: "Warning state small shadow for alerts.",
            category: "warning"
        },
        {
            name: "--shadow-warning-md",
            value: "0px 2px 4px -2px oklch(71.755% 0.18300 52.629 / 0.200), 0px 4px 6px -1px oklch(71.755% 0.18300 52.629 / 0.200)",
            usage: "Warning state medium shadow.",
            category: "warning"
        },
        {
            name: "--shadow-warning-lg",
            value: "0px 4px 6px -4px oklch(71.755% 0.18300 52.629 / 0.200), 0px 10px 15px -3px oklch(71.755% 0.18300 52.629 / 0.200)",
            usage: "Warning state large shadow.",
            category: "warning"
        },
        {
            name: "--shadow-warning-xl",
            value: "0px 8px 10px -6px oklch(71.755% 0.18300 52.629 / 0.200), 0px 20px 25px -5px oklch(71.755% 0.18300 52.629 / 0.200)",
            usage: "Warning state XL shadow.",
            category: "warning"
        },
        {
            name: "--shadow-warning-2xl",
            value: "0px 25px 50px -12px oklch(71.755% 0.18300 52.629 / 0.200)",
            usage: "Warning state maximum shadow.",
            category: "warning"
        }
    ],
    error: [
        {
            name: "--shadow-error-2xs",
            value: "0px 1px 0px 0px oklch(53.799% 0.20821 21.681 / 0.200)",
            usage: "Error state micro shadow (red).",
            category: "error"
        },
        {
            name: "--shadow-error-xs",
            value: "0px 1px 2px 0px oklch(53.799% 0.20821 21.681 / 0.200)",
            usage: "Error state tiny shadow.",
            category: "error"
        },
        {
            name: "--shadow-error-sm",
            value: "0px 1px 2px -1px oklch(53.799% 0.20821 21.681 / 0.200), 0px 1px 3px 0px oklch(53.799% 0.20821 21.681 / 0.200)",
            usage: "Error state small shadow for validation errors.",
            category: "error"
        },
        {
            name: "--shadow-error-md",
            value: "0px 2px 4px -2px oklch(53.799% 0.20821 21.681 / 0.200), 0px 4px 6px -1px oklch(53.799% 0.20821 21.681 / 0.200)",
            usage: "Error state medium shadow.",
            category: "error"
        },
        {
            name: "--shadow-error-lg",
            value: "0px 4px 6px -4px oklch(53.799% 0.20821 21.681 / 0.200), 0px 10px 15px -3px oklch(53.799% 0.20821 21.681 / 0.200)",
            usage: "Error state large shadow.",
            category: "error"
        },
        {
            name: "--shadow-error-xl",
            value: "0px 8px 10px -6px oklch(53.799% 0.20821 21.681 / 0.200), 0px 20px 25px -5px oklch(53.799% 0.20821 21.681 / 0.200)",
            usage: "Error state XL shadow.",
            category: "error"
        },
        {
            name: "--shadow-error-2xl",
            value: "0px 25px 50px -12px oklch(53.799% 0.20821 21.681 / 0.200)",
            usage: "Error state maximum shadow.",
            category: "error"
        }
    ]
};

// Composite groups for direct application convenience
const compositeGroups = [
    {
        id: "sm",
        label: "Shadow SM (Composite)",
        layers: ["var(--shadow-sm-1)", "var(--shadow-sm-2)"],
        usage: "Buttons, small cards, hover states."
    },
    {
        id: "md",
        label: "Shadow MD (Composite)",
        layers: ["var(--shadow-md-1)", "var(--shadow-md-2)"],
        usage: "Primary cards, popovers, dropdown menus."
    },
    {
        id: "lg",
        label: "Shadow LG (Composite)",
        layers: ["var(--shadow-lg-1)", "var(--shadow-lg-2)"],
        usage: "Dialogs, raised panels, feature callouts."
    },
    {
        id: "xl",
        label: "Shadow XL (Composite)",
        layers: ["var(--shadow-xl-1)", "var(--shadow-xl-2)"],
        usage: "High elevation surfaces layered above primary content."
    },
    {
        id: "2xl",
        label: "Shadow 2XL (Single)",
        layers: ["var(--shadow-2xl)"],
        usage: "Full-screen modals, transient overlays needing strong depth."
    }
];

// Flatten all semantic tokens for rendering
const allSemanticTokens = Object.values(semanticTokens).flat();

const meta: Meta = {
    title: "Foundation/Shadows",
    parameters: {
        layout: 'fullscreen',
        viewport: {
            defaultViewport: 'responsive'
        },
        docs: {
            description: {
                component: `
## 🌑 Shadow & Elevation System

Comprehensive shadow token system with **71 shadow variables** organized into base elevation layers and semantic categories. All values use OKLCH for perceptually uniform transparency control across light and dark themes.

### 📦 Shadow Categories

#### **Base Elevation Tokens** (11 tokens)
Foundation shadows using primary brand color:
- \`--shadow-2xs\`, \`--shadow-xs\` - Micro/tiny elevations
- \`--shadow-sm-1\`, \`--shadow-sm-2\` - Small composite layers
- \`--shadow-md-1\`, \`--shadow-md-2\` - Medium composite layers
- \`--shadow-lg-1\`, \`--shadow-lg-2\` - Large composite layers
- \`--shadow-xl-1\`, \`--shadow-xl-2\` - Extra-large composite layers
- \`--shadow-2xl\` - Maximum elevation

#### **Semantic Shadow Sets** (7 categories × 7 sizes = 49 tokens)
Each category includes: 2xs, xs, sm, md, lg, xl, 2xl sizes

| Category | Color | Usage |
|----------|-------|-------|
| **default** | Primary blue | Standard elevation for most UI elements |
| **primary** | Primary blue | Branded shadows for CTAs and key interactions |
| **secondary** | Pure black | Neutral shadows with higher opacity |
| **accent** | Primary blue | Highlight and emphasis shadows |
| **info** | Info blue | Informational content shadows |
| **success** | Success green | Confirmation and success state shadows |
| **warning** | Warning orange | Alert and warning state shadows |
| **error** | Error red | Error and validation shadows |

#### **Custom Utilities** (2 tokens)
- \`--shadow-custom-sm-custom\` - Multi-layer muted shadow
- \`--custom-shadow\` - Pure black utility color

### 🔢 Token Naming Convention
\`--shadow-{category}-{size}\`

Examples:
- \`--shadow-default-md\` - Default medium shadow
- \`--shadow-primary-xl\` - Primary extra-large shadow
- \`--shadow-error-sm\` - Error small shadow

### 🧪 Composite Application
Apply multi-layer shadows with comma-separated values:

\`\`\`css
/* CSS */
box-shadow: var(--shadow-md-1), var(--shadow-md-2);

/* Tailwind */
shadow-[var(--shadow-md-1),_var(--shadow-md-2)]
\`\`\`

### ✅ Usage Guidelines

| Elevation | Base Tokens | Semantic Alternative |
|-----------|-------------|---------------------|
| Micro | \`--shadow-2xs\` | \`--shadow-default-2xs\` |
| Tiny | \`--shadow-xs\` | \`--shadow-default-xs\` |
| Small | sm-1 + sm-2 | \`--shadow-default-sm\` |
| Medium | md-1 + md-2 | \`--shadow-default-md\` |
| Large | lg-1 + lg-2 | \`--shadow-default-lg\` |
| X-Large | xl-1 + xl-2 | \`--shadow-default-xl\` |
| Maximum | \`--shadow-2xl\` | \`--shadow-default-2xl\` |

**State-based shadows:**
- Use \`--shadow-success-*\` for confirmation dialogs
- Use \`--shadow-error-*\` for error modals and validation
- Use \`--shadow-warning-*\` for alert banners
- Use \`--shadow-info-*\` for informational popovers

### 🎯 Design Principles
• **OKLCH color space** - Perceptually uniform transparency across themes
• **Multi-layer compositing** - Combine *-1 (soft) + *-2 (crisp) for depth
• **Semantic consistency** - Match shadow category to component state
• **Performance** - Limit to 2 layers maximum per element
• **Accessibility** - Verify contrast in dark mode and high contrast themes

### 💡 Best Practices
✅ **DO:**
- Use semantic shadows that match component intent (error shadow for error states)
- Combine base layers (*-1 + *-2) for richer elevation
- Test shadows across light/dark/high-contrast themes
- Use lighter elevations (2xs, xs) for dense UIs

❌ **DON'T:**
- Mix more than 2 shadow layers per element
- Use error shadows on success states (maintain semantic meaning)
- Over-elevate content - reserve 2xl for modal overlays only
- Ignore dark mode appearance - verify glow effects

### ⚠️ Edge Cases & Considerations
- **High DPI displays** - Shadows appear more pronounced; test on retina
- **Saturated backgrounds** - May need opacity adjustment for clarity
- **Dense data tables** - Prefer minimal shadows (2xs) to reduce visual noise
- **Dark mode** - Same tokens work but verify no unwanted glow
- **Accessibility** - Shadows alone shouldn't convey critical information

Visual examples below showcase all 71 shadow tokens organized by category.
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

const TokenCard: React.FC<{ token: ShadowTokenInfo }> = ({ token }) => (
    <div
        className="rounded-lg p-3 flex flex-col gap-2 text-xs border"
        style={{
            boxShadow: token.name.startsWith("--shadow-") ? `var(${token.name})` : undefined,
            background: 'var(--primary-alt)',
            borderColor: 'var(--custom-border-alt)',
            color: 'var(--popover-foreground)'
        }}
    >
        <div className="font-medium">{token.name}</div>
        <div className="font-mono text-[10px] break-all" style={{ opacity: 0.85 }}>{token.value}</div>
        <div style={{ opacity: 0.9 }}>{token.usage}</div>
        {token.category && <span className="inline-block text-[10px] px-1 py-0.5 rounded w-max font-mono" style={{
            background: 'var(--primary)',
            color: 'var(--primary-foreground)',
            border: '1px solid var(--primary-alt)'
        }}>{token.category}</span>}
    </div>
);

const CompositeCard: React.FC<{ group: { id: string; label: string; layers: string[]; usage: string } }> = ({ group }) => (
    <div
        className="rounded-lg p-4 flex flex-col gap-2 text-xs border"
        style={{
            boxShadow: group.layers.join(", "),
            background: 'var(--primary-alt)',
            borderColor: 'var(--custom-border-alt)',
            color: 'var(--popover-foreground)'
        }}
    >
        <div className="font-medium">{group.label}</div>
        <div className="font-mono text-[10px] break-all" style={{ opacity: 0.85 }}>{group.layers.join(", ")}</div>
        <div style={{ opacity: 0.9 }}>{group.usage}</div>
        <div className="text-[10px]" style={{ opacity: 0.7 }}>Elevation layers: {group.layers.length}</div>
    </div>
);

export const ShadowShowcase: Story = {
    name: "Shadow Tokens",
    render: () => (
        <div className="space-y-16 p-4">
            {/* Composite elevation examples */}
            <section className="space-y-4 mb-4" aria-labelledby="composite-heading">
                <h3 id="composite-heading" className="text-base font-semibold">Composite Elevations</h3>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                    {compositeGroups.map(c => <CompositeCard key={c.id} group={c} />)}
                </div>
            </section>
            {/* Base elevation tokens */}
            <section className="space-y-4 mb-4" aria-labelledby="base-heading">
                <h3 id="base-heading" className="text-base font-semibold">Base Elevation Tokens</h3>
                <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Foundation shadow layers using primary color for consistent elevation.</p>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
                    {baseTokens.map(t => <TokenCard key={t.name} token={t} />)}
                </div>
            </section>
            {/* Semantic shadow tokens by category */}
            {Object.entries(semanticTokens).map(([category, tokens]) => (
                <section key={category} className="space-y-4 mb-4" aria-labelledby={`${category}-heading`}>
                    <h3 id={`${category}-heading`} className="text-base font-semibold capitalize">{category} Shadows</h3>
                    <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                        {category === 'custom' && 'Custom utility shadows for specialized use cases.'}
                        {category === 'default' && 'Default elevation shadows using primary brand color.'}
                        {category === 'primary' && 'Primary branded shadows for key UI elements and CTAs.'}
                        {category === 'secondary' && 'Secondary neutral shadows using pure black with higher opacity.'}
                        {category === 'accent' && 'Accent shadows for highlighting and emphasis.'}
                        {category === 'info' && 'Info state shadows with blue tint for informational content.'}
                        {category === 'success' && 'Success state shadows with green tint for confirmations.'}
                        {category === 'warning' && 'Warning state shadows with orange/yellow tint for alerts.'}
                        {category === 'error' && 'Error state shadows with red tint for validation errors.'}
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
                        {tokens.map((t: ShadowTokenInfo) => <TokenCard key={t.name} token={t} />)}
                    </div>
                </section>
            ))}
            {/* Visual comparison strip */}
            <section className="space-y-4 mb-4" aria-labelledby="comparison-heading">
                <h3 id="comparison-heading" className="text-base font-semibold">Relative Elevation Strip</h3>
                    <p className="text-xs" style={{ color: 'var(--primary)' }}>Each elevation tile flexes equally to occupy the full row. On very small screens tiles will wrap while still distributing space evenly.</p>
                    <div className="flex flex-wrap gap-4">
                        {[
                            { label: "2xs", value: "var(--shadow-2xs)" },
                            { label: "xs", value: "var(--shadow-xs)" },
                            { label: "sm", value: "var(--shadow-sm-1), var(--shadow-sm-2)" },
                            { label: "md", value: "var(--shadow-md-1), var(--shadow-md-2)" },
                            { label: "lg", value: "var(--shadow-lg-1), var(--shadow-lg-2)" },
                            { label: "xl", value: "var(--shadow-xl-1), var(--shadow-xl-2)" },
                            { label: "2xl", value: "var(--shadow-2xl)" }
                        ].map(item => (
                            <div
                                key={item.label}
                                className="flex-1 min-w-[120px] h-24 rounded-md border flex flex-col items-center justify-center text-xs"
                                style={{
                                    boxShadow: item.value,
                                    background: 'var(--primary-alt)',
                                    borderColor: 'var(--custom-border-alt)',
                                    color: 'var(--popover-foreground)'
                                }}
                            >
                                <span className="font-medium">{item.label}</span>
                                <span className="text-[10px] font-mono" style={{ opacity: 0.7 }}>{item.value.replace(/var\(|\)/g, "")}</span>
                            </div>
                        ))}
                    </div>
            </section>
            {/* Implementation guidance code samples */}
            <section className="space-y-3" aria-labelledby="code-heading">
                <h3 id="code-heading" className="text-base font-semibold">Implementation Examples</h3>
                <pre className="p-4 rounded-md text-[12px] overflow-auto font-mono" style={{
                    background: 'var(--primary-alt)',
                    color: 'var(--popover-foreground)',
                    border: '1px solid var(--custom-border-alt)',
                    boxShadow: 'var(--shadow-sm-1), var(--shadow-sm-2)'
                }}><code>{`/* Composite medium elevation */
.card-medium {
    box-shadow: var(--shadow-md-1), var(--shadow-md-2);
}

/* Arbitrary Tailwind class example */
<div class="shadow-[var(--shadow-lg-1),_var(--shadow-lg-2)]">...</div>

/* Fallback strategy: if token not present, degrade gracefully */
.card-fallback {
    box-shadow: var(--shadow-md-1, 0 4px 6px -1px rgba(0,0,0,0.10)), var(--shadow-md-2, 0 2px 4px -2px rgba(0,0,0,0.10));
}`}</code></pre>
            </section>
        </div>
    )
};
