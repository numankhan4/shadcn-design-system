#!/usr/bin/env node

/**
 * Resolve workspace:* references to actual versions before publishing
 * Usage:
 *   node scripts/publish.js resolve
 *   node scripts/publish.js restore
 */

const fs = require('fs');
const path = require('path');

const PACKAGES = [
  { name: '@c4/design-tokens', dir: 'packages/design-tokens' },
  { name: '@c4/shad-icons', dir: 'packages/shad-icons' },
  { name: '@c4/reactui', dir: 'packages/reactui' },
  { name: '@c4/component-variants', dir: 'packages/component-variants' }
];

function getPackageVersions() {
  const versions = {};
  PACKAGES.forEach(pkg => {
    const pkgJsonPath = path.join(process.cwd(), pkg.dir, 'package.json');
    const pkgJson = JSON.parse(fs.readFileSync(pkgJsonPath, 'utf-8'));
    versions[pkg.name] = pkgJson.version;
  });
  return versions;
}

function resolveWorkspaceDeps(isResolving = true) {
  const versions = getPackageVersions();
  
  PACKAGES.forEach(pkg => {
    const pkgJsonPath = path.join(process.cwd(), pkg.dir, 'package.json');
    const pkgJson = JSON.parse(fs.readFileSync(pkgJsonPath, 'utf-8'));
    
    let modified = false;

    if (pkgJson.dependencies) {
      Object.keys(pkgJson.dependencies).forEach(dep => {
        if (versions[dep]) {
          const currentValue = pkgJson.dependencies[dep];
          const targetValue = isResolving ? `^${versions[dep]}` : 'workspace:*';
          
          if (currentValue !== targetValue) {
            pkgJson.dependencies[dep] = targetValue;
            modified = true;
          }
        }
      });
    }

    if (modified) {
      fs.writeFileSync(pkgJsonPath, JSON.stringify(pkgJson, null, 2) + '\n');
      const action = isResolving ? 'Resolved' : 'Restored';
      console.log(`✅ ${action} workspace deps in ${pkg.name}`);
    }
  });
}

const command = process.argv[2];

if (command === 'resolve') {
  console.log('📦 Resolving workspace:* references to versions...\n');
  resolveWorkspaceDeps(true);
  console.log('\n✅ Workspace references resolved for publishing');
} else if (command === 'restore') {
  console.log('🔄 Restoring workspace:* references...\n');
  resolveWorkspaceDeps(false);
  console.log('\n✅ Workspace references restored');
} else {
  console.error('Usage: node scripts/publish.js [resolve|restore]');
  process.exit(1);
}
