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
        'oauth': resolve(__dirname, 'src/oauth/index.ts'),
        'social': resolve(__dirname, 'src/social/index.ts'),
        'enterprise': resolve(__dirname, 'src/enterprise/index.ts'),
        'lazy': resolve(__dirname, 'src/lazy/index.ts'),
      },
      name: 'CoreAuthProviders',
      formats: ['es', 'cjs'],
      fileName: (format, entryName) => `${entryName}.${format === 'es' ? 'es' : 'cjs'}.js`,
    },
    rollupOptions: {
      external: ['@quiet-space/core-authentication'],
    },
  },
});
