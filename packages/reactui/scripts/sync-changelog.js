#!/usr/bin/env node

/**
 * Sync CHANGELOG.md to Storybook Changelog.mdx
 * 
 * This script reads the generated CHANGELOG.md files from packages
 * and updates the Storybook Changelog.mdx with the latest changes.
 * 
 * Run after: pnpm changeset:version
 */

const fs = require('fs');
const path = require('path');

const PACKAGES_DIR = path.join(__dirname, '..');
const STORYBOOK_CHANGELOG = path.join(
  PACKAGES_DIR,
  'src/stories/Introduction/Changelog.mdx'
);
const PACKAGE_CHANGELOG = path.join(PACKAGES_DIR, 'CHANGELOG.md');

// Header template for Storybook
const STORYBOOK_HEADER = `import { Meta } from '@storybook/blocks';

<Meta title="Introduction/Changelog" />

# 📝 Changelog

All notable changes to the C4 Design System are automatically documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## Quick Links

- 📦 [NPM Package - @c4/reactui](https://npmjs.com/@c4/reactui)
- 📦 [NPM Package - @c4/design-tokens](https://npmjs.com/@c4/design-tokens)
- 📦 [NPM Package - @c4/icons](https://npmjs.com/@c4/icons)
- 🐛 [Report Issues](https://github.com/your-org/c4-monorepo/issues)
- 💬 [Discussions](https://github.com/your-org/c4-monorepo/discussions)

---

<div style={{
  padding: '1.5rem',
  marginBottom: '2rem',
  background: 'var(--color-background-subtle)',
  borderRadius: '0.5rem',
  borderLeft: '4px solid var(--color-primary)'
}}>

### 📝 About This Changelog

This changelog is **automatically generated** from our changesets.

**Last Updated**: ${new Date().toISOString().split('T')[0]}

View package-specific changelogs:
- [ReactUI CHANGELOG.md](https://github.com/your-org/c4-monorepo/blob/main/packages/reactui/CHANGELOG.md)
- [Design Tokens CHANGELOG.md](https://github.com/your-org/c4-monorepo/blob/main/packages/design-tokens/CHANGELOG.md)
- [Icons CHANGELOG.md](https://github.com/your-org/c4-monorepo/blob/main/packages/icons/CHANGELOG.md)

</div>

---

`;

function syncChangelog() {
  try {
    console.log('🔄 Syncing CHANGELOG.md to Storybook...');

    // Check if CHANGELOG.md exists
    if (!fs.existsSync(PACKAGE_CHANGELOG)) {
      console.log('⚠️  No CHANGELOG.md found. Run `pnpm changeset:version` first.');
      console.log(`   Expected at: ${PACKAGE_CHANGELOG}`);
      return;
    }

    // Read CHANGELOG.md
    const changelogContent = fs.readFileSync(PACKAGE_CHANGELOG, 'utf8');

    // Remove the markdown title (# @c4/reactui) if it exists
    const cleanedChangelog = changelogContent
      .replace(/^# @c4\/reactui\n\n/m, '')
      .replace(/^# @c4\/design-tokens\n\n/m, '')
      .replace(/^# @c4\/icons\n\n/m, '');

    // Combine header with changelog content
    const storybookContent = STORYBOOK_HEADER + cleanedChangelog;

    // Write to Storybook
    fs.writeFileSync(STORYBOOK_CHANGELOG, storybookContent, 'utf8');

    console.log('✅ Changelog synced successfully!');
    console.log(`   From: ${PACKAGE_CHANGELOG}`);
    console.log(`   To:   ${STORYBOOK_CHANGELOG}`);
  } catch (error) {
    console.error('❌ Error syncing changelog:', error.message);
    process.exit(1);
  }
}

// Run the sync
syncChangelog();
