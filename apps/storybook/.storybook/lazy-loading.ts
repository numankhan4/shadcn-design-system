/**
 * Story Lazy Loading Configuration
 * 
 * This configuration enables dynamic imports for heavy component stories
 * to improve initial load time and reduce bundle size.
 * 
 * Usage in story files:
 * 
 * // Instead of:
 * import { MyHeavyComponent } from '@c4/reactui';
 * 
 * // Use:
 * const MyHeavyComponent = lazy(() => import('@c4/reactui').then(m => ({ default: m.MyHeavyComponent })));
 */

export const LAZY_LOAD_COMPONENTS = [
  // Chart components (heavy dependencies: recharts, d3)
  'Chart',
  'ChartAdvanced',
  'ChartDashboard',
  
  // Data table components (heavy: @tanstack/react-table)
  'DataTable',
  'DataTableAdvanced',
  
  // Rich text / code editors
  'CodeEditor',
  'RichTextEditor',
  
  // Calendar and date pickers (heavy: date-fns, react-day-picker)
  'Calendar',
  'CalendarPro',
  'DateRangePicker',
  'DatePicker',
  
  // Phone input (heavy: libphonenumber-js)
  'PhoneInput',
  
  // File upload (heavy: file handling)
  'FileUpload',
  'FileTree',
  
  // Tour and onboarding (heavy: shepherd.js)
  'Tour',
  'TourPro',
  
  // Signature components
  'SignaturePad',
  'SignaturePro',
];

/**
 * Check if a component should be lazy loaded
 */
export function shouldLazyLoad(componentName: string): boolean {
  return LAZY_LOAD_COMPONENTS.includes(componentName);
}

/**
 * Helper to create lazy-loaded component for stories
 */
export function createLazyComponent<T>(
  importFn: () => Promise<{ [key: string]: T }>,
  componentName: string
) {
  return async () => {
    const module = await importFn();
    return { default: module[componentName] };
  };
}
