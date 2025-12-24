import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    tokens: 'src/tokens.ts',
    'config/theme': 'src/config/theme.ts',
  },
  format: ['cjs', 'esm'],
  dts: false,
  splitting: false,
  sourcemap: false,
  clean: true,
  outDir: 'dist',
  external: ['culori', 'recharts'],
  shims: true,
});
