#!/usr/bin/env node

/**
 * Convert CHANGELOG.md to Storybook MDX format with Tailwind styling
 * Usage: npm run generate:changelog-mdx (from packages/reactui)
 * or: node packages/reactui/scripts/convert-changelog-to-mdx.js (from monorepo root)
 */

const fs = require('fs');
const path = require('path');

// Determine the correct base path (works from both monorepo root and packages/reactui)
let basePath = process.cwd();
if (!fs.existsSync(path.join(basePath, 'CHANGELOG.md'))) {
  // We're in monorepo root or subfolder, try to find CHANGELOG.md
  const reactuiPath = path.join(basePath, 'packages/reactui');
  if (fs.existsSync(path.join(reactuiPath, 'CHANGELOG.md'))) {
    basePath = reactuiPath;
  }
}

const changelogPath = path.join(basePath, 'CHANGELOG.md');
const outputPath = path.join(basePath, 'src/stories/Introduction/Changelog.mdx');

console.log('Converting CHANGELOG to MDX...');
console.log(`Input: ${changelogPath}`);
console.log(`Output: ${outputPath}`);

// Read changelog
if (!fs.existsSync(changelogPath)) {
  console.error('CHANGELOG.md not found');
  process.exit(1);
}

const changelogContent = fs.readFileSync(changelogPath, 'utf8');
const lines = changelogContent.split('\n').map(line => line.replace(/\r$/, ''));

