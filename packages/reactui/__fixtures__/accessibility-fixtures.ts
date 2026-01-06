/**
 * Accessibility Fixtures
 * 
 * Test data for accessibility testing including ARIA attributes,
 * keyboard navigation, and screen reader scenarios.
 */

// ============================================================================
// KEYBOARD EVENT FIXTURES
// ============================================================================

export const keyboardEvents = {
  // Navigation keys
  Tab: { key: 'Tab', code: 'Tab', keyCode: 9 },
  ShiftTab: { key: 'Tab', code: 'Tab', keyCode: 9, shiftKey: true },
  Enter: { key: 'Enter', code: 'Enter', keyCode: 13 },
  Space: { key: ' ', code: 'Space', keyCode: 32 },
  Escape: { key: 'Escape', code: 'Escape', keyCode: 27 },
  
  // Arrow keys
  ArrowUp: { key: 'ArrowUp', code: 'ArrowUp', keyCode: 38 },
  ArrowDown: { key: 'ArrowDown', code: 'ArrowDown', keyCode: 40 },
  ArrowLeft: { key: 'ArrowLeft', code: 'ArrowLeft', keyCode: 37 },
  ArrowRight: { key: 'ArrowRight', code: 'ArrowRight', keyCode: 39 },
  
  // Home/End
  Home: { key: 'Home', code: 'Home', keyCode: 36 },
  End: { key: 'End', code: 'End', keyCode: 35 },
  
  // Page navigation
  PageUp: { key: 'PageUp', code: 'PageUp', keyCode: 33 },
  PageDown: { key: 'PageDown', code: 'PageDown', keyCode: 34 },
  
  // Modifier combinations
  CtrlA: { key: 'a', code: 'KeyA', keyCode: 65, ctrlKey: true },
  CtrlC: { key: 'c', code: 'KeyC', keyCode: 67, ctrlKey: true },
  CtrlV: { key: 'v', code: 'KeyV', keyCode: 86, ctrlKey: true },
};

/**
 * Creates a keyboard event for testing
 * @param key - Key configuration from keyboardEvents
 */
export function createKeyboardEvent(
  key: keyof typeof keyboardEvents,
  type: 'keydown' | 'keyup' | 'keypress' = 'keydown'
): KeyboardEvent {
  return new KeyboardEvent(type, keyboardEvents[key]);
}

// ============================================================================
// ARIA ROLE FIXTURES
// ============================================================================

export const ariaRoles = {
  // Widget roles
  button: 'button',
  checkbox: 'checkbox',
  combobox: 'combobox',
  dialog: 'dialog',
  gridcell: 'gridcell',
  link: 'link',
  listbox: 'listbox',
  menu: 'menu',
  menuitem: 'menuitem',
  menuitemcheckbox: 'menuitemcheckbox',
  menuitemradio: 'menuitemradio',
  option: 'option',
  progressbar: 'progressbar',
  radio: 'radio',
  scrollbar: 'scrollbar',
  searchbox: 'searchbox',
  slider: 'slider',
  spinbutton: 'spinbutton',
  switch: 'switch',
  tab: 'tab',
  tabpanel: 'tabpanel',
  textbox: 'textbox',
  tooltip: 'tooltip',
  treeitem: 'treeitem',
  
  // Composite roles
  grid: 'grid',
  listbox_: 'listbox',
  menu_: 'menu',
  radiogroup: 'radiogroup',
  tablist: 'tablist',
  tree: 'tree',
  treegrid: 'treegrid',
  
  // Document structure
  article: 'article',
  heading: 'heading',
  img: 'img',
  list: 'list',
  listitem: 'listitem',
  region: 'region',
  separator: 'separator',
  table: 'table',
  
  // Landmark roles
  banner: 'banner',
  complementary: 'complementary',
  contentinfo: 'contentinfo',
  form: 'form',
  main: 'main',
  navigation: 'navigation',
  search: 'search',
};

// ============================================================================
// ARIA ATTRIBUTE FIXTURES
// ============================================================================

export const ariaAttributes = {
  // State attributes
  ariaChecked: 'aria-checked',
  ariaDisabled: 'aria-disabled',
  ariaExpanded: 'aria-expanded',
  ariaHidden: 'aria-hidden',
  ariaInvalid: 'aria-invalid',
  ariaPressed: 'aria-pressed',
  ariaSelected: 'aria-selected',
  
  // Property attributes
  ariaLabel: 'aria-label',
  ariaLabelledBy: 'aria-labelledby',
  ariaDescribedBy: 'aria-describedby',
  ariaControls: 'aria-controls',
  ariaOwns: 'aria-owns',
  ariaLive: 'aria-live',
  ariaBusy: 'aria-busy',
  ariaAtomic: 'aria-atomic',
  ariaRelevant: 'aria-relevant',
  
  // Relationship attributes
  ariaActiveDescendant: 'aria-activedescendant',
  ariaFlowTo: 'aria-flowto',
  ariaPosinset: 'aria-posinset',
  ariaSetsize: 'aria-setsize',
};

// ============================================================================
// FOCUS MANAGEMENT FIXTURES
// ============================================================================

