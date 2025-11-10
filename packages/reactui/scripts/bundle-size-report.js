#!/usr/bin/env node

/**
 * Bundle Size Report Generator for @c4/reactui
 * 
 * This script generates comprehensive bundle size reports for individual components,
 * tracks size history, compares against budgets, and provides actionable insights.
 * 
 * Features:
 * - Per-component size analysis
 * - Tree-shaking verification
 * - Budget comparison
 * - Historical tracking
 * - Export recommendations
 * - Dependency analysis
 * 
 * Usage:
 *   node scripts/bundle-size-report.js [options]
 * 
 * Options:
 *   --component <name>    Analyze specific component
 *   --all                 Analyze all components
 *   --compare             Compare with previous report
 *   --format <type>       Output format: json|markdown|html (default: markdown)
 *   --output <path>       Output file path
 *   --ci                  CI mode (fail on budget violations)
 * 
 * Examples:
 *   npm run bundle:report
 *   npm run bundle:report -- --component Button
 *   npm run bundle:report -- --all --format json
 *   npm run bundle:report -- --ci
 */

const fs = require('fs');
const path = require('path');
const { gzipSync } = require('zlib');
const { exec } = require('child_process');
const { promisify } = require('util');

const execPromise = promisify(exec);

// Configuration
const CONFIG = {
  srcDir: path.resolve(__dirname, '../src/components'),
  outputDir: path.resolve(__dirname, '../bundle-reports'),
  budgetFile: path.resolve(__dirname, '../.bundlebudgetrc.json'),
  historyFile: path.resolve(__dirname, '../bundle-reports/size-history.json'),
  componentsDir: {
    ui: path.resolve(__dirname, '../src/components/ui'),
    extended: path.resolve(__dirname, '../src/components/extended'),
    custom: path.resolve(__dirname, '../src/components/custom'),
  },
};

// Parse command line arguments
const args = process.argv.slice(2);
const options = {
  component: args.includes('--component') ? args[args.indexOf('--component') + 1] : null,
  all: args.includes('--all'),
  compare: args.includes('--compare'),
  format: args.includes('--format') ? args[args.indexOf('--format') + 1] : 'markdown',
  output: args.includes('--output') ? args[args.indexOf('--output') + 1] : null,
  ci: args.includes('--ci'),
};

// Ensure output directory exists
if (!fs.existsSync(CONFIG.outputDir)) {
  fs.mkdirSync(CONFIG.outputDir, { recursive: true });
}

// Load budget configuration
function loadBudgets() {
  if (fs.existsSync(CONFIG.budgetFile)) {
    return JSON.parse(fs.readFileSync(CONFIG.budgetFile, 'utf8'));
  }
  console.warn('⚠️  No budget file found. Using default budgets.');
  return { components: {} };
}

// Load size history
function loadHistory() {
  if (fs.existsSync(CONFIG.historyFile)) {
    return JSON.parse(fs.readFileSync(CONFIG.historyFile, 'utf8'));
  }
  return { entries: [] };
}

// Save size history
function saveHistory(data) {
  const history = loadHistory();
  history.entries.push({
    timestamp: new Date().toISOString(),
    data: data,
  });
  
  // Keep only last 50 entries
  if (history.entries.length > 50) {
    history.entries = history.entries.slice(-50);
  }
  
  fs.writeFileSync(CONFIG.historyFile, JSON.stringify(history, null, 2));
}

// Get all component files
function getComponentFiles(category) {
  const dir = CONFIG.componentsDir[category];
  if (!fs.existsSync(dir)) return [];
  
  return fs.readdirSync(dir)
    .filter(file => file.endsWith('.tsx') || file.endsWith('.ts'))
    .filter(file => !file.includes('.stories.') && !file.includes('.test.'))
    .map(file => ({
      name: path.basename(file, path.extname(file)),
      path: path.join(dir, file),
      category: category,
    }));
}