// Parse changelog - group by sections
const versions = [];
let currentVersion = null;
let currentSection = 'General';
let sections = {};
let debugCount = 0;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  
  // Match version headers ONLY (## 0.1.0) - exactly 2 hashes followed by space and version number
  const versionMatch = line.match(/^##\s+([0-9.]+)\s*$/);
  if (versionMatch) {
    // Save previous version
    if (currentVersion && Object.keys(sections).length > 0) {
      // Remove empty sections
      Object.keys(sections).forEach(key => {
        if (sections[key].length === 0) delete sections[key];
      });
      
      if (Object.keys(sections).length > 0) {
        versions.push({
          version: currentVersion,
          sections: sections
        });
      }
    }
    currentVersion = versionMatch[1].trim();
    sections = {};
    currentSection = 'General';
    continue;
  }

  // Only process lines after we found a version
  if (!currentVersion) continue;
  
  // Stop if we hit another version header
  if (line.match(/^##\s+/)) {
    break;
  }

  // Match section headers (### and ####) - 3 or 4 hashes only
  const sectionMatch = line.match(/^#{3,4}\s+(.+?)$/);
  if (sectionMatch) {
    currentSection = sectionMatch[1].trim();
    if (!sections[currentSection]) {
      sections[currentSection] = [];
    }
    continue;
  }

  // Capture bullet points
  if (line.match(/^\s*-\s+/) && line.trim().length > 3) {
    const item = line.replace(/^\s*-\s+/, '').trim();
    // Filter out markdown headers and empty items
    if (item && !item.startsWith('#')) {
      if (!sections[currentSection]) {
        sections[currentSection] = [];
      }
      sections[currentSection].push(item);
      debugCount++;
    }
  }
}

// Save last version
if (currentVersion && Object.keys(sections).length > 0) {
  // Remove empty sections
  Object.keys(sections).forEach(key => {
    if (sections[key].length === 0) delete sections[key];
  });
  
  if (Object.keys(sections).length > 0) {
    versions.push({
      version: currentVersion,
      sections: sections
    });
  }
}

console.log(`Found ${versions.length} versions`);
if (versions.length > 0) {
  versions.forEach(v => {
    const sectionNames = Object.keys(v.sections);
    const totalItems = Object.values(v.sections).reduce((sum, items) => sum + items.length, 0);
    console.log(`  - v${v.version} (${sectionNames.length} sections, ${totalItems} total items)`);
    sectionNames.forEach(name => {
      console.log(`    • ${name}: ${v.sections[name].length} items`);
    });
  });
}

// Generate MDX
let mdx = `'use client';

import { Meta } from '@storybook/blocks';
import { Badge } from '../../components/ui/badge';

<Meta title="Introduction/Changelog" />

export const ChangelogViewer = () => {
  return (
    <div className="sb-unstyled min-h-screen bg-slate-50 py-12 px-4">
      {/* Header */}
      <div className="sb-unstyled max-w-full mx-auto mb-12">
        <div className="sb-unstyled space-y-4">
          <div className="sb-unstyled inline-block px-4 py-2 bg-blue-100 border border-blue-300 rounded-full text-blue-700 text-sm font-semibold">
            📋 Version History
          </div>
          <h1 className="sb-unstyled text-5xl font-bold text-slate-900">Changelog</h1>
          <p className="sb-unstyled text-lg text-slate-600">Track all updates, features, and improvements to the C4 Design System</p>
        </div>
      </div>

      {/* Changelog Content */}
      <div className="sb-unstyled max-w-full mx-auto space-y-8">
`;

// Add each version
for (let versionIndex = 0; versionIndex < versions.length; versionIndex++) {
  const versionObj = versions[versionIndex];
  const { version, sections } = versionObj;
  const isLatest = versionIndex === 0; // Only first version is latest
  
  // Calculate total items
  let totalItems = 0;
  Object.values(sections).forEach(items => {
    totalItems += items.length;
  });

  mdx += `
        {/* Version ${version} */}
        <div className="sb-unstyled bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all">
          {/* Version Header - Using Primary Color */}
          <div className="sb-unstyled bg-linear-to-r from-blue-600 to-blue-700 px-8 py-6 border-b border-blue-800">
            <div className="sb-unstyled flex items-center justify-between gap-4 flex-wrap">
              <div className="sb-unstyled space-y-2">
                <h2 className="sb-unstyled text-3xl font-bold text-white">v${version}</h2>
                <p className="sb-unstyled text-blue-100 text-sm">Release updates and improvements</p>
              </div>
              ${isLatest ? `<Badge className="sb-unstyled bg-white text-blue-700 border-white px-4 py-2 text-sm font-semibold">
                Latest Release
              </Badge>` : ''}
            </div>
          </div>

          {/* Content */}
          <div className="sb-unstyled px-6 py-8 space-y-8">
            {/* Section Cards Grid - Optimized for 1280px container */}
            <div className="sb-unstyled grid grid-cols-1 md:grid-cols-1 gap-6">
`;

  // Add sections as cards
  const sectionEntries = Object.entries(sections);
  sectionEntries.forEach(([sectionTitle, items]) => {
    if (items.length === 0) return;
    
    const itemCount = items.length;
    // Color coding for different sections
    let bgColor = 'bg-blue-50 border-blue-200';
    let textColor = 'text-blue-700';
    let badgeBg = 'bg-blue-100';
    
    if (sectionTitle.includes('Added') || sectionTitle.includes('Feature')) {
      bgColor = 'bg-emerald-50 border-emerald-200';
      textColor = 'text-emerald-700';
      badgeBg = 'bg-emerald-100';
    } else if (sectionTitle.includes('Fixed') || sectionTitle.includes('Bug')) {
      bgColor = 'bg-orange-50 border-orange-200';
      textColor = 'text-orange-700';
      badgeBg = 'bg-orange-100';
    } else if (sectionTitle.includes('Changed') || sectionTitle.includes('Breaking')) {
      bgColor = 'bg-purple-50 border-purple-200';
      textColor = 'text-purple-700';
      badgeBg = 'bg-purple-100';
    } else if (sectionTitle.includes('Removed') || sectionTitle.includes('Deprecated')) {
      bgColor = 'bg-red-50 border-red-200';
      textColor = 'text-red-700';
      badgeBg = 'bg-red-100';
    }

    mdx += `
              {/* ${sectionTitle} Section Card */}
              <div className="sb-unstyled ${bgColor} border rounded-xl p-6 hover:shadow-md transition-all">
                <div className="sb-unstyled space-y-4">
                  <div className="sb-unstyled flex items-center justify-between gap-3">
                    <h3 className="sb-unstyled text-base font-bold ${textColor}">${sectionTitle}</h3>
                    <span className="sb-unstyled text-xs ${badgeBg} ${textColor} px-3 py-1 rounded-full font-semibold shrink-0">${itemCount}</span>
                  </div>
                  <ul className="sb-unstyled space-y-2">
`;

    items.slice(0, 5).forEach(item => {
      const escapedItem = item
        .replace(/\\/g, '\\\\')
        .replace(/'/g, "\\'")
        .replace(/\{/g, '\\{')
        .replace(/\}/g, '\\}')
        .substring(0, 85); // Truncate long items
      
      mdx += `
                    <li className="sb-unstyled flex items-start gap-2 text-sm ${textColor}">
                      <span className="sb-unstyled font-bold">•</span>
                      <span className="sb-unstyled line-clamp-2">${escapedItem}${item.length > 85 ? '...' : ''}</span>
                    </li>
`;
    });

    if (items.length > 5) {
      mdx += `
                    <li className="sb-unstyled text-xs text-slate-500 italic pt-2 font-medium">+${items.length - 5} more items...</li>
`;
    }

    mdx += `
                  </ul>
                </div>
              </div>
`;
  });

  mdx += `
            </div>

            {/* Detailed List - Optimized Layout */}
            <div className="sb-unstyled border-t border-slate-300 pt-8 mt-8">
              <h3 className="sb-unstyled text-2xl font-bold text-slate-900 mb-8 pb-4 border-b-2 border-slate-300">📋 All Changes by Section</h3>
              <div className="sb-unstyled grid grid-cols-1 md:grid-cols-1 gap-8">
`;

  // Detailed list of all items
  sectionEntries.forEach(([sectionTitle, items]) => {
    if (items.length === 0) return;

    mdx += `
                <div className="sb-unstyled bg-white rounded-lg p-6 border border-slate-200 hover:shadow-sm transition-all">
                  <h4 className="sb-unstyled text-base font-bold text-slate-900 mb-4 pb-3 border-b border-slate-300">${sectionTitle}</h4>
                  <ul className="sb-unstyled space-y-3">
`;

    items.forEach(item => {
      const escapedItem = item
        .replace(/\\/g, '\\\\')
        .replace(/'/g, "\\'")
        .replace(/\{/g, '\\{')
        .replace(/\}/g, '\\}');
      
      mdx += `
                    <li className="sb-unstyled flex items-start gap-3 text-sm text-slate-700">
                      <span className="sb-unstyled text-blue-500 font-bold text-lg">▸</span>
                      <span className="sb-unstyled leading-relaxed">${escapedItem}</span>
                    </li>
`;
    });

    mdx += `
                  </ul>
                </div>
`;
  });

  mdx += `
              </div>
            </div>
          </div>
        </div>
`;
}

mdx += `
      </div>

      {/* Footer Info */}
      <div className="sb-unstyled max-w-4xl mx-auto mt-16 text-center">
        <p className="sb-unstyled text-slate-600 text-sm">
          For detailed information about each release, visit the GitHub repository
        </p>
      </div>
    </div>
  );
};

export default ChangelogViewer;
`;

// Write output
try {
  fs.writeFileSync(outputPath, mdx, 'utf8');
  console.log('\n✅ Changelog converted successfully!');
  console.log(`📝 Created: Changelog.mdx`);
  console.log(`📊 Versions found: ${versions.length}`);
  versions.forEach(v => {
    const itemCount = Object.values(v.sections).reduce((sum, items) => sum + items.length, 0);
    const sectionCount = Object.keys(v.sections).length;
    console.log(`  - v${v.version} (${sectionCount} sections, ${itemCount} total items)`);
  });
  console.log('\n✨ Done! Run "pnpm run storybook" to view changes.');
} catch (error) {
  console.error('Error writing output file:', error);
  process.exit(1);
}
