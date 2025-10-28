import type { StorybookConfig } from '@storybook/react-vite';
// Simplified: use literal addon names

// Official Storybook story ordering configuration
const storyOrder = [
  'Introduction',
  'Design Tokens',
  ['Design Tokens/Getting Started', 'Design Tokens/Brand Themes', 'Design Tokens/Color', 'Design Tokens/Typography', 'Design Tokens/Spacing'],
  'Components',
  ['Components/Basic', 'Components/Form', 'Components/Layout', 'Components/Navigation', 'Components/Feedback'],
  'Patterns',
  'Developer',
  ['Developer/Getting Started', 'Developer/Architecture', 'Developer/Component Development', 'Developer/Theming', 'Developer/Maintenance'],
  'Changelog'
];


const config: StorybookConfig = {
  stories: [
    '../src/**/*.stories.@(js|jsx|ts|tsx)',
    '../src/**/*.stories.*',
    '../src/**/*.mdx',
    // Exclude hidden stories
    '!../src/**/Breadcrumb.stories.tsx',
    '!../src/**/ButtonGroup.stories.tsx',
    '!../src/**/Collapsible.stories.tsx',
    '!../src/**/empty.stories.tsx',
    '!../src/**/field.stories.tsx',
    '!../src/**/Hover-card.stories.tsx',
    '!../src/**/Item.stories.tsx',
    '!../src/**/kbd.stories.tsx',
    '!../src/**/Label.stories.tsx',
    '!../src/**/Popover.stories.tsx',
    '!../src/**/Progress.stories.tsx',
    '!../src/**/ScrollArea.stories.tsx',
    '!../src/**/Separator.stories.tsx',
    '!../src/**/Slider.stories.tsx',
    '!../src/**/sonner.stories.tsx',
    '!../src/**/Toggle-group.stories.tsx',
    '!../src/**/Toggle.stories.tsx',
    '!../src/**/ButtonAsync.stories.tsx',
    '!../src/stories/Components/Extended/Field.stories.tsx',
    '!../src/**/InputPassword.stories.tsx',
    '!../src/**/upload.stories.tsx',
  ],

  addons: [
    '@storybook/addon-links',
    '@storybook/addon-a11y',
    '@storybook/addon-coverage',
    {
      name: '@storybook/addon-essentials',
      options: {
        mdxPluginOptions: {
          mdxCompileOptions: {
            providerImportSource: '@mdx-js/react',
          },
        },
      },
    },
  ],

  framework: {
    name: '@storybook/react-vite',
    options: {}
  },

  core: {
    disableTelemetry: true,
  }

};
export default config;

