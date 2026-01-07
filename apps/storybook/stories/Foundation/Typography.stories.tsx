import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta = {
        title: "Foundation/Typography",
        parameters: {
                layout: 'fullscreen',
                viewport: {
                        defaultViewport: 'responsive'
                },
                docs: {
                        description: {
                                component: `
## 📚 Typography System

Typography governs hierarchy, rhythm, and readability. Our theme exposes a small set of font-family tokens that you can override per application while keeping Tailwind utilities intact.

### 🧠 Fonts Offered (Defaults)
These variables ship with the design tokens build (see \`tokens.theme.css\`):

| Token | Default Stack | Purpose |
|-------|---------------|---------|
| \`--font-sans\` | Inter, ui-sans-serif, system-ui, sans-serif | Base UI copy, paragraphs, headings (balanced legibility & x-height) |
| \`--font-serif\` | Inter, ui-serif, Georgia, serif | Occasional editorial / long-form or emphasis (falls back gracefully) |
| \`--font-mono\` | Inter, ui-monospace, monospace | Code samples, numeric alignment, technical UI |

> Note: We intentionally begin each stack with the primary brand font (Inter). If Inter fails to load, system fonts ensure acceptable rendering without flash-of-unstyled-text (FOUT).

### 🔤 Utility → Token Mapping
| Tailwind Utility | Resolved CSS | Example |
|------------------|--------------|---------|
| \`font-sans\` | \`font-family: var(--font-sans)\` | \`<p class="font-sans">Body text</p>\` |
| \`font-serif\` | \`font-family: var(--font-serif)\` | \`<h2 class="font-serif">Heading</h2>\` |
| \`font-mono\` | \`font-family: var(--font-mono)\` | \`<code class="font-mono">const x=1</code>\` |
| \`font-[var(--font-sans)]\` | Arbitrary value (variable) | Component-level override |
| \`font-["YourFont",system-ui]\` | Arbitrary literal stack | Rapid prototyping |

### 💡 Basic Usage
\`\`\`html
<p class="font-sans">The quick brown fox…</p>
<p class="font-serif">The quick brown fox…</p>
<p class="font-mono">The quick brown fox…</p>
\`\`\`

### 🛠 Override Strategies
You can replace any of the default fonts using one of several approaches:

1. Global CSS Variable Override (recommended)
     - Edit your app's \`global.css\` (loaded before components):
     \`\`\`css
     :root {
         --font-sans: "Inter", "Nunito", system-ui, sans-serif;
         --font-serif: "Merriweather", Georgia, serif;
         --font-mono: "Fira Code", ui-monospace, monospace;
     }
     \`\`\`
     - Storybook inherits automatically.

2. Theme-Specific Overrides (dark / highContrast)
     - Provide variants inside a data attribute scope:
     \`\`\`css
     [data-theme="dark"] {
         --font-sans: "Inter", system-ui, sans-serif; /* keep or change */
     }
     \`\`\`

3. Tailwind Config (if you want new semantic utilities)
     - In \`tailwind.config.js\`:
     \`\`\`js
     export default {
         theme: {
             extend: {
                 fontFamily: {
                     sans: ['var(--font-sans)'],
                     brand: ['"YourBrandFont"', 'var(--font-sans)'],
                 }
             }
         }
     }
     \`\`\`
     - Gives you \`font-brand\` while keeping token-driven fallback.

4. Component-Level Arbitrary Utility
     - Apply a one-off font stack without editing global CSS:
     \`\`\`html
     <div class="font-[var(--font-serif)]">Serif block</div>
     <div class="font-[Lora,serif]">Lora preview</div>
     \`\`\`
     - Useful for testing new candidates.

5. Dynamic Runtime Override (JS)
     - Ideal for user preference or multi-tenant styling:
     \`\`\`js
     document.documentElement.style.setProperty('--font-sans', '"Source Sans 3", system-ui, sans-serif');
     \`\`\`

6. @font-face Injection
     - Load a custom font then reference it in the variable:
     \`\`\`css
     @font-face {
         font-family: "Source Sans 3";
         src: url(/fonts/SourceSans3.woff2) format("woff2");
         font-display: swap;
     }
     :root { --font-sans: "Source Sans 3", system-ui, sans-serif; }
     \`\`\`

### 🚀 Performance & Loading
| Concern | Recommendation |
|---------|----------------|
| FOUT vs FOIT | Use \`font-display: swap\` or optional; avoid invisible text. |
| Bundle size | Prefer system stacks for non-brand text. |
| International | Keep generic fallbacks (serif, monospace, sans-serif). |
| Testing | Temporarily inject variable: \`documentElement.style.setProperty(...)\`. |

### ♿ Accessibility Notes
• Ensure sufficient x-height and distinguishability for body font.
• Avoid overly narrow or decorative serif for long-form UI copy.
• Monospace should support clear glyph distinction (1lI0O). Test ligature settings if used.

### 🧪 Validation Tip
Open DevTools → Computed panel and inspect an element with \`font-sans\` to confirm final resolved stack after overrides.

### 📦 Migration
Existing components using \`font-sans\` will automatically adopt new overrides since the utility resolves the variable dynamically.

---
This ensures Storybook and your application remain aligned while giving maximum flexibility for brand customization.
                                `,
                        },
                        canvas: {
                                style: {
                                        width: '100%',
                                        maxWidth: '100%'
                                }
                        }
                },
        },
};

