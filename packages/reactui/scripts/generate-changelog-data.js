#!/usr/bin/env node

/**
 * Generate changelog data as JSON from all package CHANGELOGs
 * Creates a lightweight JSON file that can be imported by Changelog.mdx
 * 
 * Usage: npm run generate:changelog-data (from packages/reactui)
 * or: node packages/reactui/scripts/generate-changelog-data.js (from monorepo root)
 */

const fs = require('fs');
const path = require('path');

// Determine the correct monorepo root
let monorepoRoot = process.cwd();
if (!fs.existsSync(path.join(monorepoRoot, 'packages'))) {
  monorepoRoot = path.join(process.cwd(), '..', '..');
}

const outputPath = path.join(monorepoRoot, 'packages/reactui/src/stories/Introduction/changelog-data.json');

console.log('📦 Generating changelog data from all packages...');
console.log(`📂 Monorepo root: ${monorepoRoot}\n`);

// Function to parse a single changelog file
function parseChangelog(changelogPath, packageName) {
  if (!fs.existsSync(changelogPath)) {
    console.log(`  ⚠️  ${packageName} - No CHANGELOG.md found`);
    return [];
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
            sections: sections,
            packageName: packageName
          });
        }
      }
      currentVersion = versionMatch[1].trim();
      sections = {};
      currentSection = 'General';
      continue;
    }

    if (!currentVersion) continue;

    // Match section headers (### and ####)
    const sectionMatch = line.match(/^#{3,4}\s+(.+?)$/);
    if (sectionMatch) {
      currentSection = sectionMatch[1].trim();
      if (!sections[currentSection]) {
        sections[currentSection] = [];
      }
      continue;
    }

    // Capture bullet points (- or *)
    if (line.match(/^\s*[-*]\s+/)) {
      const itemText = line.replace(/^\s*[-*]\s+/, '').trim();
      if (itemText && currentSection) {
        if (!sections[currentSection]) {
          sections[currentSection] = [];
        }
        sections[currentSection].push(itemText);
      }
    }
  }

  // Don't forget the last version
  if (currentVersion && Object.keys(sections).length > 0) {
    Object.keys(sections).forEach(key => {
      if (sections[key].length === 0) delete sections[key];
    });
    
    if (Object.keys(sections).length > 0) {
      versions.push({
        version: currentVersion,
        sections: sections,
        packageName: packageName
      });
    }
  }

  return versions;
}

// Package configurations
const packages = [
  { name: 'reactui', path: 'packages/reactui/CHANGELOG.md', icon: '📦' },
  { name: 'design-tokens', path: 'packages/design-tokens/CHANGELOG.md', icon: '🎨' },
  { name: 'shad-icons', path: 'packages/shad-icons/CHANGELOG.md', icon: '✨' },
  { name: 'component-variants', path: 'packages/component-variants/CHANGELOG.md', icon: '🧩' }
];

// Parse all changelogs
const allVersions = [];
let discoveredCount = 0;

packages.forEach(pkg => {
  const changelogPath = path.join(monorepoRoot, pkg.path);
  const versions = parseChangelog(changelogPath, pkg.name);
  
  if (versions.length > 0) {
    console.log(`✅ ${pkg.name} - Found ${versions.length} version(s)`);
    versions.forEach(v => {
      v.icon = pkg.icon;
      allVersions.push(v);
      discoveredCount++;
    });
  }
});

// Sort versions by semantic versioning (descending)
allVersions.sort((a, b) => {
  if (!a.version || !b.version) return 0;
  
  const parseVersion = (versionStr) => {
    return versionStr.split('.').map(p => parseInt(p, 10) || 0);
  };
  
  const aParts = parseVersion(a.version);
  const bParts = parseVersion(b.version);
  
  for (let i = 0; i < Math.max(aParts.length, bParts.length); i++) {
    const aVal = aParts[i] || 0;
    const bVal = bParts[i] || 0;
    if (aVal !== bVal) {
      return bVal - aVal;
    }
  }
  return 0;
});

// Write output JSON
fs.writeFileSync(outputPath, JSON.stringify(allVersions, null, 2), 'utf8');

console.log(`\n✅ Successfully generated changelog data!`);
console.log(`📊 Total versions: ${discoveredCount}`);
console.log(`📝 Output: ${outputPath}\n`);
