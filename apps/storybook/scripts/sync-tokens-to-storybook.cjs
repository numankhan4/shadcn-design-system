#!/usr/bin/env node
/**
 * Sync Design Tokens to Storybook Manager
 * 
 * This script copies the design tokens CSS from @c4/design-tokens
 * to the Storybook manager CSS file, ensuring the manager UI
 * always uses the latest token values.
 * 
 * Usage: node scripts/sync-tokens-to-storybook.js
 */

const fs = require('fs');
const path = require('path');

// Paths - resolve from node_modules for standalone deployment
const TOKENS_SOURCE = path.resolve(__dirname, '../node_modules/@c4/design-tokens/dist/tokens.theme.css');
const MANAGER_TOKENS_DEST = path.resolve(__dirname, '../.storybook/static/manager-tokens.css');
const BACKUP_DEST = path.resolve(__dirname, '../.storybook/manager-tokens.css');

// Header comment for generated file
const HEADER = `/**
 * Design Tokens for Storybook Manager UI
 * 
 * This file is auto-generated from @c4/design-tokens
 * DO NOT EDIT MANUALLY - Run 'npm run sync-tokens' to update
 * 
 * Last synced: ${new Date().toISOString()}
 */

`;

/**
 * Main sync function
 */
function syncTokens() {
  console.log('🎨 Syncing design tokens to Storybook manager...\n');

  // Check if source tokens file exists
  if (!fs.existsSync(TOKENS_SOURCE)) {
    console.error('❌ Error: Design tokens file not found!');
    console.error(`   Expected at: ${TOKENS_SOURCE}`);
    console.error('\n💡 Please build @c4/design-tokens first:');
    console.error('   pnpm --filter @c4/design-tokens run build\n');
    process.exit(1);
  }

  try {
    // Read the tokens CSS
    let tokensContent = fs.readFileSync(TOKENS_SOURCE, 'utf-8');
    
    // Remove Tailwind imports for manager UI (not needed, causes esbuild issues)
    // Manager only needs the CSS custom properties, not Tailwind utilities
    tokensContent = tokensContent
      .replace(/@import\s+"tailwindcss[^"]*";\s*/g, '')
      .replace(/@import\s+'tailwindcss[^']*';\s*/g, '')
      .replace(/@import\s+"tw-animate-css[^"]*";\s*/g, '')
      .replace(/@import\s+'tw-animate-css[^']*';\s*/g, '');
    
    // Create the new manager tokens file with header
    const managerTokensContent = HEADER + tokensContent;
    
    // Ensure directories exist
    const staticDir = path.dirname(MANAGER_TOKENS_DEST);
    if (!fs.existsSync(staticDir)) {
      fs.mkdirSync(staticDir, { recursive: true });
    }
    
    // Write to static directory (primary location for Storybook to serve)
    fs.writeFileSync(MANAGER_TOKENS_DEST, managerTokensContent, 'utf-8');
    
    // Also write backup to .storybook directory for reference
    fs.writeFileSync(BACKUP_DEST, managerTokensContent, 'utf-8');
    
    console.log('✅ Successfully synced design tokens!');
    console.log(`   Source: ${path.relative(process.cwd(), TOKENS_SOURCE)}`);
    console.log(`   Destination: ${path.relative(process.cwd(), MANAGER_TOKENS_DEST)}`);
    console.log(`   Backup: ${path.relative(process.cwd(), BACKUP_DEST)}`);
    console.log(`   Size: ${(tokensContent.length / 1024).toFixed(2)} KB\n`);
    
    // Count the number of CSS variables
    const varCount = (tokensContent.match(/--[\w-]+:/g) || []).length;
    console.log(`📊 Synced ${varCount} CSS custom properties\n`);
    
  } catch (error) {
    console.error('❌ Error syncing tokens:', error.message);
    process.exit(1);
  }
}

// Run the sync
syncTokens();
