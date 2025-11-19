import React from "react";
import type { Meta, StoryObj } from "@storybook/react";

// -----------------------------------------------------------------------------
// Comprehensive Shadow Token Documentation
// -----------------------------------------------------------------------------
// This story enumerates theme shadow tokens and their intended usage. Tokens
// include single-layer primitives (e.g. --shadow-2xs) and multi-layer sets
// (--shadow-md-1 + --shadow-md-2) that combine for richer elevation. All values
// use OKLCH for perceptually uniform transparency control.

interface ShadowTokenInfo {
    name: string;
    value: string; // raw CSS value for documentation
    usage: string;
    layer?: number; // optional layer indicator for composite sets
}

const singleTokens: ShadowTokenInfo[] = [
    {
        name: "--shadow-2xs",
        value: "0 1px 0 0 oklch(42.992% 0.23059 265.610 / 0.051)",
        usage: "Micro elevation; subtle separation for dividers, input inset backgrounds."
    },
    {
        name: "--shadow-xs",
        value: "0 1px 2px 0 oklch(42.992% 0.23059 265.610 / 0.051)",
        usage: "Tiny cards, chips, tags; slight lift without strong blur."
    },
    {
        name: "--shadow-sm-1",
        value: "0 1px 3px 0 oklch(42.992% 0.23059 265.610 / 0.102)",
        usage: "Lower layer for small elevation (layer 1).",
        layer: 1
    },
    {
        name: "--shadow-sm-2",
        value: "0 1px 2px -1px oklch(42.992% 0.23059 265.610 / 0.102)",
        usage: "Upper tightening layer for small elevation (layer 2).",
        layer: 2
    },
    {
        name: "--shadow-md-1",
        value: "0 4px 6px -1px oklch(42.992% 0.23059 265.610 / 0.102)",
        usage: "Base spread for medium cards / popovers (layer 1).",
        layer: 1
    },
    {
        name: "--shadow-md-2",
        value: "0 2px 4px -2px oklch(42.992% 0.23059 265.610 / 0.102)",
        usage: "Detail sharpening layer for medium elevation (layer 2).",
        layer: 2
    },
    {
        name: "--shadow-lg-1",
        value: "0 10px 15px -3px oklch(42.992% 0.23059 265.610 / 0.102)",
        usage: "Wide soft layer for large surfaces / modals (layer 1).",
        layer: 1
    },
    {
        name: "--shadow-lg-2",
        value: "0 4px 6px -4px oklch(42.992% 0.23059 265.610 / 0.102)",
        usage: "Crisp inner layer improving perceived edge (layer 2).",
        layer: 2
    },
    {
        name: "--shadow-xl-1",
        value: "0 20px 25px -5px oklch(42.992% 0.23059 265.610 / 0.102)",
        usage: "Expansive layer for high elevation (dropdown stacks, panels).",
        layer: 1
    },
    {
        name: "--shadow-xl-2",
        value: "0 8px 10px -6px oklch(42.992% 0.23059 265.610 / 0.102)",
        usage: "Refinement layer for XL elevation (layer 2).",
        layer: 2
    },
    {
        name: "--shadow-2xl",
        value: "0 25px 50px -12px oklch(42.992% 0.23059 265.610 / 0.102)",
        usage: "Maximum depth / emphasis (interstitial modals, overlays)."
    },
    // Placeholder / neutral tokens (could represent 'no shadow' or ring layering states)
    {
        name: "--shadow-sm",
        value: "0 0 0 0 oklch(100% 0 0)",
        usage: "Neutral placeholder; use composite sm-1 + sm-2 for actual elevation."
    },
    {
        name: "--shadow-md",
        value: "0 0 0 0 oklch(100% 0 0)",
        usage: "Neutral placeholder; combine md-1 + md-2."
    },
    {
        name: "--shadow-lg",
        value: "0 0 0 0 oklch(100% 0 0)",
        usage: "Neutral placeholder; combine lg-1 + lg-2."
    },
    {
        name: "--shadow-xl",
        value: "0 0 0 0 oklch(100% 0 0)",
        usage: "Neutral placeholder; combine xl-1 + xl-2."
    }
];

// Composite groups for direct application convenience.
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

Shadow tokens express elevation using perceptually uniform OKLCH transparency.
Complex elevations use two layered shadows (\`*-1\` + \`*-2\`) to achieve a soft outer diffusion plus a tighter inner definition. Single-layer tokens cover micro + extreme cases.

### 🔢 Token Structure
| Pattern | Meaning |
|---------|---------|
| \`--shadow-md-1\` | Base spread layer (larger blur, lower opacity). |
| \`--shadow-md-2\` | Edge refinement layer (smaller blur, same opacity). |
| \`--shadow-2xs\` | Minimal single layer (hairline elevation). |
| \`--shadow-2xl\` | High emphasis layer (large blur + higher opacity). |

### 🧪 Composite Application
Apply with comma-separated values:
\`box-shadow: var(--shadow-md-1), var(--shadow-md-2);\`

Tailwind arbitrary value example:
\`shadow-[var(--shadow-md-1),_var(--shadow-md-2)]\`

### ✅ Usage Guidelines
| Elevation | Recommended Tokens | Typical Components |
|-----------|--------------------|--------------------|
| Micro | \`--shadow-2xs\` | Dividers, subtle raised backgrounds |
| Small | sm composite | Buttons, small cards, tooltips (low) |
| Medium | md composite | Standard cards, dropdowns, popovers |
| Large | lg composite | Panels, drawers, modal surfaces |
| X-Large | xl composite | Stacked floating panels |
| Max | \`--shadow-2xl\` | Full-screen overlays, blocking modals |

### 🎯 Design Notes
• OKLCH ensures consistent perceived softness across themes.
• Prefer lowering opacity before increasing blur for subtle transitions.
• Avoid mixing more than two layers—adds visual noise & performance cost.
• Combine with elevation motion (y-translation) for richer feedback.
• For dark mode, same tokens usually work; verify contrast & glow.

### ⚠️ Edge Cases
• Saturated backgrounds may require slight opacity reduction to avoid muddy edges.
• Dense data tables: prefer 2xs or xs to minimize cognitive load.
• High DPI displays exaggerate subtle shadows—test across devices.

Visual examples below show each composite and primitive token.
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
        {token.layer && <span className="inline-block text-[10px] px-1 py-0.5 rounded w-max font-mono" style={{
            background: 'var(--primary)',
            color: 'var(--primary-foreground)',
            border: '1px solid var(--primary-alt)'
        }}>Layer {token.layer}</span>}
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
            {/* Primitive tokens */}
            <section className="space-y-4 mb-4" aria-labelledby="primitive-heading">
                <h3 id="primitive-heading" className="text-base font-semibold">Primitive / Layer Tokens</h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
                    {singleTokens.map(t => <TokenCard key={t.name} token={t} />)}
                </div>
            </section>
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
