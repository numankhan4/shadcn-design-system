#!/usr/bin/env node
/**
 * Verify Storybook Setup
 * Checks that all required files and dependencies are in place
 */

const fs = require('fs');
const path = require('path');

const checks = [];
let passed = 0;
let failed = 0;

function check(name, condition, error) {
  if (condition) {
    console.log(`✅ ${name}`);
    passed++;
    checks.push({ name, status: 'pass' });
  } else {
    console.log(`❌ ${name}`);
    if (error) console.log(`   ${error}`);
    failed++;
    checks.push({ name, status: 'fail', error });
  }
}

console.log('\n🔍 Verifying Storybook Setup...\n');

// Check directory structure
check(
  'Stories directory exists',
  fs.existsSync(path.join(__dirname, '../stories')),
  'Missing stories directory'
);

check(
  '.storybook config directory exists',
  fs.existsSync(path.join(__dirname, '../.storybook')),
  'Missing .storybook directory'
);

check(
  'Components/variants directory exists',
  fs.existsSync(path.join(__dirname, '../components/variants')),
  'Missing components/variants directory'
);

// Check configuration files
check(
  'Storybook main.ts exists',
  fs.existsSync(path.join(__dirname, '../.storybook/main.ts')),
  'Missing .storybook/main.ts'
);

check(
  'Storybook preview.ts exists',
  fs.existsSync(path.join(__dirname, '../.storybook/preview.ts')),
  'Missing .storybook/preview.ts'
);

check(
  'package.json exists',
  fs.existsSync(path.join(__dirname, '../package.json')),
  'Missing package.json'
);

check(
  'tsconfig.json exists',
  fs.existsSync(path.join(__dirname, '../tsconfig.json')),
  'Missing tsconfig.json'
);

// Check workspace dependencies
const packageJson = require('../package.json');

check(
  '@c4/reactui dependency',
  packageJson.dependencies && packageJson.dependencies['@c4/reactui'],
  'Missing @c4/reactui in dependencies'
);

check(
  '@c4/design-tokens dependency',
  packageJson.dependencies && packageJson.dependencies['@c4/design-tokens'],
  'Missing @c4/design-tokens in dependencies'
);

check(
  '@c4/shad-icons dependency',
  packageJson.dependencies && packageJson.dependencies['@c4/shad-icons'],
  'Missing @c4/shad-icons in dependencies'
);

// Check Storybook dependencies
check(
  'Storybook react devDependency',
  packageJson.devDependencies && packageJson.devDependencies['@storybook/react'],
  'Missing @storybook/react in devDependencies'
);

check(
  'Storybook react-vite devDependency',
  packageJson.devDependencies && packageJson.devDependencies['@storybook/react-vite'],
  'Missing @storybook/react-vite in devDependencies'
);

// Check scripts
check(
  'Scripts exist',
  packageJson.scripts && Object.keys(packageJson.scripts).length > 0,
  'No scripts defined in package.json'
);

// Check story files
const storiesDir = path.join(__dirname, '../stories');
let storyCount = 0;

function countStories(dir) {
  if (!fs.existsSync(dir)) return 0;
  
  const items = fs.readdirSync(dir, { withFileTypes: true });
  let count = 0;
  
  for (const item of items) {
    const fullPath = path.join(dir, item.name);
    if (item.isDirectory()) {
      count += countStories(fullPath);
    } else if (item.name.endsWith('.stories.tsx') || item.name.endsWith('.stories.ts')) {
      count++;
    }
  }
  
  return count;
}

storyCount = countStories(storiesDir);

check(
  `Story files found (${storyCount} stories)`,
  storyCount > 0,
  'No story files found'
);

// Check variant components
const variantsDir = path.join(__dirname, '../components/variants');
let variantCount = 0;

if (fs.existsSync(variantsDir)) {
  const variants = fs.readdirSync(variantsDir, { withFileTypes: true })
    .filter(item => item.isDirectory());
  variantCount = variants.length;
}

check(
  `Variant components (${variantCount} variants)`,
  variantCount > 0,
  'No variant components found'
);

// Check scripts
check(
  'sync-tokens script exists',
  fs.existsSync(path.join(__dirname, 'sync-tokens-to-storybook.js')),
  'Missing sync-tokens-to-storybook.js script'
);

check(
  'generate-component-stats script exists',
  fs.existsSync(path.join(__dirname, 'generate-component-stats.js')),
  'Missing generate-component-stats.js script'
);

// Check if reactui is built (optional)
const reactuiDist = path.join(__dirname, '../../../packages/reactui/dist');
const reactuiBuilt = fs.existsSync(reactuiDist) && 
                     fs.existsSync(path.join(reactuiDist, 'src/index.js'));

if (reactuiBuilt) {
  console.log(`✅ @c4/reactui is built`);
  passed++;
} else {
  console.log(`⚠️  @c4/reactui not built (will need to build before running)`);
}

// Summary
console.log('\n' + '='.repeat(50));
console.log(`\n📊 Summary: ${passed} passed, ${failed} failed\n`);

if (failed === 0) {
  console.log('✨ All checks passed! Storybook is ready.\n');
  if (!reactuiBuilt) {
    console.log('📝 Next steps:');
    console.log('   1. Build @c4/reactui: pnpm --filter @c4/reactui build');
    console.log('   2. Run Storybook: pnpm --filter storybook storybook\n');
  } else {
    console.log('📝 Ready to run:');
    console.log('   pnpm --filter storybook storybook\n');
  }
  process.exit(0);
} else {
  console.log('❌ Setup incomplete. Please fix the issues above.\n');
  process.exit(1);
}
