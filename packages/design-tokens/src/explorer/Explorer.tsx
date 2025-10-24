
import React, { useEffect, useState } from 'react';

// Utility: Convert oklch to hex (culori is recommended for production, here is a simple fallback)
function oklchToHex(oklch: string): string {
  // This is a placeholder. For real conversion, use culori or similar.
  // Just return the oklch string for now.
  return oklch;
}

// Utility to fetch JSON from dist
// Utility to fetch JSON from public (Vite serves from public/ as root)
async function fetchTokens(file: string): Promise<any> {
  const res = await fetch(`/${file}`);
  return res.json();
}

function ColorSwatch({ value }: { value: string }) {
  return (
    <div style={{ width: 32, height: 32, background: value, borderRadius: 4, border: '1px solid #ccc', margin: '8px 0' }} />
  );
}

function TokenCard({ name, value }: { name: string; value: string }) {
  return (
    <div style={{ border: '1px solid #eee', padding: 12, borderRadius: 8, minWidth: 220 }}>
      <div style={{ fontWeight: 600 }}>{name}</div>
      {typeof value === 'string' && value.startsWith('oklch') ? <ColorSwatch value={value} /> : null}
      <div style={{ fontFamily: 'monospace', fontSize: 13 }}>OKLCH: {value}</div>
      <div style={{ fontFamily: 'monospace', fontSize: 13 }}>HEX: {oklchToHex(value)}</div>
      <button onClick={() => navigator.clipboard.writeText(value)} style={{ marginTop: 8 }}>Copy Value</button>
      <button onClick={() => navigator.clipboard.writeText(name)} style={{ marginTop: 8, marginLeft: 8 }}>Copy Name</button>
    </div>
  );
}

export function PrimitivesExplorer() {
  const [primitives, setPrimitives] = useState<Record<string, string>>({});
  const [search, setSearch] = useState('');
  useEffect(() => {
    fetchTokens('primitives.json').then(setPrimitives);
  }, []);
  const filtered = Object.entries(primitives).filter(([name]) => name.toLowerCase().includes(search.toLowerCase()));
  return (
    <div>
      <h2>Primitives</h2>
      <input placeholder="Search primitives..." value={search} onChange={e => setSearch(e.target.value)} style={{ marginBottom: 16, padding: 4, width: 240 }} />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        {filtered.map(([name, value]) => <TokenCard key={name} name={name} value={value} />)}
      </div>
    </div>
  );
}

export function ThemeVariablesExplorer() {
  const [vars, setVars] = useState<Record<string, Record<string, string>>>({});
  const [theme, setTheme] = useState('light');
  const [search, setSearch] = useState('');
  useEffect(() => {
    fetchTokens('theme-variables.json').then(setVars);
  }, []);
  const themeOptions = Object.keys(vars);
  const themeVars: Record<string, string> = vars[theme] || {};
  const filtered = Object.entries(themeVars).filter(([name]) => name.toLowerCase().includes(search.toLowerCase()));
  return (
    <div>
      <h2>Theme Variables</h2>
      <div style={{ marginBottom: 12 }}>
        <select value={theme} onChange={e => setTheme(e.target.value)} style={{ marginRight: 8 }}>
          {themeOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
        <button onClick={() => navigator.clipboard.writeText(JSON.stringify(themeVars, null, 2))}>Copy Theme JSON</button>
      </div>
      <input placeholder="Search theme variables..." value={search} onChange={e => setSearch(e.target.value)} style={{ marginBottom: 16, padding: 4, width: 240 }} />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        {filtered.map(([name, value]) => <TokenCard key={name} name={name} value={value} />)}
      </div>
    </div>
  );
}
