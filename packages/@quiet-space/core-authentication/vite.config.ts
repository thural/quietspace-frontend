import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';

export default defineConfig({
  plugins: [dts({
    include: ['src'],
    entryRoot: './src',
    outDir: './dist',
    exclude: ['**/*.test.ts', '**/*.spec.ts'],
    insertTypesEntry: true
  })],
  build: {
    lib: {
      entry: {
        'index': resolve(__dirname, 'src/index.ts'),
        'basic': resolve(__dirname, 'src/features/basic/index.ts'),
        'mfa': resolve(__dirname, 'src/features/mfa/index.ts'),
        'providers': resolve(__dirname, 'src/features/providers/index.ts'),
        'security': resolve(__dirname, 'src/features/security/index.ts'),
        'workflows': resolve(__dirname, 'src/features/workflows/index.ts'),
        // New optimized bundles
        'essentials': resolve(__dirname, 'src/essentials/index.ts'),
        'orchestrator': resolve(__dirname, 'src/orchestrator/index.ts'),
        'jwt-provider': resolve(__dirname, 'src/providers/jwt/index.ts'),
        'totp': resolve(__dirname, 'src/mfa/totp/index.ts'),
        'rate-limiter': resolve(__dirname, 'src/security/rate-limiter/index.ts'),
        // Split constants bundles
        'constants.config': resolve(__dirname, 'src/constants/config.constants.ts'),
        'constants.domain': resolve(__dirname, 'src/constants/domain.constants.ts'),
        'constants.error': resolve(__dirname, 'src/constants/error.constants.ts'),
        'constants.validation': resolve(__dirname, 'src/constants/validation.constants.ts')
      },
      name: 'CoreAuthentication',
      fileName: (format: string, entryName: string) => `${entryName}.${format}.js`,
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
