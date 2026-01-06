/**
 * Responsive Fixtures
 * 
 * Test data for responsive design testing including viewports,
 * breakpoints, and layout scenarios.
 */

// ============================================================================
// VIEWPORT DEFINITIONS
// ============================================================================

export interface Viewport {
  name: string;
  width: number;
  height: number;
  deviceScaleFactor?: number;
  isMobile?: boolean;
  hasTouch?: boolean;
}

export const viewports: Record<string, Viewport> = {
  // Mobile devices
  mobileS: {
    name: 'Mobile S',
    width: 320,
    height: 568,
    isMobile: true,
    hasTouch: true,
  },
  mobileM: {
    name: 'Mobile M',
    width: 375,
    height: 667,
    isMobile: true,
    hasTouch: true,
  },
  mobileL: {
    name: 'Mobile L',
    width: 425,
    height: 812,
    isMobile: true,
    hasTouch: true,
  },
  
  // Tablets
  tablet: {
    name: 'Tablet',
    width: 768,
    height: 1024,
    isMobile: false,
    hasTouch: true,
  },
  tabletLandscape: {
    name: 'Tablet Landscape',
    width: 1024,
    height: 768,
    isMobile: false,
    hasTouch: true,
  },
  
  // Desktop
  laptop: {
    name: 'Laptop',
    width: 1024,
    height: 768,
    isMobile: false,
    hasTouch: false,
  },
  laptopL: {
    name: 'Laptop L',
    width: 1440,
    height: 900,
    isMobile: false,
    hasTouch: false,
  },
  desktop: {
    name: 'Desktop',
    width: 1920,
    height: 1080,
    isMobile: false,
    hasTouch: false,
  },
  desktop4K: {
    name: '4K Desktop',
    width: 2560,
    height: 1440,
    isMobile: false,
    hasTouch: false,
  },
};

// ============================================================================
// TAILWIND BREAKPOINTS
// ============================================================================

export const tailwindBreakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

/**
 * Gets the current breakpoint name based on width
 * @param width - Viewport width in pixels
 */
export function getBreakpoint(width: number): string {
  if (width < tailwindBreakpoints.sm) return 'xs';
  if (width < tailwindBreakpoints.md) return 'sm';
  if (width < tailwindBreakpoints.lg) return 'md';
  if (width < tailwindBreakpoints.xl) return 'lg';
  if (width < tailwindBreakpoints['2xl']) return 'xl';
  return '2xl';
}

// ============================================================================
// MEDIA QUERY HELPERS
// ============================================================================

export const mediaQueries = {
  // Screen size queries
  mobile: '(max-width: 767px)',
  tablet: '(min-width: 768px) and (max-width: 1023px)',
  desktop: '(min-width: 1024px)',
  
  // Orientation
  portrait: '(orientation: portrait)',
  landscape: '(orientation: landscape)',
  
  // Features
  touchDevice: '(hover: none) and (pointer: coarse)',
  mouseDevice: '(hover: hover) and (pointer: fine)',
  
  // Preferences
  prefersReducedMotion: '(prefers-reduced-motion: reduce)',
  prefersDarkMode: '(prefers-color-scheme: dark)',
  prefersLightMode: '(prefers-color-scheme: light)',
  prefersHighContrast: '(prefers-contrast: more)',
};

/**
 * Mocks matchMedia for specific query
 * @param query - Media query string
 * @param matches - Whether the query should match
 */
export function mockMediaQuery(query: string, matches: boolean): void {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: jest.fn().mockImplementation((q: string) => ({
      matches: q === query ? matches : false,
      media: q,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    })),
  });
}

// ============================================================================
// VIEWPORT SIMULATION
// ============================================================================

/**
 * Simulates a viewport size for testing
 * @param viewport - Viewport configuration
 */
export function simulateViewport(viewport: Viewport): void {
  Object.defineProperty(window, 'innerWidth', {
    writable: true,
    configurable: true,
    value: viewport.width,
  });
  
  Object.defineProperty(window, 'innerHeight', {
    writable: true,
    configurable: true,
    value: viewport.height,
  });
  
  // Trigger resize event
  window.dispatchEvent(new Event('resize'));
}

/**
 * Resets viewport to default desktop size
 */
export function resetViewport(): void {
  simulateViewport(viewports.desktop);
}

// ============================================================================
// RESPONSIVE LAYOUT ASSERTIONS
// ============================================================================

export interface LayoutExpectation {
  viewport: string;
  expectedClasses?: string[];
  unexpectedClasses?: string[];
  expectedStyles?: Record<string, string>;
  visibleElements?: string[];
  hiddenElements?: string[];
}

export const responsiveLayoutTests: LayoutExpectation[] = [
  {
    viewport: 'mobileM',
    expectedClasses: ['flex-col', 'w-full'],
    unexpectedClasses: ['flex-row', 'w-1/2'],
    hiddenElements: ['.desktop-only', '.sidebar'],
  },
  {
    viewport: 'tablet',
    expectedClasses: ['flex-row', 'gap-4'],
    visibleElements: ['.sidebar'],
  },
  {
    viewport: 'desktop',
    expectedClasses: ['flex-row', 'gap-6', 'max-w-7xl'],
    visibleElements: ['.sidebar', '.toolbar'],
  },
];

// ============================================================================
// CONTAINER QUERY FIXTURES
// ============================================================================

export const containerSizes = {
  xs: 200,
  sm: 384,
  md: 448,
  lg: 512,
  xl: 576,
  '2xl': 672,
  '3xl': 768,
  '4xl': 896,
  '5xl': 1024,
};

// ============================================================================
// RESPONSIVE TESTING UTILITIES
// ============================================================================

/**
 * Runs a test at multiple viewport sizes
 * @param viewportNames - Array of viewport names to test
 * @param testFn - Test function to run at each viewport
 */
export async function testAtViewports(
  viewportNames: (keyof typeof viewports)[],
  testFn: (viewport: Viewport) => void | Promise<void>
): Promise<void> {
  for (const name of viewportNames) {
    const viewport = viewports[name];
    simulateViewport(viewport);
    await testFn(viewport);
  }
  resetViewport();
}

/**
 * Common viewport combinations for testing
 */
export const viewportCombinations = {
  // Test all major breakpoints
  allBreakpoints: ['mobileM', 'tablet', 'laptop', 'desktop'] as const,
  
  // Test mobile and desktop only
  mobileAndDesktop: ['mobileM', 'desktop'] as const,
  
  // Test all mobile sizes
  allMobile: ['mobileS', 'mobileM', 'mobileL'] as const,
  
  // Test responsive transition points
  transitionPoints: ['mobileL', 'tablet', 'laptop'] as const,
};
