import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';

export default defineConfig({
  plugins: [dts({ include: ['src'] })],
  build: {
    lib: {
      entry: {
        'index': resolve(__dirname, 'src/index.ts'),
        'essentials': resolve(__dirname, 'src/essentials/index.ts'),
        'variants': resolve(__dirname, 'src/variants/index.ts'),
        'componentStyles': resolve(__dirname, 'src/componentStyles/index.ts'),
      },
      name: 'CoreTheming',
      fileName: (format, entryName) => `${entryName}.${format}.js`,
      formats: ['es', 'cjs']
    },
    rollupOptions: {
      external: ['@emotion/css'],
      output: {
        globals: {
          '@emotion/css': 'emotion'
        }
      }
    },
    sourcemap: true,
    minify: 'esbuild',
    target: 'esnext'
  },
  esbuild: {
    target: 'esnext'
  }
});
