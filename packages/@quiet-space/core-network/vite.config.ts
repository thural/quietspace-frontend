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
        'http-client': resolve(__dirname, 'src/http-client/index.ts'),
        'interceptors': resolve(__dirname, 'src/interceptors/index.ts'),
        'retry': resolve(__dirname, 'src/retry/index.ts'),
        'websocket': resolve(__dirname, 'src/websocket/index.ts'),
      },
      name: 'CoreNetwork',
      formats: ['es', 'cjs'],
      fileName: (format, entryName) => `${entryName}.${format === 'es' ? 'es' : 'cjs'}.js`,
    },
    rollupOptions: {
      external: [
        '@quiet-space/core-contracts',
        '@quiet-space/core-dependency-injection',
        '@quiet-space/core-error',
        '@quiet-space/core-logging'
      ],
      output: {
        globals: {
          '@quiet-space/core-contracts': 'CoreContracts',
          '@quiet-space/core-dependency-injection': 'CoreDependencyInjection',
          '@quiet-space/core-error': 'CoreError',
          '@quiet-space/core-logging': 'CoreLogging'
        }
      }
    }
  },
});
