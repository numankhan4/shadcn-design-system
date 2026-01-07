#!/usr/bin/env node

/**
 * Storybook Performance Monitor
 * 
 * This script measures and reports Storybook build and startup performance metrics.
 * Run before and after optimizations to measure improvements.
 * 
 * Usage:
 *   node scripts/performance-monitor.js [--build|--dev|--both]
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// ANSI color codes for pretty output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  red: '\x1b[31m',
};

function log(message, color = colors.reset) {
  console.log(`${color}${message}${colors.reset}`);
}

function measureCommand(command, description) {
  log(`\n${colors.bright}📊 Measuring: ${description}${colors.reset}`);
  log(`${colors.cyan}Command: ${command}${colors.reset}\n`);

  const startTime = Date.now();
  
  try {
    execSync(command, {
      stdio: 'inherit',
      env: { ...process.env, FORCE_COLOR: '1' },
    });
    
    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    log(`\n${colors.green}✓ Completed in ${duration}s${colors.reset}`);
    
    return { success: true, duration: parseFloat(duration) };
  } catch (error) {
    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    log(`\n${colors.red}✗ Failed after ${duration}s${colors.reset}`);
    
    return { success: false, duration: parseFloat(duration), error: error.message };
  }
}

function analyzeBundleSize() {
  const distPath = path.join(__dirname, '../storybook-static');
  
  if (!fs.existsSync(distPath)) {
    log(`${colors.yellow}⚠ Build output not found. Run build first.${colors.reset}`);
    return null;
  }

  let totalSize = 0;
  const fileStats = [];

  function walkDir(dir) {
    const files = fs.readdirSync(dir);
    
    files.forEach(file => {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      
      if (stat.isDirectory()) {
        walkDir(filePath);
      } else {
        totalSize += stat.size;
        
        if (file.endsWith('.js') || file.endsWith('.css')) {
          fileStats.push({
            name: path.relative(distPath, filePath),
            size: stat.size,
            sizeKB: (stat.size / 1024).toFixed(2),
          });
        }
      }
    });
  }

  walkDir(distPath);

  // Sort by size descending
  fileStats.sort((a, b) => b.size - a.size);

  return {
    totalSize,
    totalSizeMB: (totalSize / (1024 * 1024)).toFixed(2),
    largestFiles: fileStats.slice(0, 10),
  };
}

function displayBundleAnalysis(bundleInfo) {
  if (!bundleInfo) return;

  log(`\n${colors.bright}📦 Bundle Size Analysis${colors.reset}`);
  log(`${colors.cyan}Total Size: ${bundleInfo.totalSizeMB} MB${colors.reset}\n`);
  
  log(`${colors.bright}Largest 10 Files:${colors.reset}`);
  bundleInfo.largestFiles.forEach((file, index) => {
    const color = file.sizeKB > 500 ? colors.red : file.sizeKB > 200 ? colors.yellow : colors.green;
    log(`  ${index + 1}. ${color}${file.name} (${file.sizeKB} KB)${colors.reset}`);
  });
}

function saveMetrics(metrics) {
  const metricsPath = path.join(__dirname, '../performance-metrics.json');
  const timestamp = new Date().toISOString();
  
  let history = [];
  if (fs.existsSync(metricsPath)) {
    history = JSON.parse(fs.readFileSync(metricsPath, 'utf8'));
  }
  
  history.push({ timestamp, ...metrics });
  
  // Keep only last 20 measurements
  if (history.length > 20) {
    history = history.slice(-20);
  }
  
  fs.writeFileSync(metricsPath, JSON.stringify(history, null, 2));
  log(`\n${colors.green}✓ Metrics saved to ${metricsPath}${colors.reset}`);
}

function compareMetrics() {
  const metricsPath = path.join(__dirname, '../performance-metrics.json');
  
  if (!fs.existsSync(metricsPath)) {
    log(`${colors.yellow}⚠ No historical metrics found${colors.reset}`);
    return;
  }
  
  const history = JSON.parse(fs.readFileSync(metricsPath, 'utf8'));
  
  if (history.length < 2) {
    log(`${colors.yellow}⚠ Need at least 2 measurements to compare${colors.reset}`);
    return;
  }
  
  const latest = history[history.length - 1];
  const previous = history[history.length - 2];
  
  log(`\n${colors.bright}📈 Performance Comparison${colors.reset}`);
  log(`${colors.cyan}Latest: ${latest.timestamp}${colors.reset}`);
  log(`${colors.cyan}Previous: ${previous.timestamp}${colors.reset}\n`);
  
  if (latest.buildDuration && previous.buildDuration) {
    const diff = latest.buildDuration - previous.buildDuration;
    const pct = ((diff / previous.buildDuration) * 100).toFixed(1);
    const color = diff < 0 ? colors.green : colors.red;
    log(`Build Time: ${color}${diff > 0 ? '+' : ''}${diff.toFixed(2)}s (${pct}%)${colors.reset}`);
  }
  
  if (latest.devStartupDuration && previous.devStartupDuration) {
    const diff = latest.devStartupDuration - previous.devStartupDuration;
    const pct = ((diff / previous.devStartupDuration) * 100).toFixed(1);
    const color = diff < 0 ? colors.green : colors.red;
    log(`Dev Startup: ${color}${diff > 0 ? '+' : ''}${diff.toFixed(2)}s (${pct}%)${colors.reset}`);
  }
  
  if (latest.bundleSize && previous.bundleSize) {
    const diff = parseFloat(latest.bundleSize) - parseFloat(previous.bundleSize);
    const pct = ((diff / parseFloat(previous.bundleSize)) * 100).toFixed(1);
    const color = diff < 0 ? colors.green : colors.red;
    log(`Bundle Size: ${color}${diff > 0 ? '+' : ''}${diff.toFixed(2)} MB (${pct}%)${colors.reset}`);
  }
}

// Main execution
async function main() {
  const args = process.argv.slice(2);
  const mode = args[0] || '--both';
  
  log(`${colors.bright}🚀 Storybook Performance Monitor${colors.reset}`);
  
  const metrics = {};
  
  // Measure build performance
  if (mode === '--build' || mode === '--both') {
    log(`\n${colors.bright}═══════════════════════════════════════${colors.reset}`);
    log(`${colors.bright}  BUILD PERFORMANCE${colors.reset}`);
    log(`${colors.bright}═══════════════════════════════════════${colors.reset}`);
    
    const buildResult = measureCommand(
      'pnpm run build',
      'Production Build'
    );
    
    metrics.buildDuration = buildResult.duration;
    metrics.buildSuccess = buildResult.success;
    
    if (buildResult.success) {
      const bundleInfo = analyzeBundleSize();
      if (bundleInfo) {
        displayBundleAnalysis(bundleInfo);
        metrics.bundleSize = bundleInfo.totalSizeMB;
        metrics.largestFileSize = bundleInfo.largestFiles[0]?.sizeKB;
      }
    }
  }
  
  // Measure dev startup performance
  if (mode === '--dev' || mode === '--both') {
    log(`\n${colors.bright}═══════════════════════════════════════${colors.reset}`);
    log(`${colors.bright}  DEV SERVER STARTUP${colors.reset}`);
    log(`${colors.bright}═══════════════════════════════════════${colors.reset}`);
    log(`${colors.yellow}Note: This will start Storybook. Press Ctrl+C after it starts.${colors.reset}`);
    
    // For dev, we just measure how long it takes to start
    // User should manually stop it
    const devResult = measureCommand(
      'pnpm run storybook',
      'Dev Server Startup'
    );
    
    metrics.devStartupDuration = devResult.duration;
    metrics.devStartupSuccess = devResult.success;
  }
  
  // Save metrics
  if (Object.keys(metrics).length > 0) {
    saveMetrics(metrics);
    compareMetrics();
  }
  
  log(`\n${colors.bright}✨ Performance monitoring complete!${colors.reset}\n`);
}

main().catch(error => {
  log(`\n${colors.red}Error: ${error.message}${colors.reset}`, colors.red);
  process.exit(1);
});
