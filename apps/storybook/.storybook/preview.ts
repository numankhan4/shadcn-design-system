import type { Preview } from '@storybook/react-vite';
// import { themes } from 'storybook/theming';
import '../styles/globals.css';
import './mdx-styles.css';

const preview: Preview = {
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Global theme for components',
      defaultValue: 'light',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: [
          { value: 'light', title: 'Light', icon: 'circlehollow' },
          { value: 'dark', title: 'Dark', icon: 'circle' },
          { value: 'highContrast', title: 'High Contrast', icon: 'contrast' },
          { value: 'highContrastDark', title: 'High Contrast Dark', icon: 'contrast' },
        ],
        dynamicTitle: true,
      },
    },
    textSize: {
      name: 'Text Size',
      description: 'Font size multiplier',
      defaultValue: '16',
      toolbar: {
        title: 'Text Size',
        icon: 'typography',
        items: [
          { value: '12', title: '12px' },
          { value: '14', title: '14px' },
          { value: '16', title: '16px (Default)' },
          { value: '18', title: '18px' },
          { value: '20', title: '20px' },
        ],
        dynamicTitle: true,
      },
    },
  },

  decorators: [
    (Story, context) => {
      const theme = context.globals.theme;
      const textSize = context.globals.textSize || '16';
      
      // Apply theme to preview iframe (where story renders)
      document.documentElement.setAttribute('data-theme', theme);
      document.documentElement.style.fontSize = `${textSize}px`;
      
      // Apply dark class for dark themes
      if (theme === 'dark' || theme === 'highContrastDark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }

      // Notify parent frame (Storybook manager UI) about theme change
      try {
        if (window.parent && window.parent !== window) {
          // Try direct DOM access first
          try {
            window.parent.document.documentElement.setAttribute('data-theme', theme);
            window.parent.document.documentElement.style.fontSize = `${textSize}px`;
            
            if (theme === 'dark' || theme === 'highContrastDark') {
              window.parent.document.documentElement.classList.add('dark');
            } else {
              window.parent.document.documentElement.classList.remove('dark');
            }
          } catch (domError) {
            // If direct access fails, use postMessage
            window.parent.postMessage({
              type: 'STORYBOOK_THEME_CHANGE',
              theme: theme,
              textSize: textSize
            }, '*');
          }
        }
      } catch (e) {
        // Silently fail if parent access is restricted
      }

      // Add title attributes to TOC links for tooltip support
      setTimeout(() => {
        const tocLinks = document.querySelectorAll('.toc-wrapper .toc-link');
        tocLinks.forEach((link) => {
          const linkElement = link as HTMLElement;
          if (!linkElement.hasAttribute('title') && linkElement.textContent) {
            linkElement.setAttribute('title', linkElement.textContent.trim());
          }
        });
      }, 100);

      return Story();
    },
  ],

  parameters: {
    // Disable default backgrounds (using theme instead)
    backgrounds: {
      grid: {
        disable: false,
        cellSize: 8,
        cellAmount: 5,
        opacity: 0.3,
      },

      options: {
        light: { name: 'light', value: '#FFFFFF' },
        "gray-50": { name: 'gray-50', value: '#F9FAFB' },
        "gray-100": { name: 'gray-100', value: '#F3F4F6' },
        "gray-200": { name: 'gray-200', value: '#E5E7EB' },
        dark: { name: 'dark', value: '#1F2937' },
        black: { name: 'black', value: '#000000' },
        "blue-50": { name: 'blue-50', value: '#EFF6FF' },
        "blue-100": { name: 'blue-100', value: '#DBEAFE' }
      }
    },

    // Story organization
    options: {
      storySort: {
        method: 'alphabetical',
        order: [
          'Introduction',
          ['Welcome', 'Installation', 'Usage Guide', 'Changelog'],
          'Design Tokens',
          ['Overview', 'Colors', 'Typography', 'Spacing', 'Shadows', 'Breakpoints'],
          'Foundation',
          'Components',
          ['Components/Overview', 'Components/Basic', 'Components/Form', 'Components/Layout', 'Components/Navigation', 'Components/Feedback'],
          'Patterns',
          ['Form Patterns', 'Navigation Patterns', 'Layout Patterns'],
          'Developer',
          ['Architecture', 'Contributing', 'Testing', 'Theming'],
        ],
      },
    },

    // Actions
    actions: { 
      argTypesRegex: '^on[A-Z].*',
    },

    // Controls
    controls: {
      expanded: true,
      sort: 'requiredFirst',
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
      hideNoControlsWarning: true,
    },

    // Docs configuration
    docs: {
      // theme: themes.light,
      codePanel: true, // Enable Code panel in bottom addons panel
      toc: {
        contentsSelector: '.sbdocs-content',
        headingSelector: 'h1, h2, h3',
        title: 'On this page',
        disable: false,
      },
      canvas: {
        sourceState: 'hidden', 
      },
      source: {
        type: 'code',
        language: 'tsx',
      },
    },

   
    layout: 'centered', 

    // Viewport configuration
    viewport: {
      options: {
        mobile: {
          name: 'Mobile',
          styles: { width: '375px', height: '667px' },
          type: 'mobile',
        },
        mobileLandscape: {
          name: 'Mobile Landscape',
          styles: { width: '667px', height: '375px' },
          type: 'mobile',
        },
        tablet: {
          name: 'Tablet',
          styles: { width: '768px', height: '1024px' },
          type: 'tablet',
        },
        tabletLandscape: {
          name: 'Tablet Landscape',
          styles: { width: '1024px', height: '768px' },
          type: 'tablet',
        },
        desktop: {
          name: 'Desktop',
          styles: { width: '1280px', height: '800px' },
          type: 'desktop',
        },
        desktopLarge: {
          name: 'Large Desktop',
          styles: { width: '1440px', height: '900px' },
          type: 'desktop',
        },
        wide: {
          name: 'Wide',
          styles: { width: '1920px', height: '1080px' },
          type: 'desktop',
        },
      }
    },

    // Measure tool
    measure: {
      enable: true,
    },

    // Outline tool
    outline: {
      enable: true,
    },

    // Accessibility - WCAG 2.2 AA Compliance (color-contrast at WCAG 2.1 AA: 4.5:1)
    a11y: {
      context: '#storybook-root',
      config: {
        rules: [
          // WCAG 2.1 Level A rules
          { id: 'area-alt', enabled: true },
          { id: 'audio-caption', enabled: true },
          { id: 'button-name', enabled: true },
          { id: 'bypass', enabled: true },
          { id: 'document-title', enabled: false },
          { id: 'form-field-multiple-labels', enabled: true },
          { id: 'frame-title', enabled: true },
          { id: 'html-has-lang', enabled: false },
          { id: 'html-lang-valid', enabled: false },
          { id: 'image-alt', enabled: true },
          { id: 'input-button-name', enabled: true },
          { id: 'input-image-alt', enabled: true },
          { id: 'label', enabled: true },
          { id: 'link-name', enabled: true },
          { id: 'list', enabled: true },
          { id: 'listitem', enabled: true },
          { id: 'object-alt', enabled: true },
          { id: 'video-caption', enabled: true },
          
          // WCAG 2.1 Level AA rules
          { id: 'color-contrast', enabled: true },
          { id: 'link-in-text-block', enabled: true },
          { id: 'autocomplete-valid', enabled: true },
          { id: 'avoid-inline-spacing', enabled: true },
          
          // WCAG 2.2 Level AA rules (new)
          { id: 'target-size', enabled: true }, // 2.5.8 - Minimum 24x24px touch targets
          { id: 'focus-order-semantics', enabled: true }, // 2.4.11 - Focus not obscured
          
          // ARIA rules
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
          
          // Structure rules
          { id: 'definition-list', enabled: true },
          { id: 'dlitem', enabled: true },
          { id: 'duplicate-id-active', enabled: true },
          { id: 'duplicate-id-aria', enabled: true },
          { id: 'duplicate-id', enabled: true },
          { id: 'heading-order', enabled: true },
          { id: 'table-duplicate-name', enabled: true },
          { id: 'td-headers-attr', enabled: true },
          { id: 'th-has-data-cells', enabled: true },
          
          // Disable page-level rules
          { id: 'landmark-one-main', enabled: false },
          { id: 'page-has-heading-one', enabled: false },
          { id: 'region', enabled: false },
        ],
      },
      options: {
        runOnly: {
          type: 'tag',
          values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'],
        },
      },
      manual: false,
    },
  },

  initialGlobals: {
    viewport: {
      value: 'desktop',
      isRotated: false
    },

    backgrounds: {
      value: 'light'
    }
  }
};

export default preview;