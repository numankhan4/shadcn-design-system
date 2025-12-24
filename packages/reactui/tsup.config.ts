import { defineConfig } from 'tsup';
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
  },
  format: ['cjs', 'esm'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  outDir: 'dist/src',
  external: [
    'react',
    'react-dom',
    'react/jsx-runtime',
    '@c4/reactui',
    'class-variance-authority',
    'clsx',
    'tailwind-merge',
    'lucide-react',
    '@radix-ui/react-accordion',
    '@radix-ui/react-alert-dialog',
    '@radix-ui/react-aspect-ratio',
    '@radix-ui/react-avatar',
    '@radix-ui/react-checkbox',
    '@radix-ui/react-collapsible',
    '@radix-ui/react-context-menu',
    '@radix-ui/react-dialog',
    '@radix-ui/react-dropdown-menu',
    '@radix-ui/react-hover-card',
    '@radix-ui/react-label',
    '@radix-ui/react-menubar',
    '@radix-ui/react-navigation-menu',
    '@radix-ui/react-popover',
    '@radix-ui/react-progress',
    '@radix-ui/react-radio-group',
    '@radix-ui/react-scroll-area',
    '@radix-ui/react-select',
    '@radix-ui/react-separator',
    '@radix-ui/react-slider',
    '@radix-ui/react-slot',
    '@radix-ui/react-switch',
    '@radix-ui/react-tabs',
    '@radix-ui/react-textarea',
    '@radix-ui/react-toggle',
    '@radix-ui/react-toggle-group',
    '@radix-ui/react-tooltip',
    'recharts',
    'shepherd.js',
    'xlsx',
    'canvas-confetti',
    'embla-carousel-react',
    'react-day-picker',
    'chroma-js',
    'chrono-node',
    'cmdk',
    'color',
    'date-fns',
    'hast-util-to-jsx-runtime',
    'input-otp',
    'libphonenumber-js',
    'motion',
    'next-themes',
    'papaparse',
    'radix-ui',
    'react-hook-form',
    'react-phone-number-input',
    'react-resizable-panels',
    'react-svg-credit-card-payment-icons',
    'react-use',
    'sonner',
    'vaul',
    'zod',
    '@floating-ui/dom',
    '@hookform/resolvers',
    '@dnd-kit/core',
    '@dnd-kit/sortable',
    '@dnd-kit/utilities',
    '@c4/design-tokens',
    '@c4/shad-icons',
    '@storybook/blocks',
    '@storybook/test',
    '@tailwindcss/typography',
  ],
  esbuildOptions(options) {
    options.target = 'esnext';
  },
  shims: true,
  async onSuccess() {
    // Use tsc to transpile all files while preserving structure
    console.log('\n📁 Transpiling all components with tsc...');
    try {
      execSync('tsc', { stdio: 'inherit' });
      console.log('✅ tsc transpilation complete');
    } catch (err) {
      console.error('⚠️  tsc command issue:', err.message);
    }
  },
});