export interface FocusTrapConfig {
  initialFocus?: string; // Selector for initial focus
  returnFocus?: boolean; // Whether to return focus on close
  preventScroll?: boolean; // Prevent scroll on focus
}

export const focusTrapScenarios = {
  dialog: {
    initialFocus: '[data-autofocus]',
    returnFocus: true,
    preventScroll: true,
  },
  dropdown: {
    initialFocus: '[role="menuitem"]:first-child',
    returnFocus: true,
    preventScroll: false,
  },
  combobox: {
    initialFocus: '[role="option"]:first-child',
    returnFocus: false,
    preventScroll: false,
  },
};

/**
 * Gets all focusable elements within a container
 * @param container - Container element
 */
export function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const selector = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ].join(', ');
  
  return Array.from(container.querySelectorAll<HTMLElement>(selector));
}

// ============================================================================
// SCREEN READER FIXTURES
// ============================================================================

export const screenReaderAnnouncements = {
  // Button states
  buttonPressed: 'Button pressed',
  buttonReleased: 'Button released',
  
  // Form states
  formError: 'Form contains errors',
  formSuccess: 'Form submitted successfully',
  fieldRequired: 'This field is required',
  fieldInvalid: 'Invalid input',
  
  // Loading states
  loading: 'Loading',
  loadingComplete: 'Loading complete',
  
  // Selection states
  selected: 'Selected',
  deselected: 'Deselected',
  
  // Expanded states
  expanded: 'Expanded',
  collapsed: 'Collapsed',
  
  // Navigation
  navigationOpened: 'Navigation opened',
  navigationClosed: 'Navigation closed',
};

// ============================================================================
// LIVE REGION FIXTURES
// ============================================================================

export interface LiveRegionConfig {
  'aria-live': 'off' | 'polite' | 'assertive';
  'aria-atomic'?: boolean;
  'aria-relevant'?: 'additions' | 'removals' | 'text' | 'all';
}

export const liveRegionConfigs: Record<string, LiveRegionConfig> = {
  // Status messages (non-urgent)
  status: {
    'aria-live': 'polite',
    'aria-atomic': true,
  },
  
  // Alert messages (urgent)
  alert: {
    'aria-live': 'assertive',
    'aria-atomic': true,
  },
  
  // Dynamic content updates
  updates: {
    'aria-live': 'polite',
    'aria-relevant': 'additions',
  },
  
  // Search results
  searchResults: {
    'aria-live': 'polite',
    'aria-atomic': false,
    'aria-relevant': 'all',
  },
};

// ============================================================================
// WCAG TEST SCENARIOS
// ============================================================================

export const wcagScenarios = {
  // 1.3.1 Info and Relationships
  formLabels: {
    rule: '1.3.1',
    description: 'Form inputs must have associated labels',
    test: (input: HTMLElement) => {
      const labelId = input.getAttribute('aria-labelledby');
      const label = input.getAttribute('aria-label');
      const htmlFor = document.querySelector(`label[for="${input.id}"]`);
      return Boolean(labelId || label || htmlFor);
    },
  },
  
  // 2.1.1 Keyboard
  keyboardAccessible: {
    rule: '2.1.1',
    description: 'All functionality must be keyboard accessible',
    test: (element: HTMLElement) => {
      const tabIndex = element.getAttribute('tabindex');
      const isNativelyFocusable = ['A', 'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA'].includes(element.tagName);
      return isNativelyFocusable || (tabIndex !== null && tabIndex !== '-1');
    },
  },
  
  // 2.4.4 Link Purpose
  linkPurpose: {
    rule: '2.4.4',
    description: 'Link purpose must be clear from link text',
    test: (link: HTMLAnchorElement) => {
      const text = link.textContent?.trim() || '';
      const ariaLabel = link.getAttribute('aria-label') || '';
      const accessibleName = ariaLabel || text;
      // Check that it's not generic like "click here" or "read more"
      const genericPatterns = /^(click|here|read more|learn more|link)$/i;
      return accessibleName.length > 0 && !genericPatterns.test(accessibleName);
    },
  },
  
  // 4.1.2 Name, Role, Value
  nameRoleValue: {
    rule: '4.1.2',
    description: 'UI components must have accessible name, role, and value',
    test: (element: HTMLElement) => {
      const role = element.getAttribute('role') || element.tagName.toLowerCase();
      const name = element.getAttribute('aria-label') || 
                   element.getAttribute('title') || 
                   element.textContent?.trim();
      return Boolean(role && name);
    },
  },
};

// ============================================================================
// COLOR CONTRAST FIXTURES
// ============================================================================

export const colorContrastRatios = {
  // WCAG AA requirements
  normalTextAA: 4.5,
  largeTextAA: 3,
  uiComponentsAA: 3,
  
  // WCAG AAA requirements
  normalTextAAA: 7,
  largeTextAAA: 4.5,
};

// ============================================================================
// TOUCH TARGET FIXTURES
// ============================================================================

export const touchTargetSizes = {
  // Minimum sizes for touch targets (in pixels)
  minimum: 44, // WCAG 2.5.5 - Target Size (Enhanced)
  recommended: 48, // Material Design recommendation
  
  // Spacing between touch targets
  minimumSpacing: 8,
};
