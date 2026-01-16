import { defineWorkspace } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineWorkspace([
  // ReactUI package unit tests
  {
    test: {
      name: 'reactui',
      root: './packages/reactui',
      globals: true,
      environment: 'happy-dom',
      setupFiles: [path.resolve(__dirname, './packages/reactui/vitest.setup.ts')],
      include: ['src/**/*.{test,spec}.{ts,tsx}'],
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
    },
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './packages/reactui/src'),
      },
    },
  },
  
  // CLI package tests (Node.js environment)
  {
    test: {
      name: 'cli',
      root: './packages/cli',
      environment: 'node',
      include: ['src/**/*.{test,spec}.{ts,tsx}'],
      globals: true,
    },
  },
  
  // Design tokens package tests (Node.js environment)
  {
    test: {
      name: 'design-tokens',
      root: './packages/design-tokens',
      environment: 'node',
      include: ['src/**/*.{test,spec}.{ts,tsx}', 'scripts/**/*.{test,spec}.{ts,tsx}'],
      globals: true,
    },
  },
  
  // Internal package tests (Browser environment for React utilities)
  {
    test: {
      name: 'internal',
      root: './packages/internal',
      environment: 'happy-dom',
      include: ['src/**/*.{test,spec}.{ts,tsx}'],
      globals: true,
      setupFiles: [path.resolve(__dirname, './packages/internal/vitest.setup.ts')],
    },
    plugins: [react()],
  },
  
  // Shad-icons package tests (Node.js environment)
  {
    test: {
      name: 'shad-icons',
      root: './packages/shad-icons',
      environment: 'node',
      include: ['src/**/*.{test,spec}.{ts,tsx}', 'scripts/**/*.{test,spec}.{ts,tsx}'],
      globals: true,
    },
  },
]);
