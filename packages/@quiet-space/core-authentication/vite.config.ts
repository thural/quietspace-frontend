import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';

export default defineConfig({
  plugins: [dts({ include: ['src'] })],
  build: {
    lib: {
      entry: {
        'index': resolve(__dirname, 'src/index.ts'),
        'basic': resolve(__dirname, 'src/features/basic/index.ts'),
        'mfa': resolve(__dirname, 'src/features/mfa/index.ts'),
        'providers': resolve(__dirname, 'src/features/providers/index.ts'),
        'security': resolve(__dirname, 'src/features/security/index.ts'),
        'workflows': resolve(__dirname, 'src/features/workflows/index.ts')
      },
      name: 'CoreAuthentication',
      fileName: (format, entryName) => `${entryName}.${format}.js`,
      formats: ['es', 'cjs']
    },
    rollupOptions: {
      external: ['@quiet-space/core-error', '@quiet-space/core-caching', '@quiet-space/core-logging', 'zod', 'zod-validation-error'],
      output: {
        globals: {
          '@quiet-space/core-error': 'CoreError',
          '@quiet-space/core-caching': 'CoreCaching',
          '@quiet-space/core-logging': 'CoreLogging',
          'zod': 'z',
          'zod-validation-error': 'zodValidationError'
        }
      }
    },
    sourcemap: true,
    minify: 'esbuild',
    target: 'esnext'
  }
});
