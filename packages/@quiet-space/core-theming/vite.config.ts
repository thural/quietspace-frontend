import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';

export default defineConfig({
  plugins: [dts({
    include: ['src/public/**/*'],  // Only public types
    exclude: ['src/internal/**/*'] // Exclude internal
  })],
  build: {
    lib: {
      entry: {
        'index': resolve(__dirname, 'src/public/index.ts'),  // Only build public
        'variants': resolve(__dirname, 'src/public/variants/index.ts'),
        'componentStyles': resolve(__dirname, 'src/public/componentStyles/index.ts'),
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
