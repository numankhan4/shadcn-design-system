import React from "react";
import type { Meta, StoryObj } from "@storybook/react";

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
        <section style={{ marginTop: 24 }}>
            {title && <h4 style={{ margin: '8px 0', fontSize: '16px' }}>{title}</h4>}
            <div style={{ overflowX: 'auto', border: '1px solid var(--muted)', borderRadius: 'var(--radius-sm)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 640 }}>
                    <thead>
                    <tr style={{ background: 'var(--muted)', color: 'var(--muted-foreground)' }}>
                        <th style={{ textAlign: 'left', padding: 10, fontSize: 'var(--font-size-small)' }}>Variable</th>
                        <th style={{ textAlign: 'left', padding: 10, fontSize: 'var(--font-size-small)' }}>Resolved value</th>
                    </tr>
                    </thead>
                    <tbody>
                    {keys.map((k) => (
                        <tr key={k} style={{ borderTop: '1px solid rgba(0,0,0,0.04)' }}>
                            <td style={{ padding: 10, fontFamily: 'var(--font-mono)', fontSize: 'var(--font-size-small)' }}>{k}</td>
                            <td style={{ padding: 10, fontFamily: 'var(--font-mono)', fontSize: 'var(--font-size-small)' }}>{items[k]}</td>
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
            <pre className="bg-muted/70 rounded-md p-3 text-[12px] font-mono overflow-auto whitespace-pre-wrap leading-relaxed">
                {code}
            </pre>
        );

        return (
            <div className="font-sans text-foreground max-w-5xl mx-auto p-6 space-y-8">
                <section className="space-y-2">
                    <h2 className="text-xl font-semibold tracking-tight">Typography Foundation Tokens</h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                        These CSS custom properties form the contract between design tokens and Tailwind utilities. Override them in <code>:root</code> (or a scoped theme selector) to globally affect headings, body text, code, and supporting UI without touching component code.
                    </p>
                </section>

                <section className="space-y-4">
                    <h3 className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Font Families</h3>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {Object.entries(fonts).map(([k, v]) => {
                            const fontClass = k === '--font-sans' ? 'font-sans' : k === '--font-serif' ? 'font-serif' : k === '--font-mono' ? 'font-mono' : 'font-sans';
                            return (
                                <div key={k} className="rounded-md border border-muted/60 bg-card p-4 shadow-sm flex flex-col gap-2">
                                    <code className="text-[12px] bg-muted px-1 py-0.5 rounded font-mono break-all">{k}</code>
                                    <div className="text-[12px] font-mono text-muted-foreground break-all">{v}</div>
                                    <p className={`mt-1 text-sm leading-relaxed ${fontClass}`}>The quick brown fox jumps over the lazy dog. 0123456789.</p>
                                </div>
                            );
                        })}
                    </div>
                    <p className="text-xs text-muted-foreground">Utilities: <code>font-sans</code>, <code>font-serif</code>, <code>font-mono</code> resolve these variables automatically.</p>
                    <CodeBlock code={`:root {\n  --font-sans: Inter, ui-sans-serif, system-ui, sans-serif;\n  --font-serif: Inter, ui-serif, Georgia, serif;\n  --font-mono: Inter, ui-monospace, monospace;\n}`} />
                </section>

                <section className="space-y-4">
                    <h3 className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Semantic Font Sizes</h3>
                    <p className="text-sm">Design tokens use semantic names (<code>--font-size-h1</code>, <code>--font-size-paragraph</code>, etc.) which map closely to Tailwind's <code>text-*</code> scale for consistency.</p>
                    <div className="overflow-x-auto rounded-md border border-muted/50">
                        <table className="w-full text-sm border-collapse min-w-[640px]">
                            <thead>
                                <tr className="bg-muted/60 text-muted-foreground">
                                    <th className="text-left p-2 font-medium">Token</th>
                                    <th className="text-left p-2 font-medium">PX</th>
                                    <th className="text-left p-2 font-medium">Tailwind Utility</th>
                                    <th className="text-left p-2 font-medium">Semantic Role</th>
                                    <th className="text-left p-2 font-medium">Preview</th>
                                </tr>
                            </thead>
                            <tbody>
                                {fontSizeTokens.map(fs => (
                                    <tr key={fs.token} className="border-t border-muted/40">
                                        <td className="p-2 font-mono text-[12px]">{fs.token}</td>
                                        <td className="p-2 text-[12px] font-mono">{fs.px}px</td>
                                        <td className="p-2 text-[12px] font-mono"><code>{fs.tailwind}</code></td>
                                        <td className="p-2">{fs.semantic}</td>
                                        <td className="p-2"><span className={`${fs.tailwind} leading-snug inline-block`}>Aa</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <CodeBlock code={`/* Override example: increase h1 size globally */\n:root { --font-size-h1: 40px; }\n/* Use in component */\n<h1 class="text-4xl">Heading</h1> <!-- now renders at 40px due to variable-based build -->`} />
                    <p className="text-xs text-muted-foreground">If you rebuild Tailwind with a modified scale you can align the utilities directly; otherwise keep semantic tokens decoupled for downstream apps.</p>
                </section>

                <section className="space-y-4">
                    <h3 className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Tailwind Core Text Scale Reference</h3>
                    <p className="text-sm">Underlying Tailwind text utilities reference a scale implemented via CSS variables below (from your token build). Each utility (e.g. <code>text-lg</code>) sets <code>font-size</code> and a proportional line-height.</p>
                    <CodeBlock code={`--text-xs: 0.75rem;  --text-xs--line-height: calc(1 / 0.75);\n--text-sm: 0.875rem;  --text-sm--line-height: calc(1.25 / 0.875);\n--text-base: 1rem;     --text-base--line-height: calc(1.5 / 1);\n--text-lg: 1.125rem;   --text-lg--line-height: calc(1.75 / 1.125);\n--text-xl: 1.25rem;    --text-xl--line-height: calc(1.75 / 1.25);\n--text-2xl: 1.5rem;    --text-2xl--line-height: calc(2 / 1.5);\n--text-3xl: 1.875rem;  --text-3xl--line-height: calc(2.25 / 1.875);\n--text-4xl: 2.25rem;   --text-4xl--line-height: calc(2.5 / 2.25);\n--text-5xl: 3rem;      --text-5xl--line-height: 1;\n--text-6xl: 3.75rem;   --text-6xl--line-height: 1;\n--text-7xl: 4.5rem;    --text-7xl--line-height: 1;\n--text-8xl: 6rem;      --text-8xl--line-height: 1;\n--text-9xl: 8rem;      --text-9xl--line-height: 1;`} />
                    <p className="text-xs text-muted-foreground">Adjusting these directly impacts all corresponding <code>text-*</code> utilities—prefer semantic token overrides unless you intend to globally shift the scale.</p>
                    <p className="text-xs">Reference: <a className="underline hover:text-primary" href="https://tailwindcss.com/docs/theme" target="_blank" rel="noreferrer">Tailwind Theme & Typography Docs</a></p>
                </section>

                <section className="space-y-4">
                    <h3 className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Font Weights</h3>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {fontWeights.map(fw => (
                            <div key={fw.token} className="rounded border border-muted/50 p-3 bg-card flex flex-col gap-1">
                                <code className="text-[12px] font-mono bg-muted px-1 py-0.5 rounded self-start">{fw.token}</code>
                                <span className="text-sm" style={{ fontWeight: fw.value }}>The quick brown fox ({fw.value})</span>
                                <span className="text-xs text-muted-foreground">Utility: <code>font-{String(fw.value).charAt(0) === '1' ? 'thin' : fw.value === 200 ? 'extralight' : fw.value === 300 ? 'light' : fw.value === 400 ? 'normal' : fw.value === 500 ? 'medium' : fw.value === 600 ? 'semibold' : fw.value === 700 ? 'bold' : fw.value === 800 ? 'extrabold' : 'black'}</code></span>
                            </div>
                        ))}
                    </div>
                    <CodeBlock code={`:root { --font-weight-medium: 500; } /* Change to 520 for variable font tweak */`} />
                    <p className="text-xs text-muted-foreground">Use weight tokens for dynamic adjustments when working with variable fonts (e.g. fluid weights on scroll) by updating <code>:root</code>.</p>
                </section>

                <section className="space-y-4">
                    <h3 className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Radius & Typography Surfaces</h3>
                    <p className="text-sm">Although radius tokens are not strictly text styling, they shape typographic containers (badges, code blocks, callouts). Keep consistent rounding for visual rhythm.</p>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {radiusTokens.map(r => (
                            <div key={r.token} className="rounded-md border border-muted/50 p-4 bg-card flex flex-col gap-1 items-start">
                                <code className="text-[12px] font-mono bg-muted px-1 py-0.5 rounded">{r.token}</code>
                                <div className="px-3 py-2 text-xs bg-muted/40" style={{ borderRadius: r.value }}>Badge / Code</div>
                                <p className="text-xs text-muted-foreground">{r.value} – {r.usage}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="space-y-4">
                    <h3 className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Override Patterns</h3>
                    <CodeBlock code={`/* 1. Global token override */\n:root { --font-size-paragraph: 15px; }\n/* 2. Theme-specific */\n[data-theme="dark"] { --font-size-h1: 38px; }\n/* 3. Component isolated (inline style or CSS module) */\n.article-title { font-size: var(--font-size-h2); }\n/* 4. Arbitrary Tailwind value using tokens */\n<h2 class="text-[length:var(--font-size-h2)]">Heading</h2>`} />
                    <p className="text-xs text-muted-foreground">Prefer semantic tokens in components; arbitrary utilities (<code>text-[length:...]</code>) are best for prototypes or one-off exceptions.</p>
                </section>

                <section className="space-y-4">
                    <h3 className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Runtime Example</h3>
                    <CodeBlock code={`// Increase base paragraph size due to user preference slider\ndocument.documentElement.style.setProperty('--font-size-paragraph', '17px');`} />
                    <p className="text-xs text-muted-foreground">All paragraphs using <code>text-base</code> remain semantically correct while visually adjusting to the new token value.</p>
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
            <pre className="bg-muted rounded-md p-3 text-[12px] font-mono overflow-auto whitespace-pre-wrap">{code}</pre>
        );

        return (
            <div className="font-sans text-foreground max-w-5xl mx-auto p-6 lg:p-10 space-y-10">
                <header className="space-y-2">
                    <h1 className="text-2xl font-semibold tracking-tight">Font Family & Overrides</h1>
                    <p className="text-sm text-muted-foreground leading-relaxed">Guide to the provided font tokens (<code>--font-sans</code>, <code>--font-serif</code>, <code>--font-mono</code>) and the ways you can override them: global CSS, theme scope, Tailwind config, arbitrary utility, runtime, @font-face.</p>
                </header>

                <section className="space-y-4">
                    <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Quick Examples</h3>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {fontPreviews.map(fp => (
                            <div key={fp.token} className={`rounded-lg border border-muted/60 bg-card shadow-sm p-4 flex flex-col gap-2 ${fp.className}`}>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">{fp.label}</span>
                                    <code className="text-[10px] px-1 py-0.5 bg-muted rounded font-mono">{fp.className}</code>
                                </div>
                                <p className="text-[12px] text-muted-foreground">token: <code>{fp.token}</code></p>
                                <p className="text-sm leading-relaxed">The quick brown fox jumps over the lazy dog. 0123456789 & symbols !?@#$</p>
                                <div className="flex flex-wrap gap-2 mt-2">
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

                <section className="space-y-3">
                    <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Arbitrary Utility</h3>
                    <p className="text-sm">Use arbitrary values to prototype font stacks without global changes.</p>
                    <CodeBlock code={`<p class="font-[Inter,system-ui,-apple-system]">Using arbitrary font family</p>`} />
                    <CodeBlock code={`<p class="font-[var(--font-sans)]">Using var(--font-sans)</p>`} />
                </section>

                <section className="space-y-3">
                    <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Global Override</h3>
                    <p className="text-sm">Set tokens once in <code>:root</code> for app-wide consistency.</p>
                    <CodeBlock code={`/* global.css */\n:root {\n  --font-sans: "Inter", system-ui, sans-serif;\n  --font-serif: "Merriweather", Georgia, serif;\n  --font-mono: "Fira Code", ui-monospace, monospace;\n}`} />
                </section>

                <section className="space-y-3">
                    <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Fallback Stacks</h3>
                    <p className="text-sm">Always include a graceful fallback chain.</p>
                    <CodeBlock code={`--font-sans: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";`} />
                    <CodeBlock code={`body { font-family: var(--font-sans); }\nh1, h2 { font-family: var(--font-serif); }`} />
                </section>

                <section className="space-y-3">
                    <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Override Methods</h3>
                    <ul className="text-sm list-disc pl-5 space-y-1">
                        <li><strong>Global CSS</strong> — change tokens in <code>:root</code>.</li>
                        <li><strong>Theme Scope</strong> — override inside <code>[data-theme="dark"]</code>.</li>
                        <li><strong>Tailwind Config</strong> — extend <code>fontFamily</code> with token references.</li>
                        <li><strong>Arbitrary Utility</strong> — e.g. <code>font-[Lora,serif]</code> for trials.</li>
                        <li><strong>Runtime JS</strong> — set via <code>document.documentElement.style.setProperty</code>.</li>
                        <li><strong>@font-face</strong> — load font then map to token.</li>
                    </ul>
                </section>

                <section className="space-y-3">
                    <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">@font-face Example</h3>
                    <CodeBlock code={`@font-face {\n  font-family: "Acme";\n  src: url(/fonts/Acme.woff2) format("woff2");\n  font-display: swap;\n}\n:root { --font-sans: "Acme", system-ui, sans-serif; }`} />
                </section>

                <section className="space-y-3">
                    <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Runtime Override</h3>
                    <CodeBlock code={`document.documentElement.style.setProperty('--font-sans', '"Readable Sans", system-ui, sans-serif');`} />
                </section>

                <section className="space-y-3">
                    <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Performance & Accessibility</h3>
                    <ul className="text-sm list-disc pl-5 space-y-1">
                        <li>Use <code>font-display: swap</code> to prevent invisible text.</li>
                        <li>Subset fonts for smaller payloads.</li>
                        <li>Validate glyph clarity: <code>1 l I 0 O</code>.</li>
                        <li>Keep adequate contrast & size for body text.</li>
                        <li>Prefer system fonts where branding not required.</li>
                    </ul>
                </section>

                <section className="space-y-3">
                    <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Verification Checklist</h3>
                    <ol className="text-sm list-decimal pl-5 space-y-1">
                        <li>Inspect computed <code>font-family</code> in DevTools.</li>
                        <li>Throttle network to observe fallback behavior.</li>
                        <li>Check responsive breakpoints for overflow.</li>
                        <li>Review performance (Lighthouse / WebPageTest).</li>
                        <li>Confirm theme variants inherit properly.</li>
                    </ol>
                </section>

                <section className="space-y-3">
                    <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Practical Tips</h3>
                    <ul className="text-sm list-disc pl-5 space-y-1">
                        <li>Use variables for quick brand swaps.</li>
                        <li>Prefer semantic utilities + tokens over hard-coded stacks.</li>
                        <li>Keep line length ~70–90 chars for readability.</li>
                        <li>Test dark/high-contrast themes for legibility.</li>
                    </ul>
                </section>
            </div>
        );
    },
};
