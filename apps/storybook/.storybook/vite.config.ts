import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Vite configuration for Storybook performance optimization
 * This config is merged with Storybook's internal Vite config
 */
export default defineConfig({
  plugins: [
    react(),
  ],
  
  // Optimize dependency resolution
  resolve: {
    dedupe: ['react', 'react-dom'],
    alias: {
      'storybook/internal/theming': 'storybook/theming',
    },
  },

  // Server optimization
  server: {
    fs: {
      // Allow serving files from workspace root
      allow: ['..', '../..'],
    },
    // Enable HMR optimizations
    hmr: {
      overlay: false, // Disable error overlay for better performance
    },
  },

  // Build optimizations
  build: {
    // Increase chunk size limit
    chunkSizeWarningLimit: 1000,
    // Use esbuild for faster minification
    minify: 'esbuild',
    // Enable sourcemaps only in dev
    sourcemap: false,
    // Optimize rollup options
    rollupOptions: {
      output: {
        // Better chunk splitting for caching
        experimentalMinChunkSize: 10000,
      },
    },
  },

  // Cache optimization
  cacheDir: '.vite-cache',
  
  // Optimize dependency pre-bundling
  optimizeDeps: {
    // Force re-optimize when config changes
    force: false,
  },
});
