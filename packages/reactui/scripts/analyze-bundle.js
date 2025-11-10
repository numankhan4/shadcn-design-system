#!/usr/bin/env node

/**
 * Bundle Analysis Script for @c4/reactui
 * 
 * This script analyzes the bundle size of the component library using webpack-bundle-analyzer.
 * It generates a visual treemap showing the size of each module and helps identify optimization opportunities.
 * 
 * Usage:
 *   node scripts/analyze-bundle.js [options]
 * 
 * Options:
 *   --mode production|development  Build mode (default: production)
 *   --open                         Open analyzer in browser automatically
 *   --report                       Generate static HTML report
 *   --json                         Output stats as JSON
 * 
 * Examples:
 *   npm run analyze:bundle
 *   npm run analyze:bundle -- --open
 *   npm run analyze:bundle -- --mode development
 */

const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
const webpack = require('webpack');
const path = require('path');
const fs = require('fs');

// Parse command line arguments
const args = process.argv.slice(2);
const mode = args.includes('--mode') 
  ? args[args.indexOf('--mode') + 1] 
  : 'production';
const shouldOpen = args.includes('--open');
const generateReport = args.includes('--report');
const generateJSON = args.includes('--json');

// Output directories
const outputDir = path.resolve(__dirname, '../dist-analysis');
const statsDir = path.resolve(__dirname, '../bundle-stats');

// Ensure directories exist
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}
if (!fs.existsSync(statsDir)) {
  fs.mkdirSync(statsDir, { recursive: true });
}

console.log('\n📦 Starting Bundle Analysis...\n');
console.log(`Mode: ${mode}`);
console.log(`Output: ${outputDir}\n`);

// Webpack configuration for bundle analysis
const webpackConfig = {
  mode: mode,
  entry: {
    // Main entry point
    index: path.resolve(__dirname, '../src/index.ts'),
    
    // Component category entry points
    'components/index': path.resolve(__dirname, '../src/components/index.ts'),
  },
  
  output: {
    path: outputDir,
    filename: '[name].js',
    library: {
      type: 'umd',
      name: '@c4/reactui',
    },
    clean: true,
  },
  
  resolve: {
    extensions: ['.ts', '.tsx', '.js', '.jsx'],
    alias: {
      '@': path.resolve(__dirname, '../src'),
    },
  },
  
  externals: {
    // Externalize peer dependencies
    react: {
      commonjs: 'react',
      commonjs2: 'react',
      amd: 'react',
      root: 'React',
    },
    'react-dom': {
      commonjs: 'react-dom',
      commonjs2: 'react-dom',
      amd: 'react-dom',
      root: 'ReactDOM',
    },
  },
  
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader', 'postcss-loader'],
      },
    ],
  },
  
  optimization: {
    usedExports: true,
    sideEffects: false,
    concatenateModules: true,
    minimize: mode === 'production',
  },
  
  plugins: [
    // Bundle Analyzer Plugin
    new BundleAnalyzerPlugin({
      analyzerMode: shouldOpen ? 'server' : generateReport ? 'static' : 'disabled',
      reportFilename: path.join(statsDir, 'bundle-report.html'),
      openAnalyzer: shouldOpen,
      generateStatsFile: true,
      statsFilename: path.join(statsDir, 'bundle-stats.json'),
      logLevel: 'info',
    }),
    
    // Define plugin for environment variables
    new webpack.DefinePlugin({
      'process.env.NODE_ENV': JSON.stringify(mode),
    }),
  ],
  
  stats: {
    assets: true,
    chunks: true,
    modules: true,
    reasons: true,
    usedExports: true,
    optimizationBailout: true,
  },
};

// Run webpack
console.log('🔨 Building bundle with webpack...\n');

const compiler = webpack(webpackConfig);

