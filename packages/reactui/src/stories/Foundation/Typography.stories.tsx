import React from "react";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta = {
    title: "Foundation/Typography",
    parameters: {
        docs: {
            description: {
                component: `
Typography defines the visual hierarchy and style for text across your app.

You can use Tailwind CSS typography utilities or CSS variables defined in your tokens.

---

### 🧠 Font Variables
Use these built-in CSS variables to apply consistent typography:

\`\`\`css
font-sans
font-family: var(--font-sans);
/* ui-sans-serif, system-ui, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji' */

font-serif
font-family: var(--font-serif);
/* ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif */

font-mono
font-family: var(--font-mono);
/* ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace */

font-(family-name:<custom-property>)
font-family: var(<custom-property>);

font-[<value>]
font-family: <value>;
\`\`\`

---

### 💡 Usage Example

\`\`\`html
<p class="font-sans">The quick brown fox jumps over the lazy dog.</p>
<p class="font-serif">The quick brown fox jumps over the lazy dog.</p>
<p class="font-mono">The quick brown fox jumps over the lazy dog.</p>
\`\`\`

---

### 🛠 Overriding Font Family in Your App
You can define or override fonts in your global stylesheet (e.g., \`global.css\`):

\`\`\`css
:root {
  --font-sans: "Inter", system-ui, sans-serif;
  --font-serif: "Merriweather", serif;
  --font-mono: "Fira Code", monospace;
}
\`\`\`

This ensures Storybook and your app share consistent typography foundations.
        `,
            },
        },
    },
};

export default meta;

type Story = StoryObj;

export const FontFamilyShowcase: Story = {
    name: "Font Families",
    render: () => (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <p className="font-sans text-lg">Sans — The quick brown fox jumps over the lazy dog.</p>
            <p className="font-serif text-lg">Serif — The quick brown fox jumps over the lazy dog.</p>
            <p className="font-mono text-lg">Mono — The quick brown fox jumps over the lazy dog.</p>
        </div>
    ),
};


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

/* ---------------------------
   TYPOGRAPHY: main story
   --------------------------- */
