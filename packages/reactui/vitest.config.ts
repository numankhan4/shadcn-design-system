import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

/**
 * Vitest Configuration - Test Environment Strategy
 * 
 * DEFAULT: happy-dom (lightweight, fast, ~30-50% faster than jsdom)
 * - Use for: Non-Portal components (Checkbox, Switch, Input, Button, etc.)
 * - Speed: ~500-800ms per test file
 * 
 * OVERRIDE: jsdom (full DOM, Portal support)
 * - Use for: Portal-based components (Select, Dialog, Popover, Tooltip, DatePicker, Calendar, etc.)
 * - Add at top of test file: @vitest-environment jsdom comment
 * - Speed: ~1-1.5s per test file (acceptable trade-off for Portal testing)
 * 
 * Examples:
 * - checkbox.test.tsx → uses happy-dom (default)
 * - select.test.tsx → uses jsdom (has @vitest-environment jsdom comment)
 * - input-otp.test.tsx → uses happy-dom (has @vitest-environment happy-dom comment, timing issues with jsdom)
 */
export default defineConfig({
  plugins: [react()],
  test: {
    name: 'reactui',
    globals: true,
    // Default: happy-dom for fast testing (Portal components override to jsdom via per-file comment)
    environment: 'happy-dom',
    setupFiles: ['./vitest.setup.ts'],
    css: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov', 'json'],
      reportsDirectory: './coverage',
      exclude: [
        'node_modules/**',
        'dist/**',
        '**/*.stories.tsx',
        '**/*.stories.ts',
        '**/*.config.*',
        '**/scripts/**',
        '**/*.d.ts',
      ],
      thresholds: {
        lines: 70,
        functions: 70,
        branches: 70,
        statements: 70,
      },
    },
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    exclude: ['node_modules', 'dist', '.storybook'],
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
