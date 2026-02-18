import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';

export default defineConfig({
  plugins: [dts({ include: ['src'] })],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'CoreNetwork',
      fileName: (format) => `index.${format}.js`,
      formats: ['es', 'cjs']
    },
    rollupOptions: {
      external: ['@quiet-space/core-error', '@quiet-space/core-caching', 'axios'],
      output: {
        globals: {
          '@quiet-space/core-error': 'CoreError',
          '@quiet-space/core-caching': 'CoreCaching',
          'axios': 'axios'
        }
      }
    },
    sourcemap: true,
    minify: 'esbuild',
    target: 'esnext'
  }
});
