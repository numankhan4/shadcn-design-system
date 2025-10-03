/**
 * URL Configuration Utilities
 * Provides environment-aware URL generation for documentation links
 */

// Default URLs for development
const DEFAULT_STORYBOOK_URL = 'http://localhost:6006';
const DEFAULT_DEMO_URL = 'http://localhost:3000';

/**
 * Get the configured Storybook URL from environment or default
 */
function getStorybookUrl() {
  return process.env.STORYBOOK_URL || DEFAULT_STORYBOOK_URL;
}

/**
 * Get the configured Demo app URL from environment or default
 */
function getDemoUrl() {
  return process.env.DEMO_URL || DEFAULT_DEMO_URL;
}

/**
 * Generate a Storybook story URL with proper base URL
 */
function getStorybookStoryUrl(path) {
  const baseUrl = getStorybookUrl();
  const cleanPath = path.startsWith('/') ? path.substring(1) : path;
  return `${baseUrl}/?${cleanPath}`;
}

/**
 * Generate Storybook documentation URL
 */
function getStorybookDocsUrl(docsPath) {
  const baseUrl = getStorybookUrl();
  return `${baseUrl}/?path=/docs/${docsPath}`;
}

/**
 * URL constants for easy reference
 */
const STORYBOOK_URLS = {
  // Base URLs
  BASE: () => getStorybookUrl(),
  
  // Introduction Pages  
  WELCOME: () => getStorybookDocsUrl('introduction-welcome--docs'),
  USAGE: () => getStorybookDocsUrl('introduction-usage--docs'),
  
  // Foundation Pages
  DESIGN_TOKENS: () => getStorybookDocsUrl('foundation-design-tokens--docs'),
  THEMING: () => getStorybookDocsUrl('foundation-theming-customization--docs'),
  
  // Component Pages
  BUTTON: () => getStorybookDocsUrl('ui-button--default'),
  
  // Examples  
  THEME_EXAMPLES: () => getStorybookDocsUrl('examples-theme-examples--docs'),
};

/**
 * Demo app URL constants
 */
const DEMO_URLS = {
  BASE: () => getDemoUrl(),
};

/**
 * Check if running in production environment
 */
function isProduction() {
  return process.env.NODE_ENV === 'production';
}

/**
 * Get environment-specific documentation links for README files
 */
function getDocumentationLinks() {
  return {
    storybook: getStorybookUrl(),
    demo: getDemoUrl(),
    storybookDocs: STORYBOOK_URLS.BASE(),
    designTokens: STORYBOOK_URLS.DESIGN_TOKENS(),
    theming: STORYBOOK_URLS.THEMING(),
    usage: STORYBOOK_URLS.USAGE(),
  };
}

// CommonJS exports
module.exports = {
  getStorybookUrl,
  getDemoUrl,
  getStorybookStoryUrl,
  getStorybookDocsUrl,
  STORYBOOK_URLS,
  DEMO_URLS,
  isProduction,
  getDocumentationLinks
};