import { defineConfig, mergeConfig } from 'vitest/config';
import { storybookTest } from '@storybook/addon-vitest/plugin';
import { storybookViteConfig } from '@storybook/builder-vite';

export default mergeConfig(
  storybookViteConfig,
  defineConfig({
    plugins: [
      storybookTest({
        // Path to Storybook config directory
        configDir: '.storybook',
        // Tags to include for testing
        tags: {
          include: ['test', 'story'],
          exclude: ['skip-test', '!dev'],
          skip: ['skip-test'],
        },
      }),
    ],
    test: {
      name: 'storybook',
      // Browser mode for component testing
      browser: {
        enabled: true,
        name: 'chromium',
        provider: 'playwright',
        headless: true,
      },
      // Test setup files
      setupFiles: ['./.storybook/vitest.setup.ts'],
      // Globals for test utilities
      globals: true,
      // Environment
      environment: 'happy-dom',
      // Coverage configuration
      coverage: {
        provider: 'v8',
        reporter: ['text', 'html', 'lcov', 'json'],
        reportsDirectory: './coverage',
        exclude: [
          'node_modules/**',
          '.storybook/**',
          'dist/**',
          '**/*.stories.tsx',
          '**/*.stories.ts',
          '**/*.config.*',
          '**/test-runner.ts',
        ],
        thresholds: {
          lines: 60,
          functions: 60,
          branches: 60,
          statements: 60,
        },
      },
      // Include story files
      include: ['../stories/**/*.stories.{ts,tsx}'],
      // Watch mode settings
      watch: false,
    },
  })
);