export default meta;

type Story = StoryObj;

// Removed FontFamilyShowcase ("Font Families") per request; only "Default" and "Font Family" remain.


/**
 * Utility: collect all CSS custom properties from :root and categorize them by prefix.
 * This is dynamic at runtime so it shows whatever tokens are actually loaded in Storybook.
 */
function collectCssVars() {
    if (typeof window === 'undefined') return {};
    const cs = getComputedStyle(document.documentElement);
    const map: Record<string, string> = {};
    for (let i = 0; i < cs.length; i++) {
        const name = cs[i];
        if (name && name.startsWith('--')) {
            map[name] = cs.getPropertyValue(name).trim();
        }
    }

    // Categorize by common Tailwind prefixes and a few generic ones
    const categories: Record<string, Record<string, string>> = {
        colors: {},
        textSizes: {},
        spacing: {},
        fonts: {},
        fontWeights: {},
        tracking: {},
        leading: {},
        radius: {},
        shadow: {},
        blur: {},
        breakpoints: {},
        container: {},
        opacity: {},
        zIndex: {},
        animation: {},
        other: {},
    };

    Object.entries(map).forEach(([k, v]) => {
        if (k.startsWith('--color-') || k === '--color-black' || k === '--color-white') categories.colors[k] = v;
        else if (k.startsWith('--text-') || k.startsWith('--font-size-') || k.startsWith('--text-') || k.startsWith('--font-size-')) categories.textSizes[k] = v;
        else if (k === '--font-sans' || k === '--font-serif' || k === '--font-mono' || k.startsWith('--font-')) {
            // font weights have separate prefix
            if (k.startsWith('--font-weight')) categories.fontWeights[k] = v;
            else categories.fonts[k] = v;
        }
        else if (k.startsWith('--spacing') || k === '--spacing' || k.startsWith('--gap') || /^--space-/.test(k)) categories.spacing[k] = v;
        else if (k.startsWith('--tracking-')) categories.tracking[k] = v;
        else if (k.startsWith('--leading-')) categories.leading[k] = v;
        else if (k.startsWith('--radius') || k.startsWith('--rounded') || k.startsWith('--radius-')) categories.radius[k] = v;
        else if (k.startsWith('--shadow') || k.startsWith('--drop-shadow') || k.startsWith('--inset-shadow')) categories.shadow[k] = v;
        else if (k.startsWith('--blur')) categories.blur[k] = v;
        else if (k.startsWith('--breakpoint') || k.startsWith('--screen-')) categories.breakpoints = categories.breakpoints || {}, (categories.breakpoints[k] = v);
        else if (k.startsWith('--container-')) categories.container[k] = v;
        else if (k.startsWith('--opacity-')) categories.opacity[k] = v;
        else if (k.startsWith('--z-') || k === '--z-auto') categories.zIndex[k] = v;
        else if (k.startsWith('--animate-') || k.startsWith('--ease-') || k.startsWith('--duration-')) categories.animation[k] = v;
        else categories.other[k] = v;
    });

    return categories;
}

