import type { Preview } from '@storybook/react';
import '../src/index.css';
import './mdx-styles.css';

const preview: Preview = {
 
  globalTypes: {
    theme: {
      name: "Theme",
      description: "Global theme for components",
      defaultValue: "light",
      toolbar: {
        icon: "circlehollow",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
          { value: "highContrast", title: "High Contrast" },
          { value: "highContrastDark", title: "High Contrast Dark" },
        ],
      },
    },
  },
  decorators: [
  (Story, context) => {
    const theme = context.globals.theme;
    // Set theme on Storybook UI
    document.documentElement.setAttribute("data-theme", theme);

    // Set theme on preview iframe
    const iframe = document.getElementById('storybook-preview-iframe') as HTMLIFrameElement;
    if (iframe && iframe.contentDocument) {
      iframe.contentDocument.documentElement.setAttribute("data-theme", theme);
    }

    return Story();
  },
],
  parameters: {
     backgrounds: { disable: true },
    options: {
      storySort: {
        order: [
          'Introduction',
          ['Welcome', 'Usage Guide', 'Changelog'],
          'Design Tokens',
          'Components',
          'Patterns',
          'Developer',
          'Changelog'
        ],
      },
    },
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: { 
      expanded: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    // Enable a11y addon - WCAG 2.1 Level AAA Compliance
    a11y: {
      // Element to run accessibility checks on
      element: '#storybook-root',
      
      // Axe-core configuration for WCAG 2.1 AAA
      config: {
        rules: [
          // WCAG 2.1 Level A rules
          { id: 'area-alt', enabled: true },              // 1.1.1 Non-text Content
          { id: 'audio-caption', enabled: true },         // 1.2.2 Captions (Prerecorded)
          { id: 'button-name', enabled: true },           // 4.1.2 Name, Role, Value
          { id: 'bypass', enabled: true },                // 2.4.1 Bypass Blocks
          { id: 'document-title', enabled: false },       // 2.4.2 (page-level)
          { id: 'form-field-multiple-labels', enabled: true }, // 3.3.2 Labels or Instructions
          { id: 'frame-title', enabled: true },           // 4.1.2 Name, Role, Value
          { id: 'html-has-lang', enabled: false },        // 3.1.1 (page-level)
          { id: 'html-lang-valid', enabled: false },      // 3.1.1 (page-level)
          { id: 'image-alt', enabled: true },             // 1.1.1 Non-text Content
          { id: 'input-button-name', enabled: true },     // 4.1.2 Name, Role, Value
          { id: 'input-image-alt', enabled: true },       // 1.1.1 Non-text Content
          { id: 'label', enabled: true },                 // 3.3.2 Labels or Instructions
          { id: 'link-name', enabled: true },             // 4.1.2 Name, Role, Value
          { id: 'list', enabled: true },                  // 1.3.1 Info and Relationships
          { id: 'listitem', enabled: true },              // 1.3.1 Info and Relationships
          { id: 'object-alt', enabled: true },            // 1.1.1 Non-text Content
          { id: 'video-caption', enabled: true },         // 1.2.2 Captions (Prerecorded)
          
          // WCAG 2.1 Level AA rules
          { id: 'color-contrast', enabled: true },        // 1.4.3 Contrast (Minimum)
          { id: 'link-in-text-block', enabled: true },    // 1.4.1 Use of Color
          { id: 'autocomplete-valid', enabled: true },    // 1.3.5 Identify Input Purpose (2.1)
          { id: 'avoid-inline-spacing', enabled: true },  // 1.4.12 Text Spacing (2.1)
          
          // WCAG 2.1 Level AAA rules
          { id: 'color-contrast-enhanced', enabled: true }, // 1.4.6 Contrast (Enhanced) - 7:1 ratio
          { id: 'link-in-text-block', enabled: true },    // 1.4.1 Use of Color (stricter)
          { id: 'target-size', enabled: true },           // 2.5.5 Target Size (Minimum) (2.1)
          
          // ARIA rules (WCAG 4.1.2)
          { id: 'aria-allowed-attr', enabled: true },
          { id: 'aria-allowed-role', enabled: true },
          { id: 'aria-hidden-body', enabled: true },
          { id: 'aria-hidden-focus', enabled: true },
          { id: 'aria-input-field-name', enabled: true },
          { id: 'aria-required-attr', enabled: true },
          { id: 'aria-required-children', enabled: true },
          { id: 'aria-required-parent', enabled: true },
          { id: 'aria-roledescription', enabled: true },
          { id: 'aria-roles', enabled: true },
          { id: 'aria-toggle-field-name', enabled: true },
          { id: 'aria-valid-attr-value', enabled: true },
          { id: 'aria-valid-attr', enabled: true },
          
          // Structure rules (WCAG 1.3.1)
          { id: 'definition-list', enabled: true },
          { id: 'dlitem', enabled: true },
          { id: 'duplicate-id-active', enabled: true },
          { id: 'duplicate-id-aria', enabled: true },
          { id: 'duplicate-id', enabled: true },
          { id: 'heading-order', enabled: true },
          { id: 'table-duplicate-name', enabled: true },
          { id: 'td-headers-attr', enabled: true },
          { id: 'th-has-data-cells', enabled: true },
          
          // Disable page-level rules (not applicable for components)
          { id: 'landmark-one-main', enabled: false },
          { id: 'page-has-heading-one', enabled: false },
          { id: 'region', enabled: false },
        ],
      },
      
      // Run WCAG 2.1 Level A, AA, and AAA checks
      options: {
        runOnly: {
          type: 'tag',
          values: ['wcag2a', 'wcag2aa', 'wcag2aaa', 'wcag21a', 'wcag21aa', 'wcag21aaa'],
        },
      },
      
      // Auto-run accessibility tests
      manual: false,
    },
  },
};

export default preview;
