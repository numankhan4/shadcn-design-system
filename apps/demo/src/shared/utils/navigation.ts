/**
 * Navigation configuration for the demo app
 */
export interface NavItem {
  name: string;
  href: string;
  icon?: string;
  description: string;
  badge?: string;
}

export const mainNavigation: NavItem[] = [
  {
    name: 'Home',
    href: '/',
    description: 'Overview and quick navigation',
  },
  {
    name: 'Components',
    href: '/components',
    description: 'ReactUI component playground and documentation',
    badge: 'Interactive',
  },
  {
    name: 'Icons',
    href: '/icons',
    description: 'Icon system showcase and usage examples',
    badge: '990+ Icons',
  },
  {
    name: 'Themes',
    href: '/themes',
    description: 'Theme customization and preview tools',
    badge: 'Customizable',
  },
  {
    name: 'Documentation',
    href: '/docs',
    description: 'Developer guidelines and API reference',
  },
];

export const componentCategories = [
  {
    name: 'Layout',
    description: 'Structural components for organizing content',
    components: ['Container', 'Grid', 'Stack', 'Divider'],
  },
  {
    name: 'Navigation',
    description: 'Components for app navigation and wayfinding',
    components: ['Breadcrumb', 'Menu', 'Tabs', 'Pagination'],
  },
  {
    name: 'Input',
    description: 'Form controls and input components',
    components: ['Button', 'Input', 'Select', 'Checkbox', 'Radio'],
  },
  {
    name: 'Display',
    description: 'Components for displaying data and content',
    components: ['Card', 'Badge', 'Avatar', 'Table', 'List'],
  },
  {
    name: 'Feedback',
    description: 'Components for user feedback and status',
    components: ['Alert', 'Toast', 'Modal', 'Tooltip', 'Progress'],
  },
];

export const iconCategories = [
  'Actions',
  'Arrows',
  'Business',
  'Communication',
  'Design',
  'Devices',
  'Files',
  'Finance',
  'Health',
  'Interface',
  'Media',
  'Navigation',
  'Nature',
  'Security',
  'Shopping',
  'Social',
  'Transportation',
  'Weather',
];