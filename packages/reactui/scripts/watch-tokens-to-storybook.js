#!/usr/bin/env node
/**
 * Watch and Sync Design Tokens to Storybook Manager
 * 
 * This script watches the design tokens CSS file and automatically
 * syncs changes to the Storybook manager, ensuring real-time updates
 * during development.
 * 
 * Usage: node scripts/watch-tokens-to-storybook.js
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Paths
const TOKENS_SOURCE = path.resolve(__dirname, '../../design-tokens/dist/tokens.css');

console.log('👀 Watching design tokens for changes...\n');
console.log(`   Watching: ${path.relative(process.cwd(), TOKENS_SOURCE)}\n`);
console.log('Press Ctrl+C to stop watching.\n');

// Initial sync
try {
  execSync('node scripts/sync-tokens-to-storybook.js', { stdio: 'inherit', cwd: __dirname + '/..' });
} catch (error) {
  console.error('❌ Initial sync failed:', error.message);
}

// Watch for changes
let timeout;
fs.watch(path.dirname(TOKENS_SOURCE), (eventType, filename) => {
  if (filename === 'tokens.css') {
    // Debounce: wait 300ms before syncing to avoid multiple rapid syncs
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      console.log('\n🔄 Tokens changed, re-syncing...\n');
      try {
        execSync('node scripts/sync-tokens-to-storybook.js', { stdio: 'inherit', cwd: __dirname + '/..' });
        console.log('✨ Tokens synced! Changes will be visible after Storybook refresh.\n');
      } catch (error) {
        console.error('❌ Sync failed:', error.message);
      }
    }, 300);
  }
});
