import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';

export default defineConfig({
  plugins: [
    // Temporarily disable dts plugin due to API Extractor issues
    // dts({
    //   insertTypesEntry: true,
    //   rollupTypes: true,
    // }),
  ],
  build: {
    lib: {
      entry: {
        'index': resolve(__dirname, 'src/index.ts'),
        'orchestrator': resolve(__dirname, 'src/orchestrator/index.ts'),
        'totp': resolve(__dirname, 'src/totp/index.ts'),
        'sms': resolve(__dirname, 'src/sms/index.ts'),
        'lazy': resolve(__dirname, 'src/lazy/index.ts'),
      },
      name: 'CoreAuthMFA',
      formats: ['es', 'cjs'],
      fileName: (format, entryName) => `${entryName}.${format === 'es' ? 'es' : 'cjs'}.js`,
    },
    rollupOptions: {
      external: ['@quiet-space/core-authentication'],
    },
  },
});
