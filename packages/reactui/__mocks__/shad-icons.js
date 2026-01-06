/**
 * Mock for @c4/shad-icons
 * Returns simple span elements for icon components in tests
 */

const React = require('react');

// Create a mock icon component factory
const createMockIcon = (name) => {
  const MockIcon = React.forwardRef(({ className, ...props }, ref) => 
    React.createElement('span', {
      ref,
      'data-testid': `icon-${name.toLowerCase()}`,
      'data-icon': name,
      className,
      'aria-hidden': 'true',
      ...props
    })
  );
  MockIcon.displayName = name;
  return MockIcon;
};

// Common icons used in components
module.exports = {
  // Navigation
  ChevronDown: createMockIcon('ChevronDown'),
  ChevronUp: createMockIcon('ChevronUp'),
  ChevronLeft: createMockIcon('ChevronLeft'),
  ChevronRight: createMockIcon('ChevronRight'),
  
  // Actions
  X: createMockIcon('X'),
  Check: createMockIcon('Check'),
  Plus: createMockIcon('Plus'),
  Minus: createMockIcon('Minus'),
  
  // Status
  AlertCircle: createMockIcon('AlertCircle'),
  AlertTriangle: createMockIcon('AlertTriangle'),
  Info: createMockIcon('Info'),
  CheckCircle: createMockIcon('CheckCircle'),
  
  // UI
  Search: createMockIcon('Search'),
  Menu: createMockIcon('Menu'),
  MoreHorizontal: createMockIcon('MoreHorizontal'),
  MoreVertical: createMockIcon('MoreVertical'),
  Settings: createMockIcon('Settings'),
  User: createMockIcon('User'),
  
  // File/Folder
  File: createMockIcon('File'),
  Folder: createMockIcon('Folder'),
  FolderOpen: createMockIcon('FolderOpen'),
  
  // Media
  Eye: createMockIcon('Eye'),
  EyeOff: createMockIcon('EyeOff'),
  Copy: createMockIcon('Copy'),
  Trash: createMockIcon('Trash'),
  Edit: createMockIcon('Edit'),
  
  // Arrows
  ArrowUp: createMockIcon('ArrowUp'),
  ArrowDown: createMockIcon('ArrowDown'),
  ArrowLeft: createMockIcon('ArrowLeft'),
  ArrowRight: createMockIcon('ArrowRight'),
  
  // Calendar
  Calendar: createMockIcon('Calendar'),
  Clock: createMockIcon('Clock'),
  
  // Loading
  Loader: createMockIcon('Loader'),
  Loader2: createMockIcon('Loader2'),
  
  // Theme
  Sun: createMockIcon('Sun'),
  Moon: createMockIcon('Moon'),
  
  // Misc
  Circle: createMockIcon('Circle'),
  Square: createMockIcon('Square'),
  Star: createMockIcon('Star'),
  Heart: createMockIcon('Heart'),
  Home: createMockIcon('Home'),
  Mail: createMockIcon('Mail'),
  Phone: createMockIcon('Phone'),
  
  // Default export for dynamic imports
  default: createMockIcon('DefaultIcon'),
};
