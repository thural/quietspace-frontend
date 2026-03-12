import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';

export default defineConfig({
  plugins: [
    dts({
      insertTypesEntry: true,
      rollupTypes: true,
    }),
  ],
  build: {
    lib: {
      entry: {
        'index': resolve(__dirname, 'src/index.ts'),
        'memory': resolve(__dirname, 'src/internal/memory/index.ts'),
        'persistent': resolve(__dirname, 'src/internal/persistent/index.ts'),
        'distributed': resolve(__dirname, 'src/internal/distributed/index.ts'),
      },
      name: 'CoreCache',
      formats: ['es', 'cjs'],
      fileName: (format, entryName) => `${entryName}.${format === 'es' ? 'es' : 'cjs'}.js`,
    },
    rollupOptions: {
      external: ['@quiet-space/core-dependency-injection', '@quiet-space/core-error', '@quiet-space/core-logging'],
      output: {
        globals: {
          '@quiet-space/core-dependency-injection': 'CoreDependencyInjection',
          '@quiet-space/core-error': 'CoreError',
          '@quiet-space/core-logging': 'CoreLogging'
        }
      }
    },
    sourcemap: true,
    minify: 'esbuild',
    target: 'esnext'
  }
});
