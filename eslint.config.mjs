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
