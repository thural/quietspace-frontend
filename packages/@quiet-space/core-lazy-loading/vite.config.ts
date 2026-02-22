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
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'CoreLazyLoading',
      formats: ['es', 'cjs'],
      fileName: (format) => `index.${format === 'es' ? 'es' : 'cjs'}.js`,
    },
    rollupOptions: {
      external: [
        '@quiet-space/core-auth-basic',
        '@quiet-space/core-auth-mfa',
        '@quiet-space/core-auth-providers',
        '@quiet-space/core-auth-security',
        '@quiet-space/core-theming',
        '@quiet-space/core-network',
        '@quiet-space/core-websocket',
        '@quiet-space/core-data-service',
        '@quiet-space/core-error',
        '@quiet-space/core-state-management'
      ],
      output: {
        globals: {
          React: 'React'
        }
      }
    },
  },
});
