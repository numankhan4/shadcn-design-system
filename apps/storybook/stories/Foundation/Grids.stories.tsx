import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

// -----------------------------------------------------------------------------
// Tailwind v4 Grid System Documentation Story
// -----------------------------------------------------------------------------
// This story provides an exhaustive overview of the design system grid across
// breakpoints, mapping Figma layout specs (columns / gutter / margins / width)
// to Tailwind utility implementations. Each example renders a bordered
// container with visual column blocks to highlight:
//   • Container Width (outer dashed border)
//   • Margins / Side Offsets (horizontal padding area tinted)
//   • Gutters (grid gap between columns)
// Columns are represented by equal-width cells. For ≥1920px you can optionally
// switch to 16 columns; we show the default 12.

interface BreakpointSpec {
    id: string;
    label: string;
    range: string;
    columns: number | string;
    gutterPx: number;
    marginPx: number;
    containerWidth: string;
    tailwind: string;
    breakpointNote?: string;
}

const specs: BreakpointSpec[] = [
    {
        id: "mobile",
        label: "375 Mobile",
        range: "≤ 767px",
        columns: 4,
        gutterPx: 16,
        marginPx: 16,
        containerWidth: "Fluid (100%) / Max content ~343px",
        tailwind: "max-w-[343px] grid-cols-4 gap-4 p-4",
        breakpointNote: "Use small gutters + full-width sections where appropriate."
    },
    {
        id: "tablet",
        label: "768 – 1023 Tablet",
        range: "768px – 1023px",
        columns: 8,
        gutterPx: 24,
        marginPx: 24,
        containerWidth: "720px",
        tailwind: "max-w-[720px] grid-cols-4 md:grid-cols-8 gap-6 p-6",
        breakpointNote: "Moderate gutters for denser tablet layouts."
    },
    {
        id: "desktop-standard",
        label: "1024 – 1365 Desktop",
        range: "1024px – 1365px",
        columns: 12,
        gutterPx: 24,
        marginPx: 32,
        containerWidth: "960px",
        tailwind: "max-w-[960px] grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-6 p-8",
        breakpointNote: "Standard desktop grid size; balanced density."
    },
    {
        id: "desktop-large-a",
        label: "1366 – 1439 Desktop",
        range: "1366px – 1439px",
        columns: 12,
        gutterPx: 32,
        marginPx: 48,
        containerWidth: "1200px",
        tailwind: "max-w-[1200px] grid-cols-4 md:grid-cols-8 lg:grid-cols-12 xl:grid-cols-12 gap-8 p-8",
        breakpointNote: "Increase side margin + larger visual breathing room."
    },
    {
        id: "desktop-large-b",
        label: "1440 – 1919 Desktop",
        range: "1440px – 1919px",
        columns: 12,
        gutterPx: 32,
        marginPx: 80,
        containerWidth: "1280px",
        tailwind: "max-w-[1280px] grid-cols-4 md:grid-cols-8 lg:grid-cols-12 2xl:grid-cols-12 gap-8 p-8",
        breakpointNote: "Full HD layout; generous side margins for focus."
    },
    {
        id: "desktop-ultra",
        label: "≥ 1920 Desktop",
        range: "≥ 1920px",
        columns: "12 (or 16 optional)",
        gutterPx: 40,
        marginPx: 120,
        containerWidth: "1440px or 1600px",
        tailwind: "max-w-[1440px] grid-cols-4 md:grid-cols-8 lg:grid-cols-12 3xl:grid-cols-12 gap-10 p-8",
        breakpointNote: "Large monitors / wide dashboards; consider 16 cols for complex UIs."
    }
];