export const Default: Story = {
    render: () => {
        const categories = collectCssVars();

        return (
            <div
                style={{
                    fontFamily: 'var(--font-sans)',
                    color: 'var(--foreground, #111)',
                    maxWidth: 920,
                    margin: '0 auto',
                    padding: '24px',
                    lineHeight: 1.6,
                }}
            >
                <header>
                    <h1 style={{ fontSize: 'var(--font-size-h1, 36px)', marginBottom: 6 }}>Typography — full documentation</h1>
                    <p style={{ color: 'var(--muted-foreground)', marginTop: 0 }}>
                        This page shows typographic elements and the design tokens currently loaded in Storybook
                        (Tailwind v4 defaults + theme overrides). Values are resolved at runtime.
                    </p>
                </header>

                <section style={{ marginTop: 18 }}>
                    <h2 style={{ fontSize: 'var(--font-size-h2, 30px)', marginBottom: 8 }}>Headings</h2>
                    <h1 style={{ fontSize: 'var(--text-4xl, 2.25rem)', margin: '6px 0' }}>Heading 1 / text-4xl</h1>
                    <h2 style={{ fontSize: 'var(--text-3xl, 1.875rem)', margin: '6px 0' }}>Heading 2 / text-3xl</h2>
                    <h3 style={{ fontSize: 'var(--text-2xl, 1.5rem)', margin: '6px 0' }}>Heading 3 / text-2xl</h3>
                    <h4 style={{ fontSize: 'var(--text-xl, 1.25rem)', margin: '6px 0' }}>Heading 4 / text-xl</h4>
                    <h5 style={{ fontSize: 'var(--text-lg, 1.125rem)', margin: '6px 0' }}>Heading 5 / text-lg</h5>
                    <h6 style={{ fontSize: 'var(--text-base, 1rem)', margin: '6px 0' }}>Heading 6 / text-base</h6>
                </section>

                <section style={{ marginTop: 20 }}>
                    <h2 style={{ fontSize: 'var(--font-size-h3, 24px)' }}>Paragraph / body text</h2>
                    <p style={{ fontSize: 'var(--text-base, 1rem)', marginTop: 6 }}>
                        The quick brown fox jumps over the lazy dog. Example of body text using <code>text-base</code>. You can
                        include inline <strong>bold</strong>, <em>italic</em>, <u>underlined</u>, <a href="#">links</a>, and <code>inline code</code>.
                    </p>

                    <p style={{ fontSize: 'var(--text-sm, 0.875rem)', color: 'var(--muted-foreground)', marginTop: 8 }}>
                        Small / muted copy example — <small>useful for captions and disclaimers</small>.
                    </p>
                </section>

                <section style={{ marginTop: 18 }}>
                    <h2 style={{ fontSize: 'var(--font-size-h3, 24px)' }}>Blockquote</h2>
                    <blockquote
                        style={{
                            borderLeft: '4px solid var(--muted-foreground)',
                            paddingLeft: 14,
                            margin: '12px 0',
                            fontStyle: 'italic',
                            color: 'var(--muted-foreground)',
                            fontSize: 'var(--text-base, 1rem)',
                        }}
                    >
                        “Design is how it works. Typography is the voice that explains the design.” — Example quote
                    </blockquote>
                </section>

                <section style={{ marginTop: 18 }}>
                    <h2 style={{ fontSize: 'var(--font-size-h3, 24px)' }}>Lists</h2>

                    <ul style={{ paddingLeft: 20 }}>
                        <li style={{ marginBottom: 6 }}>Unordered list item (disc)</li>
                        <li style={{ marginBottom: 6 }}>
                            Nested list:
                            <ul style={{ paddingLeft: 20 }}>
                                <li>Nested item</li>
                            </ul>
                        </li>
                        <li>Last item</li>
                    </ul>

                    <ol style={{ paddingLeft: 20, marginTop: 10 }}>
                        <li>Ordered list item one</li>
                        <li>Ordered list item two</li>
                    </ol>
                </section>

                <section style={{ marginTop: 18 }}>
                    <h2 style={{ fontSize: 'var(--font-size-h3, 24px)' }}>Code & preformatted</h2>
                    <pre
                        style={{
                            background: 'var(--muted)',
                            padding: 12,
                            borderRadius: 'var(--radius-sm)',
                            fontFamily: 'var(--font-mono)',
                            fontSize: 'var(--font-size-inline-code, 14px)',
                            whiteSpace: 'pre-wrap',
                            marginTop: 8,
                        }}
                    >
{`// Example snippet
function greet(name) {
  return 'Hello ' + name;
}`}
          </pre>
                </section>

                <section style={{ marginTop: 28 }}>
                    <h2 style={{ fontSize: 'var(--font-size-h3, 24px)' }}>Design tokens (collected from :root)</h2>
                    <p style={{ color: 'var(--muted-foreground)', marginTop: 6 }}>
                        Below are groups of CSS custom properties detected on <code>:root</code>. This is dynamic, so it will show
                        Tailwind defaults (from `@theme`) plus your theme overrides.
                    </p>

                    {/* Render grouped tables for major categories */}
                    <VarTable items={categories.colors || {}} title="Colors ( --color-* )" />
                    <VarTable items={categories.textSizes || {}} title="Text sizes & font-size tokens ( --text-* , --font-size-* )" />
                    <VarTable items={categories.fonts || {}} title="Font families ( --font-*, --font-sans, --font-serif, --font-mono )" />
                    <VarTable items={categories.fontWeights || {}} title="Font weights ( --font-weight-* )" />
                    <VarTable items={categories.spacing || {}} title="Spacing tokens ( --spacing* )" />
                    <VarTable items={categories.radius || {}} title="Border radius ( --radius* )" />
                    <VarTable items={categories.shadow || {}} title="Shadows ( --shadow*, --drop-shadow* )" />
                    <VarTable items={categories.blur || {}} title="Blur tokens ( --blur* )" />
                    <VarTable items={categories.tracking || {}} title="Letter spacing / tracking ( --tracking-* )" />
                    <VarTable items={categories.leading || {}} title="Line-height / leading ( --leading-* )" />
                    <VarTable items={categories.breakpoints || {}} title="Breakpoints / screens ( --breakpoint-*, --screen-* )" />
                    <VarTable items={categories.container || {}} title="Containers ( --container-* )" />
                    <VarTable items={categories.opacity || {}} title="Opacity ( --opacity-* )" />
                    <VarTable items={categories.zIndex || {}} title="Z-index ( --z-* )" />
                    <VarTable items={categories.animation || {}} title="Animation & timing ( --animate-*, --duration-*, --ease-* )" />
                    <VarTable items={categories.other || {}} title="Other tokens" />
                </section>
            </div>
        );
    },
};

/* ---------------------------
   FONT FAMILY: separate story for sidebar
   --------------------------- */

