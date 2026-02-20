import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';

export default defineConfig({
  plugins: [dts({ include: ['src'] })],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'CoreWebSocket',
      fileName: (format) => `index.${format}.js`,
      formats: ['es', 'cjs']
    },
    rollupOptions: {
      external: ['@quiet-space/core-error', '@quiet-space/core-caching', '@quiet-space/core-logging', 'sockjs-client', 'stompjs'],
      output: {
        globals: {
          '@quiet-space/core-error': 'CoreError',
          '@quiet-space/core-caching': 'CoreCaching',
          '@quiet-space/core-logging': 'CoreLogging',
          'sockjs-client': 'SockJS',
          'stompjs': 'Stomp'
        },
        exports: 'named'
      }
    },
    sourcemap: true,
    minify: 'esbuild',
    target: 'esnext'
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development')
  }
});
