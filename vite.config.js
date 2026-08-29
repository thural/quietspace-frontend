import path from 'path'
import {defineConfig} from 'vite'
import removeConsole from 'vite-plugin-remove-console'

export default defineConfig({
  define: {
    global: 'globalThis',
  },
  resolve: {
    alias: {
      '@components': path.resolve(__dirname, './src/components'),
      '@shared': path.resolve(__dirname, './src/components/shared'),
      '@utils': path.resolve(__dirname, './src/utils'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      '@': path.resolve(__dirname, './src'),
    }
  },
  plugins: [
    removeConsole(),
  ],
  server: {
    host: true,
    port: 5000,
    watch: {
      usePolling: true
    },
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      '/ws': {
        target: 'http://localhost:8080',
        ws: true,
      },
    },
  },
  build: {
    outDir: './public',
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor': [
            'axios',
            'zod',
            'date-fns',
            'dayjs',
            'sockjs-client',
            'stompjs'
          ]
        }
      }
    }
  }
})