const VarTable: React.FC<{ items: Record<string, string>; title?: string }> = ({ items, title }) => {
    const keys = Object.keys(items);
    if (!keys.length) return null;
    return (
        <section className="mt-6">
            {title && <h4 className="my-2 text-base font-semibold text-foreground">{title}</h4>}
            <div className="overflow-x-auto border border-border rounded-lg">
                <table className="w-full border-collapse min-w-[640px]">
                    <thead>
                    <tr className="bg-muted text-muted-foreground">
                        <th className="text-left p-3 text-sm font-medium">Variable</th>
                        <th className="text-left p-3 text-sm font-medium">Resolved value</th>
                    </tr>
                    </thead>
                    <tbody className="bg-card">
                    {keys.map((k) => (
                        <tr key={k} className="border-t border-border">
                            <td className="p-3 font-mono text-sm text-foreground">{k}</td>
                            <td className="p-3 font-mono text-sm text-muted-foreground">{items[k]}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
};
// --- Stories ---

export const Default: Story = {
    name: 'Default',
    render: () => {
        const cats = collectCssVars();
        const fonts = cats.fonts || {};
        const fontSizeTokens = [
            { token: '--font-size-h1', px: 36, tailwind: 'text-4xl', semantic: 'Heading 1' },
            { token: '--font-size-h2', px: 30, tailwind: 'text-3xl', semantic: 'Heading 2' },
            { token: '--font-size-h3', px: 24, tailwind: 'text-2xl', semantic: 'Heading 3' },
            { token: '--font-size-h4', px: 20, tailwind: 'text-xl', semantic: 'Heading 4 / Lead' },
            { token: '--font-size-lead', px: 20, tailwind: 'text-xl', semantic: 'Lead Paragraph' },
            { token: '--font-size-paragraph', px: 16, tailwind: 'text-base', semantic: 'Body / Paragraph' },
            { token: '--font-size-large', px: 18, tailwind: 'text-lg', semantic: 'Large Body' },
            { token: '--font-size-small', px: 14, tailwind: 'text-sm', semantic: 'Small Body' },
            { token: '--font-size-muted', px: 14, tailwind: 'text-sm', semantic: 'Muted / Secondary' },
            { token: '--font-size-inline-code', px: 14, tailwind: 'text-sm', semantic: 'Inline Code' },
            { token: '--font-size-blockquote', px: 16, tailwind: 'text-base', semantic: 'Blockquote' },
            { token: '--font-size-list', px: 16, tailwind: 'text-base', semantic: 'List Items' },
        ];

        const radiusTokens = [
            { token: '--radius-none', value: '0px', usage: 'Sharp edges / utility resets' },
            { token: '--radius-xs', value: '2px', usage: 'Subtle rounding (tags, small badges)' },
            { token: '--radius-sm', value: '6px', usage: 'Default small surfaces (inputs, pills)' },
            { token: '--radius-md', value: '8px', usage: 'Cards, popovers' },
            { token: '--radius-lg', value: '10px', usage: 'Elevated panels, modals' },
            { token: '--radius-xl', value: '14px', usage: 'Large feature blocks / marketing' },
            { token: '--radius-rounded', value: '9999px', usage: 'Full pill / circular avatars' },
        ];

        const fontWeights = [
            { token: '--font-weight-thin', value: 100 },
            { token: '--font-weight-extralight', value: 200 },
            { token: '--font-weight-light', value: 300 },
            { token: '--font-weight-normal', value: 400 },
            { token: '--font-weight-medium', value: 500 },
            { token: '--font-weight-semibold', value: 600 },
            { token: '--font-weight-bold', value: 700 },
            { token: '--font-weight-extrabold', value: 800 },
            { token: '--font-weight-black', value: 900 },
        ];

        const CodeBlock: React.FC<{ code: string }> = ({ code }) => (
            <pre className="bg-muted rounded-lg p-4 text-[12px] font-mono overflow-auto whitespace-pre-wrap leading-relaxed text-foreground border border-border">
                {code}
            </pre>
        );

        return (
            <div className="sb-unstyled font-sans text-foreground max-w-5xl mx-auto p-6 space-y-10">
                {/* Header */}
                <div className="text-center space-y-4 pb-6 border-b border-border">
                    <h1 className="text-3xl font-bold text-foreground">📚 Typography Foundation Tokens</h1>
                    <p className="text-muted-foreground">
                        CSS custom properties that form the contract between design tokens and Tailwind utilities.
                    </p>
                </div>

                <section className="space-y-4">
                    <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                        <span>🔤</span> Font Families
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                        Override these tokens in <code className="px-1 py-0.5 bg-muted rounded font-mono text-foreground text-xs">:root</code> to globally affect typography without touching component code.
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {Object.entries(fonts).map(([k, v]) => {
                            const fontClass = k === '--font-sans' ? 'font-sans' : k === '--font-serif' ? 'font-serif' : k === '--font-mono' ? 'font-mono' : 'font-sans';
                            return (
                                <div key={k} className="rounded-lg border border-border bg-card p-4 flex flex-col gap-2">
                                    <code className="text-[12px] bg-muted px-2 py-1 rounded font-mono break-all text-foreground">{k}</code>
                                    <div className="text-[12px] font-mono text-muted-foreground break-all">{v}</div>
                                    <p className={`mt-1 text-sm leading-relaxed text-foreground ${fontClass}`}>The quick brown fox jumps over the lazy dog. 0123456789.</p>
                                </div>
                            );
                        })}
                    </div>
                    <p className="text-xs text-muted-foreground">Utilities: <code className="bg-muted px-1 rounded text-foreground">font-sans</code>, <code className="bg-muted px-1 rounded text-foreground">font-serif</code>, <code className="bg-muted px-1 rounded text-foreground">font-mono</code> resolve these variables automatically.</p>
                    <CodeBlock code={`:root {\n  --font-sans: Inter, ui-sans-serif, system-ui, sans-serif;\n  --font-serif: Inter, ui-serif, Georgia, serif;\n  --font-mono: Inter, ui-monospace, monospace;\n}`} />
                </section>

                <section className="space-y-4">
                    <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                        <span>📏</span> Semantic Font Sizes
                    </h2>
                    <p className="text-sm text-muted-foreground">Design tokens use semantic names which map closely to Tailwind's <code className="bg-muted px-1 rounded text-foreground">text-*</code> scale for consistency.</p>
                    <div className="overflow-x-auto rounded-lg border border-border">
                        <table className="w-full text-sm border-collapse min-w-[640px]">
                            <thead>
                                <tr className="bg-muted text-muted-foreground">
                                    <th className="text-left p-3 font-medium">Token</th>
                                    <th className="text-left p-3 font-medium">PX</th>
                                    <th className="text-left p-3 font-medium">Tailwind Utility</th>
                                    <th className="text-left p-3 font-medium">Semantic Role</th>
                                    <th className="text-left p-3 font-medium">Preview</th>
                                </tr>
                            </thead>
                            <tbody className="bg-card">
                                {fontSizeTokens.map(fs => (
                                    <tr key={fs.token} className="border-t border-border">
                                        <td className="p-3 font-mono text-[12px] text-foreground">{fs.token}</td>
                                        <td className="p-3 text-[12px] font-mono text-muted-foreground">{fs.px}px</td>
                                        <td className="p-3 text-[12px] font-mono"><code className="bg-muted px-1 rounded text-foreground">{fs.tailwind}</code></td>
                                        <td className="p-3 text-foreground">{fs.semantic}</td>
                                        <td className="p-3"><span className={`${fs.tailwind} leading-snug inline-block text-foreground`}>Aa</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <CodeBlock code={`/* Override example: increase h1 size globally */\n:root { --font-size-h1: 40px; }\n/* Use in component */\n<h1 class="text-4xl">Heading</h1> <!-- now renders at 40px due to variable-based build -->`} />
                </section>

                <section className="space-y-4">
                    <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                        <span>⚖️</span> Font Weights
                    </h2>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {fontWeights.map(fw => (
                            <div key={fw.token} className="rounded-lg border border-border p-4 bg-card flex flex-col gap-2">
                                <code className="text-[12px] font-mono bg-muted px-2 py-1 rounded self-start text-foreground">{fw.token}</code>
                                <span className="text-sm text-foreground" style={{ fontWeight: fw.value }}>The quick brown fox ({fw.value})</span>
                                <span className="text-xs text-muted-foreground">Utility: <code className="bg-muted px-1 rounded text-foreground">font-{String(fw.value).charAt(0) === '1' ? 'thin' : fw.value === 200 ? 'extralight' : fw.value === 300 ? 'light' : fw.value === 400 ? 'normal' : fw.value === 500 ? 'medium' : fw.value === 600 ? 'semibold' : fw.value === 700 ? 'bold' : fw.value === 800 ? 'extrabold' : 'black'}</code></span>
                            </div>
                        ))}
                    </div>
                    <CodeBlock code={`:root { --font-weight-medium: 500; } /* Change to 520 for variable font tweak */`} />
                </section>

                <section className="space-y-4">
                    <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                        <span>🔘</span> Radius & Typography Surfaces
                    </h2>
                    <p className="text-sm text-muted-foreground">Radius tokens shape typographic containers (badges, code blocks, callouts). Keep consistent rounding for visual rhythm.</p>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {radiusTokens.map(r => (
                            <div key={r.token} className="rounded-lg border border-border p-4 bg-card flex flex-col gap-2 items-start">
                                <code className="text-[12px] font-mono bg-muted px-2 py-1 rounded text-foreground">{r.token}</code>
                                <div className="px-3 py-2 text-xs bg-muted text-foreground" style={{ borderRadius: r.value }}>Badge / Code</div>
                                <p className="text-xs text-muted-foreground">{r.value} – {r.usage}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="space-y-4">
                    <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                        <span>🔧</span> Override Patterns
                    </h2>
                    <CodeBlock code={`/* 1. Global token override */\n:root { --font-size-paragraph: 15px; }\n/* 2. Theme-specific */\n[data-theme="dark"] { --font-size-h1: 38px; }\n/* 3. Component isolated (inline style or CSS module) */\n.article-title { font-size: var(--font-size-h2); }\n/* 4. Arbitrary Tailwind value using tokens */\n<h2 class="text-[length:var(--font-size-h2)]">Heading</h2>`} />
                    <p className="text-xs text-muted-foreground">Prefer semantic tokens in components; arbitrary utilities are best for prototypes or one-off exceptions.</p>
                </section>

                <section className="space-y-4">
                    <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                        <span>⚡</span> Runtime Example
                    </h2>
                    <CodeBlock code={`// Increase base paragraph size due to user preference slider\ndocument.documentElement.style.setProperty('--font-size-paragraph', '17px');`} />
                    <p className="text-xs text-muted-foreground">All paragraphs using <code className="bg-muted px-1 rounded text-foreground">text-base</code> remain semantically correct while visually adjusting to the new token value.</p>
                </section>
            </div>
        );
    },
};

export const FontFamily: Story = {
    name: 'Font Family',
    render: () => {
        const fontPreviews = [
            { label: 'Sans', className: 'font-sans', token: '--font-sans' },
            { label: 'Serif', className: 'font-serif', token: '--font-serif' },
            { label: 'Mono', className: 'font-mono', token: '--font-mono' },
        ];

        const CodeBlock: React.FC<{ code: string }> = ({ code }) => (
            <pre className="bg-muted rounded-lg p-4 text-[12px] font-mono overflow-auto whitespace-pre-wrap leading-relaxed text-foreground border border-border">{code}</pre>
        );

        return (
            <div className="sb-unstyled font-sans text-foreground max-w-5xl mx-auto p-6 space-y-10">
                {/* Header */}
                <div className="text-center space-y-4 pb-6 border-b border-border">
                    <h1 className="text-3xl font-bold text-foreground">🔤 Font Family & Overrides</h1>
                    <p className="text-muted-foreground">
                        Guide to the provided font tokens (<code className="px-1 py-0.5 bg-muted rounded font-mono text-foreground text-xs">--font-sans</code>, <code className="px-1 py-0.5 bg-muted rounded font-mono text-foreground text-xs">--font-serif</code>, <code className="px-1 py-0.5 bg-muted rounded font-mono text-foreground text-xs">--font-mono</code>) and the ways you can override them.
                    </p>
                </div>

                <section className="space-y-4">
                    <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                        <span>✨</span> Quick Examples
                    </h2>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {fontPreviews.map(fp => (
                            <div key={fp.token} className={`rounded-lg border border-border bg-card p-4 flex flex-col gap-2 ${fp.className}`}>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-foreground">{fp.label}</span>
                                    <code className="text-[10px] px-1.5 py-0.5 bg-muted rounded font-mono text-foreground">{fp.className}</code>
                                </div>
                                <p className="text-[12px] text-muted-foreground">token: <code className="text-foreground">{fp.token}</code></p>
                                <p className="text-sm leading-relaxed text-foreground">The quick brown fox jumps over the lazy dog. 0123456789 & symbols !?@#$</p>
                                <div className="flex flex-wrap gap-2 mt-2 text-foreground">
                                    <span className="text-xs font-light">Light</span>
                                    <span className="text-xs font-normal">Regular</span>
                                    <span className="text-xs font-medium">Medium</span>
                                    <span className="text-xs font-semibold">SemiBold</span>
                                    <span className="text-xs font-bold">Bold</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="space-y-4">
                    <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                        <span>🎯</span> Arbitrary Utility
                    </h2>
                    <p className="text-sm text-muted-foreground">Use arbitrary values to prototype font stacks without global changes.</p>
                    <CodeBlock code={`<p class="font-[Inter,system-ui,-apple-system]">Using arbitrary font family</p>`} />
                    <CodeBlock code={`<p class="font-[var(--font-sans)]">Using var(--font-sans)</p>`} />
                </section>

                <section className="space-y-4">
                    <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                        <span>🌍</span> Global Override
                    </h2>
                    <p className="text-sm text-muted-foreground">Set tokens once in <code className="px-1 py-0.5 bg-muted rounded font-mono text-foreground text-xs">:root</code> for app-wide consistency.</p>
                    <CodeBlock code={`/* global.css */\n:root {\n  --font-sans: "Inter", system-ui, sans-serif;\n  --font-serif: "Merriweather", Georgia, serif;\n  --font-mono: "Fira Code", ui-monospace, monospace;\n}`} />
                </section>

                <section className="space-y-4">
                    <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                        <span>🔗</span> Fallback Stacks
                    </h2>
                    <p className="text-sm text-muted-foreground">Always include a graceful fallback chain.</p>
                    <CodeBlock code={`--font-sans: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";`} />
                    <CodeBlock code={`body { font-family: var(--font-sans); }\nh1, h2 { font-family: var(--font-serif); }`} />
                </section>

                <section className="space-y-4">
                    <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                        <span>⚙️</span> Override Methods
                    </h2>
                    <div className="bg-card border border-border rounded-lg p-6">
                        <ul className="text-sm list-disc pl-5 space-y-2 text-foreground">
                            <li><strong className="text-foreground">Global CSS</strong> — change tokens in <code className="px-1 py-0.5 bg-muted rounded font-mono text-foreground text-xs">:root</code>.</li>
                            <li><strong className="text-foreground">Theme Scope</strong> — override inside <code className="px-1 py-0.5 bg-muted rounded font-mono text-foreground text-xs">[data-theme="dark"]</code>.</li>
                            <li><strong className="text-foreground">Tailwind Config</strong> — extend <code className="px-1 py-0.5 bg-muted rounded font-mono text-foreground text-xs">fontFamily</code> with token references.</li>
                            <li><strong className="text-foreground">Arbitrary Utility</strong> — e.g. <code className="px-1 py-0.5 bg-muted rounded font-mono text-foreground text-xs">font-[Lora,serif]</code> for trials.</li>
                            <li><strong className="text-foreground">Runtime JS</strong> — set via <code className="px-1 py-0.5 bg-muted rounded font-mono text-foreground text-xs">document.documentElement.style.setProperty</code>.</li>
                            <li><strong className="text-foreground">@font-face</strong> — load font then map to token.</li>
                        </ul>
                    </div>
                </section>

                <section className="space-y-4">
                    <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                        <span>📝</span> @font-face Example
                    </h2>
                    <CodeBlock code={`@font-face {\n  font-family: "Acme";\n  src: url(/fonts/Acme.woff2) format("woff2");\n  font-display: swap;\n}\n:root { --font-sans: "Acme", system-ui, sans-serif; }`} />
                </section>

                <section className="space-y-4">
                    <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                        <span>⚡</span> Runtime Override
                    </h2>
                    <CodeBlock code={`document.documentElement.style.setProperty('--font-sans', '"Readable Sans", system-ui, sans-serif');`} />
                </section>

                <section className="space-y-4">
                    <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                        <span>♿</span> Performance & Accessibility
                    </h2>
                    <div className="bg-card border border-border rounded-lg p-6">
                        <ul className="text-sm list-disc pl-5 space-y-2 text-foreground">
                            <li>Use <code className="px-1 py-0.5 bg-muted rounded font-mono text-foreground text-xs">font-display: swap</code> to prevent invisible text.</li>
                            <li>Subset fonts for smaller payloads.</li>
                            <li>Validate glyph clarity: <code className="px-1 py-0.5 bg-muted rounded font-mono text-foreground text-xs">1 l I 0 O</code>.</li>
                            <li>Keep adequate contrast & size for body text.</li>
                            <li>Prefer system fonts where branding not required.</li>
                        </ul>
                    </div>
                </section>

                <section className="space-y-4">
                    <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                        <span>✅</span> Verification Checklist
                    </h2>
                    <div className="bg-card border border-border rounded-lg p-6">
                        <ol className="text-sm list-decimal pl-5 space-y-2 text-foreground">
                            <li>Inspect computed <code className="px-1 py-0.5 bg-muted rounded font-mono text-foreground text-xs">font-family</code> in DevTools.</li>
                            <li>Throttle network to observe fallback behavior.</li>
                            <li>Check responsive breakpoints for overflow.</li>
                            <li>Review performance (Lighthouse / WebPageTest).</li>
                            <li>Confirm theme variants inherit properly.</li>
                        </ol>
                    </div>
                </section>

                <section className="space-y-4">
                    <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                        <span>💡</span> Practical Tips
                    </h2>
                    <div className="bg-card border border-border rounded-lg p-6">
                        <ul className="text-sm list-disc pl-5 space-y-2 text-foreground">
                            <li>Use variables for quick brand swaps.</li>
                            <li>Prefer semantic utilities + tokens over hard-coded stacks.</li>
                            <li>Keep line length ~70–90 chars for readability.</li>
                            <li>Test dark/high-contrast themes for legibility.</li>
                        </ul>
                    </div>
                </section>
            </div>
        );
    },
};
