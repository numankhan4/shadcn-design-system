/**
 * Jest Setup File for @c4/reactui
 * 
 * This file runs before each test file and sets up:
 * - Testing Library matchers
 * - Global mocks
 * - Environment configuration
 * 
 * @see docs/UNIT_TESTING_GUIDE.md
 */

// Jest DOM matchers for assertions like toBeInTheDocument()
require('@testing-library/jest-dom');

// ============================================================================
// BROWSER API MOCKS
// ============================================================================

/**
 * Mock window.matchMedia for responsive testing
 * Used by components that check viewport sizes or color scheme preferences
 */
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // deprecated
    removeListener: jest.fn(), // deprecated
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

/**
 * Mock IntersectionObserver for visibility-based components
 * Used by lazy loading, infinite scroll, etc.
 */
class MockIntersectionObserver {
  constructor(callback) {
    this.callback = callback;
  }
  observe = jest.fn();
  unobserve = jest.fn();
  disconnect = jest.fn();
  takeRecords = jest.fn(() => []);
}

Object.defineProperty(window, 'IntersectionObserver', {
  writable: true,
  value: MockIntersectionObserver,
});

/**
 * Mock ResizeObserver for size-aware components
 * Used by resizable panels, auto-sizing textareas, etc.
 */
class MockResizeObserver {
  constructor(callback) {
    this.callback = callback;
  }
  observe = jest.fn();
  unobserve = jest.fn();
  disconnect = jest.fn();
}

Object.defineProperty(window, 'ResizeObserver', {
  writable: true,
  value: MockResizeObserver,
});

/**
 * Mock scrollTo for scroll-based interactions
 */
Object.defineProperty(window, 'scrollTo', {
  writable: true,
  value: jest.fn(),
});

/**
 * Mock Element.scrollIntoView
 */
Element.prototype.scrollIntoView = jest.fn();

/**
 * Mock getComputedStyle for style assertions
 */
Object.defineProperty(window, 'getComputedStyle', {
  value: (element) => ({
    getPropertyValue: (prop) => '',
    ...element.style,
  }),
});

// ============================================================================
// RADIX UI PORTAL MOCKS
// ============================================================================

/**
 * Mock createPortal for Radix UI components
 * Ensures portal content renders in test container
 */
jest.mock('react-dom', () => ({
  ...jest.requireActual('react-dom'),
  createPortal: (node) => node,
}));

// ============================================================================
// CONSOLE ERROR HANDLING
// ============================================================================

/**
 * Suppress specific React warnings during tests
 * Add patterns here for known warnings that are safe to ignore
 */
const originalConsoleError = console.error;
console.error = (...args) => {
  // Suppress act() warnings that can occur in async tests
  if (args[0]?.includes?.('Warning: An update to') && args[0]?.includes?.('inside a test was not wrapped in act')) {
    return;
  }
  // Suppress React 18 hydration warnings in tests
  if (args[0]?.includes?.('Warning: ReactDOM.render is no longer supported')) {
    return;
  }
  originalConsoleError.apply(console, args);
};

// ============================================================================
// CUSTOM MATCHERS (Optional - extend as needed)
// ============================================================================

/**
 * Custom matcher: toHaveAccessibleName
 * Checks if element has accessible name via aria-label, aria-labelledby, or text content
 */
expect.extend({
  toHaveAccessibleName(received, expectedName) {
    const accessibleName = 
      received.getAttribute('aria-label') ||
      received.getAttribute('title') ||
      received.textContent?.trim();
    
    const pass = accessibleName === expectedName;
    
    return {
      pass,
      message: () =>
        pass
          ? `Expected element not to have accessible name "${expectedName}"`
          : `Expected element to have accessible name "${expectedName}", but received "${accessibleName}"`,
    };
  },
});

// ============================================================================
// GLOBAL TEST UTILITIES
// ============================================================================

/**
 * Utility to wait for animations to complete
 * Useful for testing components with CSS transitions
 */
global.waitForAnimation = async (duration = 300) => {
  await new Promise(resolve => setTimeout(resolve, duration));
};

/**
 * Utility to mock theme context
 * Provides light/dark mode testing support
 */
global.mockTheme = (theme = 'light') => {
  document.documentElement.classList.remove('light', 'dark');
  document.documentElement.classList.add(theme);
  document.documentElement.setAttribute('data-theme', theme);
};