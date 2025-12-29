import { create } from '@storybook/theming/create';

export default create({
  base: 'light',

  // Brand
  brandTitle: 'C4 Design',
  brandUrl: '#',
  brandImage: './c4-logo.svg', // Logo with text
  brandTarget: '_self',

  // Colors - Primary Blues 
  colorPrimary: '#2563EB', // Blue-600
  colorSecondary: '#3B82F6', // Blue-500

  // UI Base Colors
  appBg: '#F9FAFB', // Gray-50 - Sidebar background
  appContentBg: '#FFFFFF', // White - Main content background
  appBorderColor: '#E5E7EB', // Gray-200 - Borders
  appBorderRadius: 8,

  // Typography
  fontBase: "'Inter', -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
  fontCode: '"Fira Code", "SF Mono", Consolas, monospace',

  // Text colors
  textColor: '#111827', // Gray-900 - Primary text
  textInverseColor: '#FFFFFF', // White
  textMutedColor: '#6B7280', // Gray-500 - Secondary text

  // Toolbar (Top bar)
  barTextColor: '#6B7280', // Gray-500
  barSelectedColor: '#2563EB', // Blue-600
  barHoverColor: '#3B82F6', // Blue-500
  barBg: '#FFFFFF', // White toolbar

  // Button colors
  buttonBg: '#FFFFFF',
  buttonBorder: '#D1D5DB', // Gray-300
  booleanBg: '#E5E7EB', // Gray-200
  booleanSelectedBg: '#2563EB', // Blue-600

  // Form colors
  inputBg: '#FFFFFF',
  inputBorder: '#D1D5DB', // Gray-300
  inputTextColor: '#111827', // Gray-900
  inputBorderRadius: 6,

  // Grid
  gridCellSize: 8,
});