// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";

// Root ESLint configuration for C4 Design System Monorepo
export default {
  root: true,
  ignorePatterns: [
    '**/node_modules/**',
    '**/dist/**',
    '**/.next/**',
    '**/build/**',
    '**/storybook-static/**',
    '**/.turbo/**',
    '**/coverage/**',
    '**/__snapshots__/**'
  ]
};
