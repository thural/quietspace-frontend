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
        'rate-limiter': resolve(__dirname, 'src/rate-limiter/index.ts'),
        'encryption': resolve(__dirname, 'src/encryption/index.ts'),
        'audit': resolve(__dirname, 'src/audit/index.ts'),
        'lazy': resolve(__dirname, 'src/lazy/index.ts'),
      },
      name: 'CoreAuthSecurity',
      formats: ['es', 'cjs'],
      fileName: (format, entryName) => `${entryName}.${format === 'es' ? 'es' : 'cjs'}.js`,
    },
    rollupOptions: {
      external: ['@quiet-space/core-authentication'],
    },
  },
});
