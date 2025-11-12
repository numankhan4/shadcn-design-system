#!/usr/bin/env node

/**
 * Convert all package CHANGELOGs to unified Storybook MDX format with Tailwind styling
 * Reads CHANGELOG.md from all packages (reactui, design-tokens, shad-icons, etc.)
 * Consolidates them into a single view organized by package and version
 * 
 * Usage: npm run generate:changelog-mdx (from packages/reactui)
 * or: node packages/reactui/scripts/convert-changelog-to-mdx-multi.js (from monorepo root)
 */

const fs = require('fs');
const path = require('path');

// Determine the correct monorepo root
let monorepoRoot = process.cwd();
if (!fs.existsSync(path.join(monorepoRoot, 'packages'))) {
  monorepoRoot = path.join(process.cwd(), '..', '..');
}

const outputPath = path.join(monorepoRoot, 'packages/reactui/src/stories/Introduction/Changelog.mdx');

console.log('📦 Converting all package CHANGELOGs to unified MDX...');
console.log(`📂 Monorepo root: ${monorepoRoot}\n`);

// Function to parse a single changelog file
function parseChangelog(changelogPath, packageName) {
  if (!fs.existsSync(changelogPath)) {
    return null;
  }

  const changelogContent = fs.readFileSync(changelogPath, 'utf8');
  const lines = changelogContent.split('\n').map(line => line.replace(/\r$/, ''));

  const versions = [];
  let currentVersion = null;
  let currentSection = 'General';
  let sections = {};

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Match version headers (## 0.1.0)
    const versionMatch = line.match(/^##\s+([0-9.]+)\s*$/);
    if (versionMatch) {
      if (currentVersion && Object.keys(sections).length > 0) {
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

    if (!currentVersion) continue;
    
    if (line.match(/^##\s+/)) {
      break;
    }

    // Match section headers (### and ####)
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
      if (item && !item.startsWith('#')) {
        if (!sections[currentSection]) {
          sections[currentSection] = [];
        }
        sections[currentSection].push(item);
      }
    }
  }

  // Save last version
  if (currentVersion && Object.keys(sections).length > 0) {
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

  return {
    packageName,
    versions
  };
}

// Discover and parse all package changelogs
const packagesDir = path.join(monorepoRoot, 'packages');
const allPackages = [];
const packageIcons = {
  'reactui': '📦',
  'design-tokens': '🎨',
  'shad-icons': '✨',
  'icons': '🎭'
};

if (fs.existsSync(packagesDir)) {
  const dirs = fs.readdirSync(packagesDir, { withFileTypes: true });
  
  dirs.forEach(dir => {
    if (dir.isDirectory()) {
      const changelogPath = path.join(packagesDir, dir.name, 'CHANGELOG.md');
      const result = parseChangelog(changelogPath, dir.name);
      
      if (result && result.versions.length > 0) {
        allPackages.push(result);
        const icon = packageIcons[dir.name] || '📦';
        console.log(`${icon} ${dir.name}: ${result.versions.length} version(s)`);
        result.versions.forEach(v => {
          const sectionNames = Object.keys(v.sections);
          const totalItems = Object.values(v.sections).reduce((sum, items) => sum + items.length, 0);
          console.log(`   └─ v${v.version} (${sectionNames.length} sections, ${totalItems} items)`);
        });
      }
    }
  });
}

console.log(`\n✅ Discovered ${allPackages.length} packages with changelogs\n`);

if (allPackages.length === 0) {
  console.error('❌ No CHANGELOG.md files found!');
  process.exit(1);
}

// Helper function for package icon
function getPackageIcon(packageName) {
  return packageIcons[packageName] || '📦';
}

// Helper function to get color scheme for section
function getSectionColors(sectionTitle) {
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
  
  return { bgColor, textColor, badgeBg };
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
          <h1 className="sb-unstyled text-5xl font-bold text-slate-900">C4 Design System Changelog</h1>
          <p className="sb-unstyled text-lg text-slate-600">Track all updates, features, and improvements across all packages</p>
          <div className="sb-unstyled flex flex-wrap gap-2 pt-2">
`;

// Add package badges
allPackages.forEach(pkg => {
  const icon = getPackageIcon(pkg.packageName);
  mdx += `            <span className="sb-unstyled px-3 py-1 bg-slate-200 text-slate-700 text-xs font-semibold rounded-full">${icon} ${pkg.packageName}</span>\n`;
});

mdx += `          </div>
        </div>
      </div>

      {/* Changelog Content */}
      <div className="sb-unstyled max-w-6xl mx-auto space-y-8">
`;

// Generate sections for each package
let allVersions = [];
allPackages.forEach(pkg => {
  pkg.versions.forEach(version => {
    allVersions.push({
      ...version,
      packageName: pkg.packageName
    });
  });
});

// Sort by version number (descending)
allVersions.sort((a, b) => {
  const versionA = a.version.split('.').map(Number);
  const versionB = b.version.split('.').map(Number);
  for (let i = 0; i < Math.max(versionA.length, versionB.length); i++) {
    const partA = versionA[i] || 0;
    const partB = versionB[i] || 0;
    if (partA !== partB) return partB - partA;
  }
  return 0;
});

// Add each version
allVersions.forEach((versionObj, index) => {
  const { version, sections, packageName } = versionObj;
  const isLatest = index === 0;
  const icon = getPackageIcon(packageName);
  
  mdx += `
        {/* ${packageName} Version ${version} */}
        <div className="sb-unstyled bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all">
          {/* Version Header - Using Primary Color */}
          <div className="sb-unstyled bg-linear-to-r from-blue-600 to-blue-700 px-8 py-6 border-b border-blue-800">
            <div className="sb-unstyled flex items-center justify-between gap-4 flex-wrap">
              <div className="sb-unstyled space-y-2">
                <div className="sb-unstyled flex items-center gap-3">
                  <h2 className="sb-unstyled text-3xl font-bold text-white">${icon} ${packageName}</h2>
                  <span className="sb-unstyled text-white text-2xl font-semibold">v${version}</span>
                </div>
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
            <div className="sb-unstyled grid grid-cols-1 lg:grid-cols-2 gap-6">
`;

  // Add sections as cards
  const sectionEntries = Object.entries(sections);
  sectionEntries.forEach(([sectionTitle, items]) => {
    if (items.length === 0) return;
    
    const itemCount = items.length;
    const colors = getSectionColors(sectionTitle);
    
    mdx += `
              {/* ${sectionTitle} Section Card */}
              <div className="sb-unstyled ${colors.bgColor} border rounded-xl p-6 hover:shadow-md transition-all">
                <div className="sb-unstyled space-y-4">
                  <div className="sb-unstyled flex items-center justify-between gap-3">
                    <h3 className="sb-unstyled text-base font-bold ${colors.textColor}">${sectionTitle}</h3>
                    <span className="sb-unstyled text-xs ${colors.badgeBg} ${colors.textColor} px-3 py-1 rounded-full font-semibold shrink-0">${itemCount}</span>
                  </div>
                  <ul className="sb-unstyled space-y-2">
`;

    items.slice(0, 5).forEach(item => {
      const escapedItem = item
        .replace(/\\/g, '\\\\')
        .replace(/'/g, "\\'")
        .replace(/\{/g, '\\{')
        .replace(/\}/g, '\\}')
        .substring(0, 85);
      
      mdx += `
                    <li className="sb-unstyled flex items-start gap-2 text-sm ${colors.textColor}">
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

            {/* Detailed List */}
            <div className="sb-unstyled border-t border-slate-200 pt-8">
              <h3 className="sb-unstyled text-lg font-bold text-slate-900 mb-4">All Changes</h3>
              <div className="sb-unstyled grid grid-cols-1 lg:grid-cols-2 gap-6">
`;

  // Detailed list by section
  sectionEntries.forEach(([sectionTitle, items]) => {
    if (items.length === 0) return;
    
    const colors = getSectionColors(sectionTitle);

    mdx += `
                <div className="sb-unstyled">
                  <h4 className="sb-unstyled text-sm font-semibold ${colors.textColor} mb-3">${sectionTitle}</h4>
                  <ul className="sb-unstyled space-y-2">
`;

    items.forEach(item => {
      const escapedItem = item
        .replace(/\\/g, '\\\\')
        .replace(/'/g, "\\'")
        .replace(/\{/g, '\\{')
        .replace(/\}/g, '\\}');
      
      mdx += `
                    <li className="sb-unstyled flex items-start gap-2 text-xs text-slate-600">
                      <span className="sb-unstyled text-slate-400">▸</span>
                      <span>${escapedItem}</span>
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
});

mdx += `
      </div>

      {/* Footer */}
      <div className="sb-unstyled max-w-6xl mx-auto mt-16 text-center text-slate-600">
        <p className="sb-unstyled text-sm">For more information, visit <a href="https://bitbucket.i2cinc.com/projects/GRAP/repos/c4-design-system/browse" className="sb-unstyled text-blue-600 hover:underline">Bitbucket</a></p>
      </div>
    </div>
  );
};

export default ChangelogViewer;
`;

// Ensure output directory exists
const outputDir = path.dirname(outputPath);
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Write the MDX file
fs.writeFileSync(outputPath, mdx);

console.log(`✅ Changelog converted successfully!`);
console.log(`📝 Created: ${outputPath}`);
console.log(`📊 Total versions: ${allVersions.length}`);
console.log(`\n✨ Done! Run "pnpm run storybook" to view changes.`);
