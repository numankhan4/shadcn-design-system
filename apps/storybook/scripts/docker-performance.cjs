#!/usr/bin/env node

/**
 * Docker Build Performance Monitor
 * 
 * Measures Docker build time and image size for the Storybook container.
 * Useful for tracking MCP server deployment performance.
 * 
 * Usage:
 *   node scripts/docker-performance.js
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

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

function execCommand(command) {
  try {
    return execSync(command, { encoding: 'utf8' }).trim();
  } catch (error) {
    return null;
  }
}

function measureDockerBuild() {
  log(`\n${colors.bright}🐋 Docker Build Performance Monitor${colors.reset}\n`);
  
  const imageName = 'c4-storybook:performance-test';
  const dockerfilePath = path.join(__dirname, '../Dockerfile');
  
  if (!fs.existsSync(dockerfilePath)) {
    log(`${colors.red}Error: Dockerfile not found at ${dockerfilePath}${colors.reset}`);
    process.exit(1);
  }
  
  // Clean up any existing image
  log(`${colors.cyan}Cleaning up previous builds...${colors.reset}`);
  execCommand(`docker rmi ${imageName} 2>&1`);
  
  // Measure build time
  log(`\n${colors.bright}Building Docker image...${colors.reset}`);
  log(`${colors.cyan}Image: ${imageName}${colors.reset}\n`);
  
  const startTime = Date.now();
  
  try {
    execSync(
      `docker build -t ${imageName} -f "${dockerfilePath}" ../..`,
      {
        stdio: 'inherit',
        cwd: path.join(__dirname, '..'),
      }
    );
    
    const buildDuration = ((Date.now() - startTime) / 1000).toFixed(2);
    log(`\n${colors.green}✓ Build completed in ${buildDuration}s${colors.reset}`);
    
    // Get image size
    const imageSize = execCommand(`docker images ${imageName} --format "{{.Size}}"`);
    log(`${colors.green}✓ Image size: ${imageSize}${colors.reset}`);
    
    // Get detailed layer information
    log(`\n${colors.bright}Layer Information:${colors.reset}`);
    const history = execCommand(`docker history ${imageName} --human --no-trunc`);
    
    if (history) {
      const lines = history.split('\n').slice(1, 11); // Top 10 layers
      lines.forEach(line => {
        if (line.trim()) {
          log(`  ${line}`);
        }
      });
    }
    
    // Save metrics
    const metrics = {
      timestamp: new Date().toISOString(),
      buildDuration: parseFloat(buildDuration),
      imageSize,
      imageName,
    };
    
    const metricsPath = path.join(__dirname, '../docker-performance-metrics.json');
    let history = [];
    
    if (fs.existsSync(metricsPath)) {
      history = JSON.parse(fs.readFileSync(metricsPath, 'utf8'));
    }
    
    history.push(metrics);
    
    if (history.length > 20) {
      history = history.slice(-20);
    }
    
    fs.writeFileSync(metricsPath, JSON.stringify(history, null, 2));
    log(`\n${colors.green}✓ Metrics saved to docker-performance-metrics.json${colors.reset}`);
    
    // Compare with previous build
    if (history.length >= 2) {
      const previous = history[history.length - 2];
      const diff = metrics.buildDuration - previous.buildDuration;
      const pct = ((diff / previous.buildDuration) * 100).toFixed(1);
      const color = diff < 0 ? colors.green : colors.red;
      
      log(`\n${colors.bright}📊 Comparison with previous build:${colors.reset}`);
      log(`${color}Build time: ${diff > 0 ? '+' : ''}${diff.toFixed(2)}s (${pct}%)${colors.reset}`);
    }
    
    log(`\n${colors.yellow}Note: To test the container, run:${colors.reset}`);
    log(`${colors.cyan}  docker run -p 6006:6006 ${imageName}${colors.reset}\n`);
    
  } catch (error) {
    const buildDuration = ((Date.now() - startTime) / 1000).toFixed(2);
    log(`\n${colors.red}✗ Build failed after ${buildDuration}s${colors.reset}`);
    log(`${colors.red}Error: ${error.message}${colors.reset}`);
    process.exit(1);
  }
}

measureDockerBuild();
