import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';

export default defineConfig({
  plugins: [dts({ include: ['src'] })],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'CoreDependencyInjection',
      fileName: (format) => `index.${format}.js`,
      formats: ['es', 'cjs']
    },
    rollupOptions: {
      external: ['@quiet-space/core-error', 'reflect-metadata'],
      output: {
        globals: {
          '@quiet-space/core-error': 'CoreError',
          'reflect-metadata': 'Reflect'
        }
      }
    },
    sourcemap: true,
    minify: 'esbuild',
    target: 'esnext'
  }
});
