import { defineConfig } from 'vite';
import dts from 'unplugin-dts/vite';
import { resolve } from 'path';

export default defineConfig({
  plugins: [
    dts({
      tsconfigPath: './tsconfig.json',
      include: ['src/**/*'],
      exclude: ['**/*.test.ts', '**/*.spec.ts'],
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
        },
        // Optimize bundle size with tree shaking
        compact: true,
        minifyInternalExports: true,
      },
      // Enable treeshaking
      treeshake: {
        moduleSideEffects: false,
        propertyReadSideEffects: false,
        tryCatchDeoptimization: false,
      },
    },
    // Optimize build for better performance
    minify: 'terser',
    target: 'es2020',
  },
});
