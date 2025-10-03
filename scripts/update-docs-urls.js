#!/usr/bin/env node

/**
 * Update Documentation URLs Script
 * Replaces hardcoded localhost URLs with environment-aware URLs in documentation
 */

const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Import URL utilities
const {
  getStorybookUrl,
  getDemoUrl, 
  getStorybookDocsUrl,
  STORYBOOK_URLS
} = require('./url-config.js');

// Files to update with their URL patterns
const filesToUpdate = [
  {
    file: 'README.md',
    patterns: [
      {
        search: /Storybook: http:\/\/localhost:6006\//g,
        replace: () => `Storybook: ${getStorybookUrl()}/`
      },
      {
        search: /Demo app: http:\/\/localhost:3000\//g, 
        replace: () => `Demo app: ${getDemoUrl()}/`
      },
      {
        search: /\[Storybook\]\(http:\/\/localhost:6006\/\)/g,
        replace: () => `[Storybook](${getStorybookUrl()})`
      }
    ]
  },
  {
    file: 'QUICK-START.md',
    patterns: [
      {
        search: /\[Storybook\]\(http:\/\/localhost:6006\/\)/g,
        replace: () => `[Storybook](${getStorybookUrl()})`
      }
    ]
  },
  {
    file: 'packages/reactui/README.md',
    patterns: [
      {
        search: /Storybook will be available at http:\/\/localhost:6006\//g,
        replace: () => `Storybook will be available at ${getStorybookUrl()}/`
      },
      {
        search: /\[Storybook Documentation\]\(http:\/\/localhost:6006\/\)/g,
        replace: () => `[Storybook Documentation](${getStorybookUrl()})`
      },
      {
        search: /\[Storybook Design Tokens documentation\]\(http:\/\/localhost:6006\/\?path=\/docs\/foundation-design-tokens--docs\)/g,
        replace: () => `[Storybook Design Tokens documentation](${STORYBOOK_URLS.DESIGN_TOKENS()})`
      },
      {
        search: /\[Storybook Theming docs\]\(http:\/\/localhost:6006\/\?path=\/docs\/foundation-theming-customization--docs\)/g,
        replace: () => `[Storybook Theming docs](${STORYBOOK_URLS.THEMING()})`
      }
    ]
  }
];

/**
 * Update a single file with URL patterns
 */
function updateFile(filePath, patterns) {
  if (!fs.existsSync(filePath)) {
    console.log(`⚠️  File not found: ${filePath}`);
    return;
  }

  let content = fs.readFileSync(filePath, 'utf8');
  let updated = false;

  patterns.forEach(({ search, replace }) => {
    const newContent = content.replace(search, replace());
    if (newContent !== content) {
      content = newContent;
      updated = true;
    }
  });

  if (updated) {
    fs.writeFileSync(filePath, content);
    console.log(`✅ Updated: ${filePath}`);
  } else {
    console.log(`📄 No changes needed: ${filePath}`);
  }
}

/**
 * Main execution
 */
function main() {
  console.log('🔄 Updating documentation URLs...');
  console.log(`📍 Storybook URL: ${getStorybookUrl()}`);
  console.log(`📍 Demo URL: ${getDemoUrl()}`);
  console.log('');

  filesToUpdate.forEach(({ file, patterns }) => {
    const fullPath = path.resolve(file);
    updateFile(fullPath, patterns);
  });

  console.log('');
  console.log('✨ Documentation URLs updated!');
  console.log('');
  console.log('💡 To use different URLs:');
  console.log('   1. Update .env file with your URLs');
  console.log('   2. Run this script again: node scripts/update-docs-urls.js');
}

if (require.main === module) {
  main();
}

module.exports = {
  updateFile,
  filesToUpdate
};