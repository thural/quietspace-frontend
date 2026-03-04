import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import dts from 'vite-plugin-dts';

export default defineConfig({
  plugins: [
    dts({
      include: ['src/**/*'],
      exclude: ['src/**/*.test.tsx', 'src/**/*.stories.tsx'],
      insertTypesEntry: true,
      rollupTypes: true
    })
  ],
  build: {
    lib: {
      entry: {
        index: resolve(__dirname, 'src/index.ts'),
        atoms: resolve(__dirname, 'src/atoms/index.ts'),
        molecules: resolve(__dirname, 'src/molecules/index.ts'),
        organisms: resolve(__dirname, 'src/organisms/index.ts'),
        templates: resolve(__dirname, 'src/templates/index.ts')
      },
      name: 'QuietSpaceUILibrary',
      fileName: (format, entryName) => {
        if (entryName === 'index') {
          return `index.${format}.js`;
        }
        return `${entryName}.${format}.js`;
      },
      formats: ['es', 'cjs']
    },
    rollupOptions: {
      external: [
        'react',
        'react-dom',
        '@emotion/css',
        '@quiet-space/core-theming',
        '@shared/ui/components',
        '@shared/components/base/BaseClassComponent',
        '@/core/modules/theming',
        '@/shared/components'
      ],
      output: {
        globals: {
          'react': 'React',
          'react-dom': 'ReactDOM',
          '@emotion/css': 'emotionCss'
        },
        assetFileNames: (assetInfo) => {
          if (assetInfo.name === 'style.css') return 'index.css';
          return assetInfo.name || 'asset';
        }
      }
    },
    sourcemap: true,
    minify: 'esbuild',
    target: 'esnext',
    cssCodeSplit: true
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  }
});