compiler.run((err, stats) => {
  if (err) {
    console.error('❌ Webpack compilation error:', err);
    process.exit(1);
  }
  
  if (stats.hasErrors()) {
    console.error('❌ Compilation errors:');
    console.error(stats.toString({ colors: true, errors: true }));
    process.exit(1);
  }
  
  if (stats.hasWarnings()) {
    console.warn('⚠️  Compilation warnings:');
    console.warn(stats.toString({ colors: true, warnings: true }));
  }
  
  // Print summary
  const info = stats.toJson();
  
  console.log('\n✅ Bundle analysis complete!\n');
  console.log('📊 Bundle Summary:');
  console.log('─'.repeat(60));
  
  // Calculate total size
  let totalSize = 0;
  info.assets.forEach(asset => {
    if (asset.name.endsWith('.js')) {
      totalSize += asset.size;
      console.log(`  ${asset.name.padEnd(40)} ${formatBytes(asset.size)}`);
    }
  });
  
  console.log('─'.repeat(60));
  console.log(`  Total Bundle Size: ${formatBytes(totalSize)}\n`);

  // Per-component file stats (not concatenated)
  if (info.modules) {
    console.log('📦 Per-Component File Sizes:');
    console.log('─'.repeat(60));
    // Group node_modules as one entry
    let nodeModulesSize = 0;
    let componentFiles = [];
    info.modules.forEach(m => {
      if (m.name && m.name.includes('node_modules')) {
        nodeModulesSize += m.size || 0;
      } else if (m.name && (m.name.includes('src/components/ui/') || m.name.includes('src/components/extended/') || m.name.includes('src/components/custom/'))) {
        componentFiles.push({ name: m.name, size: m.size || 0 });
      }
    });
    // Print each component file
    componentFiles.sort((a, b) => b.size - a.size).forEach(f => {
      console.log(`  ${f.name.replace(/^\.\//, '').padEnd(60)} ${formatBytes(f.size)}`);
    });
    // Print node_modules as one entry
    console.log(`  ${'node_modules/*'.padEnd(60)} ${formatBytes(nodeModulesSize)}`);
    console.log('─'.repeat(60));
    console.log(`  Total Component Files: ${componentFiles.length}`);
    console.log(`  Total Node Modules Size: ${formatBytes(nodeModulesSize)}`);
    console.log('─'.repeat(60));
  }
  
  // Tree-shaking report
  console.log('🌲 Tree-Shaking Analysis:');
  console.log('─'.repeat(60));
  
  const moduleCount = info.modules ? info.modules.length : 0;
  const usedExports = info.modules 
    ? info.modules.filter(m => m.usedExports && m.usedExports.length > 0).length 
    : 0;
  
  console.log(`  Total modules: ${moduleCount}`);
  console.log(`  Modules with used exports: ${usedExports}`);
  console.log(`  Tree-shaking effectiveness: ${Math.round((usedExports / moduleCount) * 100)}%\n`);
  
  // Output locations
  console.log('📁 Output Files:');
  console.log('─'.repeat(60));
  console.log(`  Bundle Stats JSON: ${path.join(statsDir, 'bundle-stats.json')}`);
  if (generateReport || !shouldOpen) {
    console.log(`  HTML Report: ${path.join(statsDir, 'bundle-report.html')}`);
  }
  console.log(`  Build Output: ${outputDir}\n`);
  
  // Generate JSON output if requested
  if (generateJSON) {
    const jsonOutput = {
      timestamp: new Date().toISOString(),
      mode: mode,
      totalSize: totalSize,
      assets: info.assets.map(asset => ({
        name: asset.name,
        size: asset.size,
        sizeFormatted: formatBytes(asset.size),
      })),
      modules: moduleCount,
      treeShakingEffectiveness: Math.round((usedExports / moduleCount) * 100),
    };
    
    const jsonPath = path.join(statsDir, 'bundle-summary.json');
    fs.writeFileSync(jsonPath, JSON.stringify(jsonOutput, null, 2));
    console.log(`📄 JSON Summary: ${jsonPath}\n`);
  }
  
  // Instructions
  if (!shouldOpen && !generateReport) {
    console.log('💡 Tips:');
    console.log('  - Run with --open to view interactive analyzer');
    console.log('  - Run with --report to generate static HTML report');
    console.log('  - Run with --json to generate JSON summary\n');
  }
  
  compiler.close((closeErr) => {
    if (closeErr) {
      console.error('Error closing compiler:', closeErr);
    }
  });
});

// Helper function to format bytes
function formatBytes(bytes, decimals = 2) {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}
