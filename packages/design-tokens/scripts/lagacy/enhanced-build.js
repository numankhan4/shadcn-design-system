const fs = require('fs');
const path = require('path');
const chokidar = require('chokidar');

/**
 * Enhanced Build Integration for Design Tokens
 * 
 * This script provides:
 * 1. Automatic CSS copying for seamless imports
 * 2. Watch mode for hot-reload during development
 * 3. Token validation and error reporting
 */

class TokenBuildSystem {
  constructor() {
    this.sourceDir = path.join(__dirname, '../dist/platforms');
    this.targetDirs = {
      'reactui': path.join(__dirname, '../../reactui/src/tokens-generated'),
    };
    this.isWatching = false;
  }

  /**
   * Copy platform files to target directories for easy importing
   */
  async copyPlatformFiles() {
    console.log('📦 Copying design tokens to consuming packages...');
    
    // Ensure target directories exist
    Object.values(this.targetDirs).forEach(dir => {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
    });

    try {
      // Copy CSS file for reactui
      const cssSource = path.join(this.sourceDir, 'css/tokens.css');
      const cssTarget = path.join(this.targetDirs['reactui'], 'tokens.css');
      
      if (fs.existsSync(cssSource)) {
        fs.copyFileSync(cssSource, cssTarget);
        console.log('✅ CSS tokens copied to reactui');
      }

      // Copy JS file for advanced integrations
      const jsSource = path.join(this.sourceDir, 'js/tokens.js');
      const jsTarget = path.join(this.targetDirs['reactui'], 'tokens.js');
      
      if (fs.existsSync(jsSource)) {
        fs.copyFileSync(jsSource, jsTarget);
        console.log('✅ JS tokens copied to reactui');
      }

      // Note: Tailwind theme is now imported directly from @c4/design-tokens
      // No need to copy files - eliminates duplication!

      // Create index file for easy importing
      const indexContent = `/**
 * Generated Design Tokens
 * Auto-generated from @c4/design-tokens
 * 
 * This file is automatically updated when tokens change.
 * Do not edit manually.
 */

/* Export for JavaScript usage */
export * from './tokens.js';

/* Note: CSS Custom Properties are available in './tokens.css' */
/* Import in your CSS: @import './tokens-generated/tokens.css'; */
`;
      
      const indexTarget = path.join(this.targetDirs['reactui'], 'index.ts');
      fs.writeFileSync(indexTarget, indexContent);
      console.log('✅ Token index file generated');

    } catch (error) {
      console.error('❌ Failed to copy platform files:', error.message);
      throw error;
    }
  }

  /**
   * Validate tokens for common issues
   */
  validateTokens() {
    console.log('🔍 Validating design tokens...');
    
    try {
      const { baseTokens } = require('../dist/core/tokens.js');
      const { themes } = require('../dist/index.js');
      
      let hasErrors = false;
      const errors = [];
      
      // Validate base tokens
      Object.entries(baseTokens).forEach(([token, value]) => {
        if (!value || value.trim() === '') {
          errors.push(`❌ Empty token value: ${token}`);
          hasErrors = true;
        }

        // Validate color format (oklch values)
        if (token !== 'radius' && typeof value === 'string') {
          const oklchPattern = /^oklch\((\d+(\.\d+)?)(\s+\d+(\.\d+)?)(\s+\d+(\.\d+)?)(\s*)\)$/;
          if (!oklchPattern.test(value.trim())) {
            errors.push(`❌ Token ${token} must be in oklch format (e.g. 'oklch(0.95 0.03 215)'), got: ${value}`);
            hasErrors = true;
          }
        }
      });

      // Validate theme completeness
      Object.entries(themes).forEach(([themeName, theme]) => {
        const requiredTokens = ['background', 'foreground', 'primary', 'primary-foreground'];
        requiredTokens.forEach(requiredToken => {
          if (!theme.cssVars[`--${requiredToken}`]) {
            errors.push(`❌ Missing required token in ${themeName}: ${requiredToken}`);
            hasErrors = true;
          }
        });
      });

      if (errors.length > 0) {
        console.log('\n🚨 Token Validation Results:');
        errors.forEach(error => console.log(error));
      }

      if (hasErrors) {
        console.log('❌ Token validation failed with errors');
        return false;
      } else {
        console.log('✅ All tokens are valid');
        return true;
      }

    } catch (error) {
      console.error('❌ Token validation failed:', error.message);
      return false;
    }
  }

  /**
   * Start watching for changes in development mode
   */
  startWatchMode() {
    if (this.isWatching) return;
    
    console.log('👀 Starting watch mode for design tokens...');
    this.isWatching = true;

    const watcher = chokidar.watch([
      path.join(__dirname, '../src/**/*.ts')
    ], {
      ignored: /node_modules/,
      persistent: true
    });

    watcher.on('change', async (filePath) => {
      const relativePath = path.relative(__dirname, filePath);
      console.log(`\n🔄 Token change detected: ${relativePath}`);
      try {
        // Step 0: Run full build pipeline to regenerate dist and platform files
        const { execSync } = require('child_process');
        execSync('npm run build', { cwd: path.join(__dirname, '..'), stdio: 'inherit' });
        // Re-run enhanced build pipeline (copy, validate, etc.)
        await this.build(false); // false = don't start watch again
        console.log('✅ Tokens updated successfully');
        // Notify other processes that tokens have changed
        this.notifyTokenUpdate();
      } catch (error) {
        console.error('❌ Failed to update tokens:', error.message);
      }
    });

    console.log('✅ Watch mode active - tokens will auto-update on changes');
  }

  /**
   * Notify consuming packages that tokens have been updated
   */
  notifyTokenUpdate() {
    // Create a timestamp file that consuming packages can watch
    const notifyFile = path.join(this.targetDirs['reactui'], '.tokens-updated');
    fs.writeFileSync(notifyFile, Date.now().toString());
  }

  /**
   * Complete build process
   */
  async build(startWatch = false) {
    console.log('🏗️  Enhanced Design Token Build Starting...\n');
    
    try {
      // Step 1: Run token validation
      if (!this.validateTokens()) {
        throw new Error('Token validation failed');
      }

      // Step 2: Copy platform files to consuming packages
      await this.copyPlatformFiles();

      // Step 3: Start watch mode if requested
      if (startWatch) {
        this.startWatchMode();
      }

      console.log('\n🎉 Enhanced build completed successfully!');
      
    } catch (error) {
      console.error('\n❌ Enhanced build failed:', error.message);
      process.exit(1);
    }
  }
}

// CLI Interface
const buildSystem = new TokenBuildSystem();

if (require.main === module) {
  const args = process.argv.slice(2);
  const isWatch = args.includes('--watch') || args.includes('-w');
  
  buildSystem.build(isWatch);
}

module.exports = { TokenBuildSystem };
