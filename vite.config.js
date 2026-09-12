import path from 'path'
import {defineConfig} from 'vite'
import removeConsole from 'vite-plugin-remove-console'

export default defineConfig({
  define: {
    global: 'globalThis',
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@core': path.resolve(__dirname, './src/core'),
      '@api': path.resolve(__dirname, './src/api'),
      '@constants': path.resolve(__dirname, './src/constants'),
      '@auth-domain': path.resolve(__dirname, './src/domains/auth'),
      '@chat-domain': path.resolve(__dirname, './src/domains/chat'),
      '@feed-domain': path.resolve(__dirname, './src/domains/feed'),
      '@navigation-domain': path.resolve(__dirname, './src/domains/navigation'),
      '@notification-domain': path.resolve(__dirname, './src/domains/notification'),
      '@profile-domain': path.resolve(__dirname, './src/domains/profile'),
      '@search-domain': path.resolve(__dirname, './src/domains/search'),
      '@settings-domain': path.resolve(__dirname, './src/domains/settings'),
      '@shared-domain': path.resolve(__dirname, './src/domains/shared'),
      '@auth-module': path.resolve(__dirname, './src/modules/auth'),
      '@cache-module': path.resolve(__dirname, './src/modules/cache'),
      '@config-module': path.resolve(__dirname, './src/modules/config'),
      '@connectivity-module': path.resolve(__dirname, './src/modules/connectivity'),
      '@error-module': path.resolve(__dirname, './src/modules/error'),
      '@fetch-module': path.resolve(__dirname, './src/modules/fetch'),
      '@logging-module': path.resolve(__dirname, './src/modules/logging'),
      '@network-module': path.resolve(__dirname, './src/modules/network'),
      '@notification-module': path.resolve(__dirname, './src/modules/notification'),
      '@persistence-module': path.resolve(__dirname, './src/modules/persistence'),
      '@pwa-module': path.resolve(__dirname, './src/modules/pwa'),
      '@result-module': path.resolve(__dirname, './src/modules/result'),
      '@router-module': path.resolve(__dirname, './src/modules/router'),
      '@store-module': path.resolve(__dirname, './src/modules/store'),
      '@utils-module': path.resolve(__dirname, './src/modules/utils'),
      '@validation-module': path.resolve(__dirname, './src/modules/validation'),
      '@websocket-module': path.resolve(__dirname, './src/modules/websocket'),
      '@workers': path.resolve(__dirname, './src/workers'),
      '@/services/workers': path.resolve(__dirname, './src/workers'),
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
  css: {
    modules: {
      localsConvention: 'camelCaseOnly',
      generateScopedName: '[name]__[local]___[hash:base64:5]'
    }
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
            'sockjs-client',
            'stompjs'
          ]
        }
      }
    }
  }
})