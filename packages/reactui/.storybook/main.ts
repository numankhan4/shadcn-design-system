import type { StorybookConfig } from '@storybook/react-vite';
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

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

const require = createRequire(import.meta.url);

const config: StorybookConfig = {
  stories: [
    '../src/stories/**/*.stories.@(js|jsx|ts|tsx)',
    '../src/stories/**/*.mdx',
    '../src/components/**/*.stories.@(js|jsx|ts|tsx)'
  ],

  addons: [getAbsolutePath("@storybook/addon-links"), getAbsolutePath("@storybook/addon-docs")],

  framework: {
    name: getAbsolutePath("@storybook/react-vite"),
    options: {}
  },

  // Official Storybook story ordering using options
  parameters: {
    options: {
      storySort: {
        order: [
          'Introduction',
          'Design Tokens',
          ['Design Tokens/Getting Started', 'Design Tokens/Brand Themes', 'Design Tokens/Color', 'Design Tokens/Typography', 'Design Tokens/Spacing'],
          'Components',
          ['Components/Basic', 'Components/Form', 'Components/Layout', 'Components/Navigation', 'Components/Feedback'],
          'Patterns',
          'Developer',
          ['Developer/Getting Started', 'Developer/Architecture', 'Developer/Component Development', 'Developer/Theming', 'Developer/Maintenance'],
          'Changelog'
        ]
      }
    }
  }
};
export default config;

function getAbsolutePath(value: string): any {
  return dirname(require.resolve(join(value, "package.json")));
}
