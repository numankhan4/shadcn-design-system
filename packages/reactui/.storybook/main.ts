import type { StorybookConfig } from '@storybook/react-vite';
// Simplified: use literal addon names

// Official Storybook story ordering configuration
const storyOrder = [
  'Introduction',
  'Design Tokens',
  ['Design Tokens/Getting Started', 'Design Tokens/Themes Usage', 'Design Tokens/Color', 'Design Tokens/Typography', 'Design Tokens/Spacing'],
  'Components',
  ['Components/Overview', 'Components/Basic', 'Components/Form', 'Components/Layout', 'Components/Navigation', 'Components/Feedback'],
  'Patterns',
  'Developer',
  ['Developer/Getting Started', 'Developer/Architecture', 'Developer/Component Development', 'Developer/Theming', 'Developer/Maintenance'],
  'Changelog'
];


const config: StorybookConfig = {
  stories: [
    '../src/**/*.mdx',
    '../src/**/*.stories.@(js|jsx|ts|tsx)',
    '../src/**/*.stories.*',
    // Include variant stories but they won't be built into the main package
    '../src/stories/Components/Variants/**/*.stories.@(js|jsx|ts|tsx)',
  ],

  addons: [
    '@storybook/addon-links',
    '@storybook/addon-a11y',
    '@storybook/addon-coverage',
    '@storybook/addon-storysource',
    {
      name: '@storybook/addon-essentials',
      options: {
        mdxPluginOptions: {
          mdxCompileOptions: {
            providerImportSource: '@mdx-js/react',
          },
        },
        // Configure which essentials to include
        actions: true,
        backgrounds: true,
        controls: true,
        docs: true,
        viewport: true,
        toolbars: true,
        measure: true,
        outline: true,
      },
    },
  ],

  framework: {
    name: '@storybook/react-vite',
    options: {
      builder: {
        viteConfigPath: undefined,
      },
    },
  },

  staticDirs: ['./static'],

  docs: {
    autodocs: 'tag',
  },

  // TypeScript configuration
  typescript: {
    check: false,
    reactDocgen: 'react-docgen-typescript',
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      propFilter: (prop) => (prop.parent ? !/node_modules/.test(prop.parent.fileName) : true),
    },
  },

  // Core configuration
  core: {
    disableTelemetry: true,
  },
};

export default config;