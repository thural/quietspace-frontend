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
        'repository': resolve(__dirname, 'src/repository/index.ts'),
        'query': resolve(__dirname, 'src/query/index.ts'),
        'sync': resolve(__dirname, 'src/sync/index.ts'),
      },
      name: 'CoreDataService',
      formats: ['es', 'cjs'],
      fileName: (format, entryName) => `${entryName}.${format === 'es' ? 'es' : 'cjs'}.js`,
    },
    rollupOptions: {
      external: [
        '@quiet-space/core-caching',
        '@quiet-space/core-websocket',
        '@quiet-space/core-dependency-injection',
        '@quiet-space/core-error',
        '@quiet-space/core-logging'
      ],
      output: {
        globals: {
          '@quiet-space/core-caching': 'CoreCaching',
          '@quiet-space/core-websocket': 'CoreWebSocket',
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
