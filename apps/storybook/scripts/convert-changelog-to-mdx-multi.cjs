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

// Optimize data: truncate long entries and limit items per section for smaller bundle
const optimizedVersions = allVersions.map(v => ({
  ...v,
  sections: Object.fromEntries(
    Object.entries(v.sections).map(([key, items]) => [
      key,
      items.slice(0, 10).map(item => item.length > 120 ? item.substring(0, 117) + '...' : item)
    ])
  )
}));

// Get unique packages for filter
const uniquePackages = [...new Set(allVersions.map(v => v.packageName))];

console.log(`✅ Discovered ${allVersions.length} total versions\n`);
console.log(`📦 Packages: ${uniquePackages.join(', ')}\n`);

// Ensure output directory exists
if (!fs.existsSync(storiesDir)) {
  fs.mkdirSync(storiesDir, { recursive: true });
}

// Generate TypeScript component file (no MDX, so acorn parser won't touch it)
// Uses design system tokens from @c4/design-tokens for theme support (light/dark/high-contrast)
const componentCode = `'use client';

import { useState, useMemo } from 'react';
import { Badge } from '@c4/reactui/components/ui/badge';
import { Button } from '@c4/reactui/components/ui/Button';

interface ChangelogItem {
  version: string;
  sections: Record<string, string[]>;
  packageName: string;
  icon: string;
}

const changelogData: ChangelogItem[] = ${JSON.stringify(optimizedVersions)};
const packages = ${JSON.stringify(uniquePackages)};
const packageIcons: Record<string, string> = ${JSON.stringify(packageIcons)};

export const ChangelogViewer = () => {
  const [selectedPackage, setSelectedPackage] = useState<string>('all');
  const [expandedCards, setExpandedCards] = useState<Record<number, boolean>>({});
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [showAllVersions, setShowAllVersions] = useState(false);

  // Filter and limit versions
  const filteredData = useMemo(() => {
    let data = selectedPackage === 'all' 
      ? changelogData 
      : changelogData.filter(item => item.packageName === selectedPackage);
    
    // Show only first 5 versions unless expanded
    return showAllVersions ? data : data.slice(0, 5);
  }, [selectedPackage, showAllVersions]);

  const totalVersions = selectedPackage === 'all' 
    ? changelogData.length 
    : changelogData.filter(item => item.packageName === selectedPackage).length;

  const toggleCard = (idx: number) => {
    setExpandedCards(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleSection = (key: string) => {
    setExpandedSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const getSectionColors = (title: string): string => {
    const colorMap: Record<string, string> = {
      'Major': 'bg-[var(--opacity-destructive-10)] text-destructive border-destructive/30',
      'Minor': 'bg-[var(--opacity-info-10)] text-info border-info/30',
      'Patch': 'bg-muted text-muted-foreground border-muted-foreground/30',
      'Features': 'bg-[var(--opacity-success-10)] text-success border-success/30',
      'Fixed': 'bg-[var(--opacity-warning-10)] text-warning border-warning/30',
    };
    for (const [key, color] of Object.entries(colorMap)) {
      if (title.includes(key)) return color;
    }
    return 'bg-accent text-accent-foreground border-border';
  };

  const getVersionBadgeColor = (version: string): "default" | "secondary" | "destructive" | "outline" => {
    if (version.startsWith('1.') || version.startsWith('2.')) return 'default';
    if (version.startsWith('0.')) return 'secondary';
    return 'outline';
  };

  return (
    <div className="sb-unstyled min-h-screen bg-background py-8 px-4">
      <div className="sb-unstyled max-w-4xl mx-auto">
        {/* Header */}
        <div className="sb-unstyled mb-8">
          <h1 className="sb-unstyled text-3xl font-bold text-foreground mb-2">Changelog</h1>
          <p className="sb-unstyled text-muted-foreground">Track updates across C4 Design System packages</p>
        </div>

        {/* Package Filter */}
        <div className="sb-unstyled flex flex-wrap gap-2 mb-6 p-3 bg-muted/30 rounded-lg border border-border">
          <Button
            variant={selectedPackage === 'all' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => { setSelectedPackage('all'); setShowAllVersions(false); }}
            className="sb-unstyled text-xs"
          >
            All Packages
          </Button>
          {packages.map(pkg => (
            <Button
              key={pkg}
              variant={selectedPackage === pkg ? 'default' : 'ghost'}
              size="sm"
              onClick={() => { setSelectedPackage(pkg); setShowAllVersions(false); }}
              className="sb-unstyled text-xs"
            >
              {packageIcons[pkg] || '📦'} {pkg}
            </Button>
          ))}
        </div>

        {/* Timeline */}
        <div className="sb-unstyled relative">
          {/* Timeline line */}
          <div className="sb-unstyled absolute left-4 top-0 bottom-0 w-0.5 bg-border" />

          {/* Version cards */}
          <div className="sb-unstyled space-y-4">
            {filteredData.map((item, idx) => {
              const isExpanded = expandedCards[idx] ?? idx < 2; // Auto-expand first 2
              const sectionEntries = Object.entries(item.sections);
              
              return (
                <div key={idx} className="sb-unstyled relative pl-10">
                  {/* Timeline dot */}
                  <div className="sb-unstyled absolute left-2.5 top-4 w-3 h-3 rounded-full bg-primary border-2 border-background" />
                  
                  {/* Card */}
                  <div className="sb-unstyled bg-card border border-border rounded-lg overflow-hidden shadow-sm">
                    {/* Card header - always visible */}
                    <button
                      onClick={() => toggleCard(idx)}
                      className="sb-unstyled w-full px-4 py-3 flex items-center justify-between hover:bg-accent/50 transition-colors cursor-pointer"
                    >
                      <div className="sb-unstyled flex items-center gap-3">
                        <span className="sb-unstyled text-lg">{item.icon}</span>
                        <span className="sb-unstyled font-semibold text-foreground">{item.packageName}</span>
                        <Badge variant={getVersionBadgeColor(item.version)} className="sb-unstyled text-xs">
                          v{item.version}
                        </Badge>
                        {idx === 0 && selectedPackage === 'all' && (
                          <Badge variant="outline" className="sb-unstyled text-xs bg-success/10 text-success border-success/30">
                            Latest
                          </Badge>
                        )}
                      </div>
                      <span className="sb-unstyled text-muted-foreground text-sm">
                        {isExpanded ? '▼' : '▶'} {sectionEntries.length} section{sectionEntries.length !== 1 ? 's' : ''}
                      </span>
                    </button>

                    {/* Card content - collapsible */}
                    {isExpanded && (
                      <div className="sb-unstyled px-4 pb-4 space-y-3 border-t border-border pt-3">
                        {sectionEntries.map(([sectionTitle, items]) => {
                          const colorClass = getSectionColors(sectionTitle);
                          const sectionKey = \`\${idx}-\${sectionTitle}\`;
                          const isSecExpanded = expandedSections[sectionKey];
                          const displayItems = isSecExpanded ? items : items.slice(0, 3);
                          const remaining = items.length - 3;
                          
                          return (
                            <div key={sectionTitle} className={'sb-unstyled rounded-md p-3 border ' + colorClass}>
                              <div className="sb-unstyled flex items-center justify-between mb-2">
                                <span className="sb-unstyled text-xs font-bold uppercase tracking-wide">{sectionTitle}</span>
                                <span className="sb-unstyled text-xs opacity-70">{items.length} item{items.length !== 1 ? 's' : ''}</span>
                              </div>
                              <ul className="sb-unstyled space-y-1.5">
                                {displayItems.map((changeItem, i) => (
                                  <li key={i} className="sb-unstyled text-xs flex gap-2 leading-relaxed">
                                    <span className="sb-unstyled opacity-50">•</span>
                                    <span className="sb-unstyled">{changeItem}</span>
                                  </li>
                                ))}
                              </ul>
                              {remaining > 0 && (
                                <button
                                  onClick={(e) => { e.stopPropagation(); toggleSection(sectionKey); }}
                                  className="sb-unstyled text-xs font-medium mt-2 opacity-70 hover:opacity-100 cursor-pointer underline"
                                >
                                  {isSecExpanded ? '▲ Show less' : \`▼ Show \${remaining} more\`}
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Load more button */}
          {!showAllVersions && totalVersions > 5 && (
            <div className="sb-unstyled mt-6 text-center pl-10">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAllVersions(true)}
                className="sb-unstyled"
              >
                Show {totalVersions - 5} more versions
              </Button>
            </div>
          )}
          
          {showAllVersions && totalVersions > 5 && (
            <div className="sb-unstyled mt-6 text-center pl-10">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAllVersions(false)}
                className="sb-unstyled"
              >
                ▲ Collapse
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
`;

const componentPath = path.join(storiesDir, 'Changelog.tsx');
fs.writeFileSync(componentPath, componentCode);

// Create an MDX wrapper file (minimal, just imports the component)
const mdxCode = `import { Meta } from '@storybook/addon-docs/blocks';
import { ChangelogViewer } from './Changelog';

<Meta title="Introduction/Changelog" />

<ChangelogViewer />
`;

const mdxPath = path.join(storiesDir, 'Changelog.mdx');
fs.writeFileSync(mdxPath, mdxCode);

console.log(`✅ Changelog files created successfully!`);
console.log(`📝 Component: Changelog.tsx (${(componentCode.length / 1024).toFixed(2)} KB)`);
console.log(`📝 MDX wrapper: Changelog.mdx\n`);
