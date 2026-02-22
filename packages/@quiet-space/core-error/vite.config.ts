import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';

export default defineConfig({
  plugins: [dts({ include: ['src'] })],
  build: {
    lib: {
      entry: {
        'index': resolve(__dirname, 'src/index.ts'),
        'error.types': resolve(__dirname, 'src/entries/types.entry.ts'),
        'error.classes': resolve(__dirname, 'src/entries/classes.entry.ts'),
        'error.handlers': resolve(__dirname, 'src/entries/handlers.entry.ts'),
        'error.messages': resolve(__dirname, 'src/entries/messages.entry.ts'),
        'error.factories': resolve(__dirname, 'src/entries/factories.entry.ts')
      },
      name: 'CoreError',
      fileName: (format: string, entryName: string) => `${entryName}.${format}.js`,
      formats: ['es', 'cjs']
    },
    rollupOptions: {
      external: [],
      output: {
        globals: {}
      }
    },
    sourcemap: true,
    minify: 'esbuild',
    target: 'esnext'
  }
});
