import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';

export default defineConfig({
  plugins: [dts({ include: ['src'] })],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'CoreTheming',
      fileName: (format) => `index.${format}.js`,
      formats: ['es', 'cjs']
    },
    rollupOptions: {
      external: ['@emotion/css', '@emotion/react', 'styled-components'],
      output: {
        globals: {
          '@emotion/css': 'emotion',
          '@emotion/react': 'emotionReact',
          'styled-components': 'styled'
        }
      }
    },
    sourcemap: true,
    minify: 'esbuild',
    target: 'esnext'
  },
  esbuild: {
    target: 'esnext'
  }
});