export const FontFamily: Story = {
    render: () => {
        // usage examples for the three main convenience classes used by Tailwind
        return (
            <div style={{ fontFamily: 'var(--font-sans)', color: 'var(--foreground)', maxWidth: 920, margin: '0 auto', padding: 24 }}>
                <h1 style={{ marginBottom: 6 }}>Font Family</h1>
                <p style={{ color: 'var(--muted-foreground)' }}>
                    This page documents usage of Tailwind-style font family helpers and how to override/compose them in your app.
                    Reference: <em>Tailwind CSS — Font family</em>.
                </p>

                <section style={{ marginTop: 18 }}>
                    <h3>Quick examples</h3>

                    <div style={{ marginTop: 10 }}>
                        <p className="font-sans" style={{ fontFamily: 'var(--font-sans)', padding: 8, border: '1px dashed var(--muted)', borderRadius: 'var(--radius-sm)' }}>
                            <strong>font-sans</strong> — font-family: <code>var(--font-sans)</code>.<br />
                            Example text: The quick brown fox jumps over the lazy dog.
                        </p>

                        <p className="font-serif" style={{ fontFamily: 'var(--font-serif)', padding: 8, border: '1px dashed var(--muted)', borderRadius: 'var(--radius-sm)', marginTop: 8 }}>
                            <strong>font-serif</strong> — font-family: <code>var(--font-serif)</code>.<br />
                            Example text: The quick brown fox jumps over the lazy dog.
                        </p>

                        <p className="font-mono" style={{ fontFamily: 'var(--font-mono)', padding: 8, border: '1px dashed var(--muted)', borderRadius: 'var(--radius-sm)', marginTop: 8 }}>
                            <strong>font-mono</strong> — font-family: <code>var(--font-mono)</code>.<br />
                            Example text: The quick brown fox jumps over the lazy dog.
                        </p>
                    </div>

                    <div style={{ marginTop: 12 }}>
                        <p>
                            You can also use Tailwind's arbitrary value syntax to set a font-family directly:
                        </p>
                        <pre style={{ background: 'var(--muted)', padding: 8, borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font-mono)' }}>
{`<p class="font-[Inter,system-ui,-apple-system]">Using arbitrary font family</p>`}
            </pre>
                        <p style={{ marginTop: 8 }}>
                            Or reference a CSS variable:
                        </p>
                        <pre style={{ background: 'var(--muted)', padding: 8, borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font-mono)' }}>
{`<p class="font-[var(--font-sans)]">Using var(--font-sans)</p>`}
            </pre>
                    </div>
                </section>

                <section style={{ marginTop: 18 }}>
                    <h3>How to override font-family (global)</h3>
                    <p style={{ marginTop: 6 }}>
                        The simplest way to change fonts app-wide is to set the CSS custom properties in a global stylesheet (for example <code>global.css</code> or <code>index.css</code> that Storybook imports).
                    </p>

                    <pre style={{ background: 'var(--muted)', padding: 10, borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font-mono)' }}>
{`/* global.css */
:root {
  --font-sans: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
  --font-serif: "Merriweather", Georgia, "Times New Roman", Times, serif;
  --font-mono: "Fira Code", ui-monospace, SFMono-Regular, Menlo, Monaco, "Roboto Mono", "Courier New", monospace;
}`}
          </pre>

                    <p style={{ marginTop: 8 }}>
                        If you use Tailwind's config, you can also reference your CSS variables there — or set Tailwind <code>fontFamily</code> to the desired stacks; the token approach keeps Tailwind utilities flexible while enabling runtime overrides.
                    </p>
                </section>

                <section style={{ marginTop: 18 }}>
                    <h3>Multiple font families and fallbacks</h3>
                    <p>
                        Always include a fallback stack. Example:
                    </p>
                    <pre style={{ background: 'var(--muted)', padding: 8, borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font-mono)' }}>
{`--font-sans: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";`}
          </pre>

                    <p style={{ marginTop: 8 }}>
                        You can define multiple variable-based stacks and apply them to specific areas:
                    </p>
                    <pre style={{ background: 'var(--muted)', padding: 8, borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font-mono)' }}>
{`body { font-family: var(--font-sans); }
h1, h2 { font-family: var(--font-serif); }`}
          </pre>
                </section>

                <section style={{ marginTop: 18 }}>
                    <h3>Practical tips</h3>
                    <ul>
                        <li>Prefer system and variable stacks for fast rendering and better fallback coverage.</li>
                        <li>Use `font-[var(--font-sans)]` if you need to explicitly set a variable in a component using Tailwind arbitrary utilities.</li>
                        <li>When using web fonts (Google Fonts, etc.), load them early (preconnect / preload) and then set the CSS variable once loaded.</li>
                        <li>Consider CSS `font-display: swap` for better UX on slow networks.</li>
                    </ul>
                </section>
            </div>
        );
    },
};
