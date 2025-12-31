import type { StorybookConfig } from '@storybook/react-vite';
import tailwindcss from '@tailwindcss/vite';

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

// Determine whether we are running a production Storybook build
const isProdBuild =
    process.env.NODE_ENV === 'production' ||
    process.env.STORYBOOK_BUILD === '1';

const config: StorybookConfig = {
  stories: [
    '../stories/**/*.mdx',
    '../stories/**/*.stories.@(js|jsx|ts|tsx)',
    '../stories/**/*.stories.*',
  ],

  addons: [
    '@storybook/addon-links',
    '@storybook/addon-a11y',

    // Disable coverage for production Storybook builds (prevents OOM)
    !isProdBuild && '@storybook/addon-coverage',

    '@storybook/addon-storysource',
    {
      name: '@storybook/addon-essentials',
      options: {
        mdxPluginOptions: {
          mdxCompileOptions: {
            providerImportSource: '@mdx-js/react',
          },
        },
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
  ].filter(Boolean),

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

  // Vite configuration
  async viteFinal(config) {
    // Add Tailwind CSS Vite plugin with exclusion for shepherd.css
    config.plugins = [
      ...(config.plugins || []),
      tailwindcss({
        // Exclude shepherd.css from Tailwind processing
        exclude: [
          '**/shepherd.css',
          /shepherd\.css$/,
        ],
      }),
    ];

    // Add global define for CommonJS compatibility
    config.define = {
      ...config.define,
      global: 'globalThis',
    };

    // Optimize dependencies including react-resizable-panels
    config.optimizeDeps = {
      ...config.optimizeDeps,
      include: [
        ...(config.optimizeDeps?.include || []),
        'react-resizable-panels',
        'shepherd.js',
      ],
    };

    // Allow custom hostnames for development and remote environments
    // Local development: localhost only
    // Remote environments: dev, qa, staging, production
    const allowedHosts = ['localhost'];
    
    // Add all remote environment hosts
    if (process.env.NODE_ENV === 'development' || !isProdBuild) {
      allowedHosts.push(
        'c4-reactui-dev.mycardplace.com',
        'c4-reactui-qa.mycardplace.com',
        'c4-reactui-stg.mycardplace.com',
        'c4-reactui.i2cinc.com',
        '.mycardplace.com',
        '.i2cinc.com',
      );
    }

    config.server = {
      ...config.server,
      host: true,
      allowedHosts,
    };

    return config;
  },
};

export default config;