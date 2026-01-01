#!/usr/bin/env node

/**
 * Generate unified changelog for Storybook
 * Creates separate TypeScript component and MDX wrapper
 * to avoid Storybook acorn parser issues with large data structures
 */

const fs = require('fs');
const path = require('path');

let monorepoRoot = process.cwd();
if (!fs.existsSync(path.join(monorepoRoot, 'packages'))) {
  monorepoRoot = path.join(process.cwd(), '..', '..');
}

// Output to apps/storybook/stories/Introduction
const storiesDir = path.join(monorepoRoot, 'apps/storybook/stories/Introduction');

console.log('📦 Generating unified changelog...\n');

// Parse changelog files
function parseChangelog(changelogPath, packageName) {
  if (!fs.existsSync(changelogPath)) return null;

  const content = fs.readFileSync(changelogPath, 'utf8');
  const lines = content.split('\n').map(line => line.replace(/\r$/, ''));

  const versions = [];
  let currentVersion = null;
  let currentSection = '';
  let sections = {};

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    const versionMatch = line.match(/^##\s+([0-9.]+)\s*$/);
    if (versionMatch) {
      if (currentVersion && Object.keys(sections).length > 0) {
        Object.keys(sections).forEach(key => {
          if (sections[key].length === 0) delete sections[key];
        });
        if (Object.keys(sections).length > 0) {
          versions.push({ version: currentVersion, sections });
        }
      }
      currentVersion = versionMatch[1];
      sections = {};
      currentSection = '';
      continue;
    }

    if (!currentVersion) continue;

    const sectionMatch = line.match(/^#{3,4}\s+(.+?)$/);
    if (sectionMatch) {
      currentSection = sectionMatch[1].trim();
      if (!sections[currentSection]) {
        sections[currentSection] = [];
      }
      continue;
    }

    if (line.match(/^\s*-\s+/) && line.trim().length > 3) {
      const item = line.replace(/^\s*-\s+/, '').trim();
      if (item && !item.startsWith('#')) {
        if (!sections[currentSection]) {
          sections[currentSection] = [];
        }
        sections[currentSection].push(item);
      }
    }
  }

  if (currentVersion && Object.keys(sections).length > 0) {
    Object.keys(sections).forEach(key => {
      if (sections[key].length === 0) delete sections[key];
    });
    if (Object.keys(sections).length > 0) {
      versions.push({ version: currentVersion, sections });
    }
  }

  return { packageName, versions };
}

// Discover all packages
const packagesDir = path.join(monorepoRoot, 'packages');
const allVersions = [];
const packageIcons = {
  'reactui': '📦',
  'design-tokens': '🎨',
  'shad-icons': '✨',
  'icons': '🎭',
  'component-variants': '🧩'
};

if (fs.existsSync(packagesDir)) {
  const dirs = fs.readdirSync(packagesDir, { withFileTypes: true });
  
  dirs.forEach(dir => {
    if (dir.isDirectory()) {
      const changelogPath = path.join(packagesDir, dir.name, 'CHANGELOG.md');
      const result = parseChangelog(changelogPath, dir.name);
      
      if (result && result.versions.length > 0) {
        const icon = packageIcons[dir.name] || '📦';
        console.log(`${icon} ${dir.name}: ${result.versions.length} version(s)`);
        
        result.versions.forEach(v => {
          allVersions.push({
            version: v.version,
            sections: v.sections,
            packageName: dir.name,
            icon
          });
        });
      }
    }
  });
}

// Sort by version descending
allVersions.sort((a, b) => {
  const vA = a.version.split('.').map(Number);
  const vB = b.version.split('.').map(Number);
  for (let i = 0; i < Math.max(vA.length, vB.length); i++) {
    const diff = (vB[i] || 0) - (vA[i] || 0);
    if (diff !== 0) return diff;
  }
  return 0;
});

console.log(`✅ Discovered ${allVersions.length} total versions\n`);

// Ensure output directory exists
if (!fs.existsSync(storiesDir)) {
  fs.mkdirSync(storiesDir, { recursive: true });
}

// Generate TypeScript component file (no MDX, so acorn parser won't touch it)
// Uses design system tokens from @c4/design-tokens for theme support (light/dark/high-contrast)
const componentCode = `'use client';

import { useState } from 'react';
import { Badge } from '@c4/reactui/components/ui/badge';

interface ChangelogItem {
  version: string;
  sections: Record<string, string[]>;
  packageName: string;
  icon: string;
}

const changelogData: ChangelogItem[] = ${JSON.stringify(allVersions)};

export const ChangelogViewer = () => {
  // State to track expanded sections: { versionIndex-sectionTitle: boolean }
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  const toggleSection = (key: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Using design system semantic tokens for theme support
  const getSectionColors = (title: string): string => {
    const colorMap: Record<string, string> = {
      'Major Changes': 'bg-[var(--opacity-destructive-10)] text-destructive',
      'Minor Changes': 'bg-[var(--opacity-info-10)] text-info',
      'Patch Changes': 'bg-muted text-muted-foreground',
      'Features': 'bg-[var(--opacity-success-10)] text-success',
      'Fixed': 'bg-[var(--opacity-warning-10)] text-warning',
      'Changed': 'bg-[var(--opacity-neutral-10)] text-primary',
    };
    for (const [key, color] of Object.entries(colorMap)) {
      if (title.includes(key)) return color;
    }
    return 'bg-[var(--opacity-info-10)] text-info';
  };

  return (
    <div className="sb-unstyled min-h-screen bg-background py-12 px-4">
      <div className="sb-unstyled max-w-6xl mx-auto space-y-8">
        <div className="sb-unstyled space-y-4 mb-8">
          <h1 className="sb-unstyled text-4xl font-bold text-foreground">C4 Design System Changelog</h1>
          <p className="sb-unstyled text-lg text-muted-foreground">Track all updates across packages</p>
        </div>

        {changelogData.map((item, idx) => (
          <div key={idx} className="sb-unstyled bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all">
            <div className="sb-unstyled bg-primary px-6 py-4 flex items-center justify-between">
              <div className="sb-unstyled flex items-center gap-3">
                <h2 className="sb-unstyled text-2xl font-bold text-primary-foreground">{item.icon} {item.packageName}</h2>
                <span className="sb-unstyled text-primary-foreground text-xl font-semibold">v{item.version}</span>
              </div>
              {idx === 0 && <Badge variant="secondary" className="sb-unstyled">Latest</Badge>}
            </div>

            <div className="sb-unstyled px-6 py-6 space-y-6">
              <div className="sb-unstyled grid grid-cols-1 lg:grid-cols-2 gap-6">
                {Object.entries(item.sections).map(([sectionTitle, items]) => {
                  const colorClass = getSectionColors(sectionTitle);
                  const sectionKey = \`\${idx}-\${sectionTitle}\`;
                  const isExpanded = expandedSections[sectionKey];
                  const displayItems = isExpanded ? items : items.slice(0, 5);
                  const remaining = items.length - 5;
                  const hasMore = remaining > 0;
                  return (
                    <div key={sectionTitle} className={'sb-unstyled rounded-lg p-4 border-2 border-border ' + colorClass}>
                      <h3 className="sb-unstyled text-sm font-bold mb-3">{sectionTitle}</h3>
                      <ul className="sb-unstyled space-y-2">
                        {displayItems.map((changeItem, i) => (
                          <li key={i} className="sb-unstyled text-xs flex gap-2">
                            <span className="sb-unstyled font-bold">•</span>
                            <span className="sb-unstyled line-clamp-2">{changeItem.substring(0, 70)}</span>
                          </li>
                        ))}
                      </ul>
                      {hasMore && (
                        <button
                          onClick={() => toggleSection(sectionKey)}
                          className="sb-unstyled text-xs font-semibold text-muted-foreground hover:text-foreground mt-3 flex items-center gap-1 cursor-pointer underline"
                        >
                          {isExpanded ? (
                            <>
                              <span>▲</span>
                              <span>Show less</span>
                            </>
                          ) : (
                            <>
                              <span>▼</span>
                              <span>Show {remaining} more items</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
`;

const componentPath = path.join(storiesDir, 'Changelog.tsx');
fs.writeFileSync(componentPath, componentCode);

// Create an MDX wrapper file (minimal, just imports the component)
const mdxCode = `import { Meta } from '@storybook/blocks';
import { ChangelogViewer } from './Changelog';

<Meta title="Introduction/Changelog" />

<ChangelogViewer />
`;

const mdxPath = path.join(storiesDir, 'Changelog.mdx');
fs.writeFileSync(mdxPath, mdxCode);

console.log(`✅ Changelog files created successfully!`);
console.log(`📝 Component: Changelog.tsx (${(componentCode.length / 1024).toFixed(2)} KB)`);
console.log(`📝 MDX wrapper: Changelog.mdx\n`);