const meta: Meta = {
    title: "Foundation/Grids",
    parameters: {
        layout: 'fullscreen',
        viewport: {
            defaultViewport: 'responsive'
        },
        docs: {
            description: {
                component: `
## 📐 Responsive Grid System

This documentation maps Figma grid specifications to Tailwind v4 utilities used in the design system. Each breakpoint defines:

• Columns – structural divisions for layout content.
• Gutter – horizontal space between columns (Tailwind gap-*).
• Margin (Offset) – horizontal padding inside the container to keep content away from viewport edges.
• Container Width – max usable content width; may be fluid or fixed.

> Tip: Avoid placing interactive content flush against the margin; leverage inner alignment utilities for consistent rhythm.

### 🔄 Figma → Tailwind Mapping Table
| Screen Size | Breakpoint | Columns | Gutter | Margin | Container Width | Tailwind Utility |
|-------------|------------|---------|--------|--------|-----------------|------------------|
| 375 Mobile | sm (default) | 4 | 16px | 16px | Fluid / max ~343px | \`max-w-[343px] mx-auto grid grid-cols-4 gap-4 p-4\` |
| 768–1023 Tablet | md | 8 | 24px | 24px | 720px | \`max-w-[720px] md:grid-cols-8 gap-6 p-6\` |
| 1024–1365 Desktop | lg | 12 | 24px | 32px | 960px | \`max-w-[960px] lg:grid-cols-12 gap-6 p-8\` |
| 1366–1439 Desktop | xl | 12 | 32px | 48px | 1200px | \`max-w-[1200px] xl:grid-cols-12 gap-8 p-12\` |
| 1440–1919 Desktop | 2xl | 12 | 32px | 80px | 1280px | \`max-w-[1280px] 2xl:grid-cols-12 gap-8 p-20\` |
| ≥1920 Desktop | 3xl (custom) | 12 / 16 | 40px | 120px | 1440px / 1600px | \`max-w-[1440px] 3xl:grid-cols-12 gap-10 p-28\` |

### 🧪 Visual Anatomy
Each live example below shows:
• Dashed outer border = container width.
• Shaded side area = margin (horizontal padding \`px-*\`).
• Space between colored blocks = gutter (\`gap-*\`).

### 🛠 Tailwind Utility Cheatsheet
| Concept | Utility Pattern | Notes |
|---------|-----------------|-------|
| Columns | \`grid-cols-{n}\` | Responsive overrides: \`md:grid-cols-8\`, etc. |
| Gutter | \`gap-{scale}\` | Scale aligns with spacing tokens (e.g. \`gap-6\` ≈ 24px). |
| Margin (Offset) | \`px-{scale}\` | Horizontal padding defines internal offset. |
| Max Width | \`max-w-[value]\` | Arbitrary values allow exact Figma widths. |
| Centering | \`mx-auto\` | Centers fixed-width containers. |

### 💡 Implementation Guidance
• Prefer semantic wrappers; grid is for higher-order layout, not fine-grain alignment.
• Don’t mix too many nested grids; use flex for simple single-row alignments.
• Increase column count (e.g. 16) only when design complexity justifies finer subdivision.
• Keep line-length readability (~70–90 characters) by constraining wide text blocks inside column spans.

### ⚠️ Edge Cases
• Extremely narrow devices (<320px) may overflow exact \`343px\` max width – allow fluid width fallback.
• If a dashboard requires 16 columns at ≥1920px, define \`3xl:grid-cols-16\` + adjust gap tokens accordingly.
• Content spanning all columns should still respect vertical rhythm (\`py-*\`).

Below are interactive visual examples for each breakpoint spec.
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

const ColumnBlock: React.FC<{ index: number }> = ({ index }) => (
    <div
        className="flex items-center justify-center h-16 rounded text-xs font-medium bg-primary text-primary-foreground border border-primary"
    >
        {index + 1}
    </div>
);

const BreakpointExample: React.FC<{ spec: BreakpointSpec }> = ({ spec }) => {
    const colCount = typeof spec.columns === "number" ? spec.columns : 12;

    return (
        <section className="space-y-3 mb-6 bg-card border border-border rounded-xl p-6" aria-labelledby={`grid-heading-${spec.id}`}>
            <h3 id={`grid-heading-${spec.id}`} className="text-base font-semibold text-foreground flex items-center gap-2">
                <span>{spec.label}</span>
                <span className="text-xs font-normal text-muted-foreground">({spec.range})</span>
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
                Columns: <strong className="text-foreground">{spec.columns}</strong> · Gutter: <strong className="text-foreground">{spec.gutterPx}px</strong> · Margin: <strong className="text-foreground">{spec.marginPx}px</strong> · Container Width: <strong className="text-foreground">{spec.containerWidth}</strong>
            </p>
            <div className="text-[12px] font-mono bg-muted text-foreground border border-border rounded px-2 py-1 inline-block">
                {spec.tailwind}
            </div>
            {spec.breakpointNote && (
                <p className="text-[12px] text-muted-foreground italic">{spec.breakpointNote}</p>
            )}

            {/* Grid container with brand color usage */}
            <div
                className={`relative mx-auto grid border-2 border-dashed border-border rounded-md bg-gradient-to-r from-accent/30 via-background to-accent/30 ${spec.tailwind}`}
                style={{
                    gridTemplateColumns: `repeat(${colCount}, minmax(0, 1fr))`,
                }}
            >

                {/* Column blocks */}
                {Array.from({ length: colCount }).map((_, i) => (
                    <ColumnBlock key={i} index={i} />
                ))}
            </div>
        </section>
    );
};


export const GridExamples: Story = {
    name: "Responsive Grid Layouts",
    render: () => (
        <div className="sb-unstyled space-y-8 p-6 max-w-6xl mx-auto">
            <div className="text-center space-y-4 pb-6 border-b border-border">
                <h1 className="text-3xl font-bold text-foreground">📐 Responsive Grid System</h1>
                <p className="text-muted-foreground">
                    Visual examples mapping Figma grid specifications to Tailwind v4 utilities.
                </p>
            </div>
            {specs.map((s) => (
                <BreakpointExample key={s.id} spec={s} />
            ))}
        </div>
    )
};
