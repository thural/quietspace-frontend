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
      external: ['axios', '@quiet-space/core-error', '@quiet-space/core-dependency-injection'],
      output: {
        globals: {
          'axios': 'axios',
          '@quiet-space/core-error': 'CoreError',
          '@quiet-space/core-dependency-injection': 'CoreDependencyInjection'
        }
      }
    },
    sourcemap: true,
    minify: 'esbuild',
    target: 'esnext'
  }
});
