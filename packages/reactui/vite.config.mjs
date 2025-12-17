import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import { resolve } from 'path';

const __dirname = path.dirname(new URL(import.meta.url).pathname);

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'C4ReactUI',
      formats: ['es', 'cjs'],
      fileName: (format) => `index.${format === 'es' ? 'mjs' : 'js'}`,
    },
    rollupOptions: {
      external: [
        'react',
        'react-dom',
        'react/jsx-runtime',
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
        '@radix-ui/react-switch',
        '@radix-ui/react-tabs',
        '@radix-ui/react-textarea',
        '@radix-ui/react-toggle',
        '@radix-ui/react-toggle-group',
        '@radix-ui/react-tooltip',
        'recharts',
        'shiki',
        'shiki/bundle/web',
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
      ],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          'react/jsx-runtime': 'react/jsx-runtime',
        },
      },
      input: {
        index: resolve(__dirname, 'src/index.ts'),
      },
      // Exclude variant demos and stories from build
      onwarn(warning, warn) {
        // Skip warnings for variant demo files
        if (warning.code === 'UNRESOLVED_IMPORT' && 
            warning.source?.includes('stories/Components/Variants')) {
          return;
        }
        warn(warning);
      },
    },
    sourcemap: true,
  },
});