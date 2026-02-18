import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';

export default defineConfig({
  plugins: [dts({ include: ['src'] })],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'CoreAuthentication',
      fileName: (format) => `index.${format}.js`,
      formats: ['es', 'cjs']
    },
    rollupOptions: {
      external: ['@quiet-space/core-error', '@quiet-space/core-caching', '@quiet-space/core-logging', 'zod', 'zod-validation-error'],
      output: {
        globals: {
          '@quiet-space/core-error': 'CoreError',
          '@quiet-space/core-caching': 'CoreCaching',
          '@quiet-space/core-logging': 'CoreLogging',
          'zod': 'z',
          'zod-validation-error': 'zodValidationError'
        }
      }
    },
    sourcemap: true,
    minify: 'esbuild',
    target: 'esnext'
  }
});
