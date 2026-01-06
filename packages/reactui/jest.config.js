/**
 * Jest Configuration for @c4/reactui
 * 
 * Testing Architecture:
 * - Unit tests: Component behavior, props, interactions
 * - A11y tests: Keyboard navigation, ARIA attributes
 * - Integration tests: Multi-component workflows
 * - Visual tests: Snapshot comparisons
 * 
 * @see docs/UNIT_TESTING_GUIDE.md for usage
 */
module.exports = {
  // Test environment
  testEnvironment: 'jsdom',
  
  // Transform TypeScript/JavaScript files
  transform: {
    '^.+\\.(t|j)sx?$': 'babel-jest'
  },
  
  // Setup files
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  
  // Test file patterns
  testMatch: [
    '<rootDir>/__tests__/**/*.test.{ts,tsx}',
    '<rootDir>/__tests__/**/*.integration.test.{ts,tsx}'
  ],
  
  // Module name mapping for imports
  moduleNameMapper: {
    // Handle CSS imports
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    // Handle path aliases
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@c4/reactui$': '<rootDir>/src/index.ts',
    '^@c4/reactui/(.*)$': '<rootDir>/src/$1',
    // Mock design tokens
    '^@c4/design-tokens$': '<rootDir>/__mocks__/design-tokens.js',
    // Mock shad-icons
    '^@c4/shad-icons$': '<rootDir>/__mocks__/shad-icons.js'
  },
  
  // Files to ignore
  testPathIgnorePatterns: [
    '/node_modules/',
    '/dist/',
    '/.storybook/'
  ],
  
  // Transform ignore patterns (don't transform node_modules except specific packages)
  transformIgnorePatterns: [
    'node_modules/(?!(@radix-ui|@c4|lucide-react)/)'
  ],
  
  // Coverage configuration
  collectCoverageFrom: [
    'src/components/**/*.{ts,tsx}',
    'src/hooks/**/*.{ts,tsx}',
    'src/lib/**/*.{ts,tsx}',
    'src/utils/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/index.ts',
    '!src/**/*.stories.{ts,tsx}'
  ],
  
  // Coverage thresholds
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 75,
      lines: 80,
      statements: 80
    },
    './src/components/ui/': {
      branches: 75,
      functions: 80,
      lines: 80,
      statements: 80
    },
    './src/components/custom/': {
      branches: 70,
      functions: 75,
      lines: 75,
      statements: 75
    }
  },
  
  // Coverage report formats
  coverageReporters: ['text', 'text-summary', 'lcov', 'html'],
  
  // Coverage output directory
  coverageDirectory: '<rootDir>/coverage',
  
  // Clear mocks between tests
  clearMocks: true,
  
  // Restore mocks automatically
  restoreMocks: true,
  
  // Verbose output
  verbose: true,
  
  // Max workers for parallel testing
  maxWorkers: '50%',
  
  // Test timeout (10 seconds)
  testTimeout: 10000,
  
  // Module file extensions
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  
  // Roots for test discovery
  roots: ['<rootDir>'],
  
  // Global setup/teardown (optional)
  // globalSetup: '<rootDir>/jest.globalSetup.js',
  // globalTeardown: '<rootDir>/jest.globalTeardown.js',
};