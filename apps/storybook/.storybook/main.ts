import { fileURLToPath } from "node:url";
import { dirname } from "node:path";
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
    {
      name: '@storybook/addon-docs',
      options: {
        csfPluginOptions: {
          defaultCompiler: 'swc',
        },
        jsxOptions: {},
        mdxPluginOptions: {
          mdxCompileOptions: {
            providerImportSource: '@mdx-js/react',
          },
        },
      },
    },

    // Disable coverage for production Storybook builds (prevents OOM)
    !isProdBuild && '@storybook/addon-coverage',
    
    // Vitest addon for component testing (optional - requires stories with test functions)
    // !isProdBuild && '@storybook/addon-vitest',
  ].filter(Boolean),

  framework: {
    name: getAbsolutePath("@storybook/react-vite"),
    options: {
      builder: {
        viteConfigPath: './.storybook/vite.config.ts',
      },
    },
  },

  staticDirs: ['./static'],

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
      // Force dependencies to be pre-bundled
      force: !isProdBuild,
    };

    // Optimize build chunking for better caching and lazy loading
    if (config.build) {
      config.build.rollupOptions = {
        ...config.build.rollupOptions,
        output: {
          ...config.build.rollupOptions?.output,
          manualChunks: (id) => {
            // Separate vendor chunks for better caching
            if (id.includes('node_modules')) {
              // Radix UI components in separate chunk
              if (id.includes('@radix-ui')) {
                return 'vendor-radix';
              }
              // Chart libraries in separate chunk
              if (id.includes('recharts') || id.includes('d3-')) {
                return 'vendor-charts';
              }
              // Date libraries in separate chunk
              if (id.includes('date-fns') || id.includes('react-day-picker')) {
                return 'vendor-date';
              }
              // Form libraries in separate chunk
              if (id.includes('react-hook-form') || id.includes('zod')) {
                return 'vendor-forms';
              }
              // Other vendor code
              return 'vendor';
            }
          },
        },
      };

      // Enable better caching
      config.build.chunkSizeWarningLimit = 1000;
      config.build.minify = isProdBuild ? 'esbuild' : false;
    }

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
      // Disable HMR and WebSocket in production builds
      hmr: isProdBuild ? false : config.server?.hmr,
      // Disable WebSocket transport for production
      ws: isProdBuild ? false : config.server?.ws,
    };

    return config;
  }
};

export default config;

function getAbsolutePath(value: string): any {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}