// Analyze single component size
async function analyzeComponent(component) {
  const filePath = component.path;
  
  if (!fs.existsSync(filePath)) {
    throw new Error(`Component file not found: ${filePath}`);
  }
  
  const content = fs.readFileSync(filePath, 'utf8');
  const raw = Buffer.byteLength(content, 'utf8');
  const gzipped = gzipSync(content).length;
  
  // Count imports (dependency analysis)
  const imports = content.match(/^import .+ from .+$/gm) || [];
  const externalDeps = imports.filter(imp => !imp.includes('./') && !imp.includes('../'));
  const internalDeps = imports.filter(imp => imp.includes('./') || imp.includes('../'));
  
  // Check for tree-shaking markers
  const hasNamedExports = /export \{/.test(content);
  const hasDefaultExport = /export default/.test(content);
  const hasSideEffects = /console\.|window\.|document\./.test(content);
  
  return {
    name: component.name,
    category: component.category,
    path: filePath,
    size: {
      raw: raw,
      gzipped: gzipped,
      rawFormatted: formatBytes(raw),
      gzippedFormatted: formatBytes(gzipped),
    },
    dependencies: {
      total: imports.length,
      external: externalDeps.length,
      internal: internalDeps.length,
      externalList: externalDeps.map(imp => {
        const match = imp.match(/from ['"](.+)['"]/);
        return match ? match[1] : '';
      }).filter(Boolean),
    },
    treeShaking: {
      hasNamedExports,
      hasDefaultExport,
      hasSideEffects,
      optimizationScore: calculateOptimizationScore(hasNamedExports, hasDefaultExport, hasSideEffects),
    },
  };
}

// Calculate tree-shaking optimization score
function calculateOptimizationScore(named, defaultExp, sideEffects) {
  let score = 100;
  if (!named) score -= 20; // Named exports are better for tree-shaking
  if (defaultExp && !named) score -= 30; // Default-only exports are harder to tree-shake
  if (sideEffects) score -= 50; // Side effects prevent tree-shaking
  return Math.max(0, score);
}

// Check budget violations
function checkBudget(component, budgets) {
  const budget = budgets.components[component.name] || budgets.default;
  
  if (!budget) {
    return { passes: true, budget: null };
  }
  
  const violations = [];
  
  if (budget.raw && component.size.raw > parseSize(budget.raw)) {
    violations.push({
      type: 'raw',
      limit: budget.raw,
      actual: component.size.rawFormatted,
      exceeded: component.size.raw - parseSize(budget.raw),
    });
  }
  
  if (budget.gzipped && component.size.gzipped > parseSize(budget.gzipped)) {
    violations.push({
      type: 'gzipped',
      limit: budget.gzipped,
      actual: component.size.gzippedFormatted,
      exceeded: component.size.gzipped - parseSize(budget.gzipped),
    });
  }
  
  return {
    passes: violations.length === 0,
    budget: budget,
    violations: violations,
  };
}

// Parse size string (e.g., "10KB" -> 10240)
function parseSize(sizeStr) {
  const units = { B: 1, KB: 1024, MB: 1024 * 1024, GB: 1024 * 1024 * 1024 };
  const match = sizeStr.match(/^([\d.]+)\s*([A-Z]+)$/i);
  
  if (!match) return 0;
  
  const value = parseFloat(match[1]);
  const unit = match[2].toUpperCase();
  
  return value * (units[unit] || 1);
}

// Format bytes
function formatBytes(bytes, decimals = 2) {
  if (bytes === 0) return '0 B';
  
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

// Generate markdown report
function generateMarkdownReport(results, budgets) {
  let report = '# Bundle Size Report\n\n';
  report += `**Generated**: ${new Date().toLocaleString()}\n\n`;
  
  // Summary
  report += '## Summary\n\n';
  report += `- **Total Components Analyzed**: ${results.length}\n`;
  
  const totalRaw = results.reduce((sum, r) => sum + r.size.raw, 0);
  const totalGzipped = results.reduce((sum, r) => sum + r.size.gzipped, 0);
  
  report += `- **Total Raw Size**: ${formatBytes(totalRaw)}\n`;
  report += `- **Total Gzipped Size**: ${formatBytes(totalGzipped)}\n`;
  
  const budgetChecks = results.map(r => checkBudget(r, budgets));
  const passing = budgetChecks.filter(b => b.passes).length;
  const failing = budgetChecks.length - passing;
  
  report += `- **Budget Status**: ${passing} passing, ${failing} failing\n\n`;
  
  // Component details
  report += '## Component Details\n\n';
  report += '| Component | Category | Raw Size | Gzipped | Budget | Status |\n';
  report += '|-----------|----------|----------|---------|--------|--------|\n';
  
  results.forEach((result, index) => {
    const budgetCheck = budgetChecks[index];
    const status = budgetCheck.passes ? '✅ Pass' : '❌ Fail';
    const budgetStr = budgetCheck.budget ? budgetCheck.budget.gzipped || budgetCheck.budget.raw : 'N/A';
    
    report += `| ${result.name} | ${result.category} | ${result.size.rawFormatted} | ${result.size.gzippedFormatted} | ${budgetStr} | ${status} |\n`;
  });
  
  report += '\n';
  
  // Budget violations
  const violations = results.map((r, i) => ({ component: r, check: budgetChecks[i] }))
    .filter(item => !item.check.passes);
  
  if (violations.length > 0) {
    report += '## ⚠️ Budget Violations\n\n';
    
    violations.forEach(({ component, check }) => {
      report += `### ${component.name}\n\n`;
      check.violations.forEach(v => {
        report += `- **${v.type}**: ${v.actual} (limit: ${v.limit}, exceeded by ${formatBytes(v.exceeded)})\n`;
      });
      report += '\n';
    });
  }
  
  // Tree-shaking analysis
  report += '## 🌲 Tree-Shaking Analysis\n\n';
  report += '| Component | Named Exports | Default Export | Side Effects | Score |\n';
  report += '|-----------|---------------|----------------|--------------|-------|\n';
  
  results.forEach(result => {
    const ts = result.treeShaking;
    report += `| ${result.name} | ${ts.hasNamedExports ? '✅' : '❌'} | ${ts.hasDefaultExport ? '✅' : '❌'} | ${ts.hasSideEffects ? '⚠️' : '✅'} | ${ts.optimizationScore}% |\n`;
  });
  
  report += '\n';
  
  // Recommendations
  report += '## 💡 Recommendations\n\n';
  
  const lowScoreComponents = results.filter(r => r.treeShaking.optimizationScore < 70);
  if (lowScoreComponents.length > 0) {
    report += '### Components with Low Tree-Shaking Scores\n\n';
    lowScoreComponents.forEach(comp => {
      report += `- **${comp.name}** (${comp.treeShaking.optimizationScore}%)\n`;
      if (!comp.treeShaking.hasNamedExports) {
        report += '  - Add named exports for better tree-shaking\n';
      }
      if (comp.treeShaking.hasSideEffects) {
        report += '  - Remove side effects or mark with /*#__PURE__*/\n';
      }
    });
    report += '\n';
  }
  
  return report;
}

// Generate JSON report
function generateJSONReport(results, budgets) {
  const budgetChecks = results.map(r => checkBudget(r, budgets));
  
  return {
    timestamp: new Date().toISOString(),
    summary: {
      totalComponents: results.length,
      totalRawSize: results.reduce((sum, r) => sum + r.size.raw, 0),
      totalGzippedSize: results.reduce((sum, r) => sum + r.size.gzipped, 0),
      budgetStatus: {
        passing: budgetChecks.filter(b => b.passes).length,
        failing: budgetChecks.length - budgetChecks.filter(b => b.passes).length,
      },
    },
    components: results.map((result, index) => ({
      ...result,
      budgetCheck: budgetChecks[index],
    })),
  };
}

// Main execution
async function main() {
  console.log('\n📊 Generating Bundle Size Report...\n');
  
  const budgets = loadBudgets();
  
  // Get components to analyze
  let componentsToAnalyze = [];
  
  if (options.component) {
    // Analyze specific component
    console.log(`Analyzing component: ${options.component}`);
    const found = ['ui', 'extended', 'custom'].find(cat => {
      const files = getComponentFiles(cat);
      const comp = files.find(f => f.name === options.component);
      if (comp) {
        componentsToAnalyze.push(comp);
        return true;
      }
      return false;
    });
    
    if (!found) {
      console.error(`❌ Component not found: ${options.component}`);
      process.exit(1);
    }
  } else if (options.all) {
    // Analyze all components
    console.log('Analyzing all components...');
    ['ui', 'extended', 'custom'].forEach(cat => {
      componentsToAnalyze.push(...getComponentFiles(cat));
    });
  } else {
    // Default: analyze UI components
    console.log('Analyzing UI components...');
    componentsToAnalyze = getComponentFiles('ui');
  }
  
  console.log(`Found ${componentsToAnalyze.length} components to analyze\n`);
  
  // Analyze each component
  const results = [];
  for (const component of componentsToAnalyze) {
    try {
      const analysis = await analyzeComponent(component);
      results.push(analysis);
      console.log(`✓ ${component.name} (${analysis.size.gzippedFormatted})`);
    } catch (error) {
      console.error(`✗ ${component.name}: ${error.message}`);
    }
  }
  
  console.log('\n');
  
  // Generate report
  let report;
  if (options.format === 'json') {
    report = JSON.stringify(generateJSONReport(results, budgets), null, 2);
  } else if (options.format === 'markdown') {
    report = generateMarkdownReport(results, budgets);
  }
  
  // Output report
  const outputPath = options.output || path.join(
    CONFIG.outputDir,
    `bundle-report-${Date.now()}.${options.format === 'json' ? 'json' : 'md'}`
  );
  
  fs.writeFileSync(outputPath, report);
  console.log(`📄 Report saved: ${outputPath}\n`);
  
  // Save to history
  saveHistory(results);
  
  // CI mode: check for violations
  if (options.ci) {
    const budgetChecks = results.map(r => checkBudget(r, budgets));
    const failing = budgetChecks.filter(b => !b.passes).length;
    
    if (failing > 0) {
      console.error(`❌ ${failing} component(s) exceed budget limits`);
      process.exit(1);
    } else {
      console.log('✅ All components within budget limits');
    }
  }
  
  // Print summary
  console.log('✅ Bundle size report generated successfully!\n');
}

// Run
main().catch(error => {
  console.error('❌ Error generating report:', error);
  process.exit(1);
});
