#!/usr/bin/env node

/**
 * Script to copy 404.html template to storybook-static after build
 */

const fs = require('fs');
const path = require('path');

const templatePath = path.join(__dirname, '..', '404.html');
const outputDir = path.join(__dirname, '..', 'storybook-static');
const outputPath = path.join(outputDir, '404.html');

try {
  // Check if template exists
  if (!fs.existsSync(templatePath)) {
    console.error('❌ 404.html not found!');
    process.exit(1);
  }

  // Check if output directory exists
  if (!fs.existsSync(outputDir)) {
    console.error('❌ storybook-static directory not found. Build Storybook first!');
    process.exit(1);
  }

  // Copy the file
  fs.copyFileSync(templatePath, outputPath);
  console.log('✅ Successfully copied 404.html to storybook-static/');
} catch (error) {
  console.error('❌ Error copying 404.html:', error.message);
  process.exit(1);
}
