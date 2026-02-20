import react from '@vitejs/plugin-react'
import path from 'path'
import { defineConfig } from 'vite'
import removeConsole from 'vite-plugin-remove-console'
import { getViteAliases } from './config/paths'

export default defineConfig({
  define: {
    global: 'globalThis',
  },
  resolve: {
    alias: {
      ...getViteAliases(),
      '@quiet-space/ui-library': path.resolve(__dirname, '../ui-library/src'),
      '@quiet-space/core-authentication': path.resolve(__dirname, '../@quiet-space/core-authentication/dist/index.es.js'),
      '@quiet-space/core-caching': path.resolve(__dirname, '../@quiet-space/core-caching/dist/index.es.js'),
      '@quiet-space/core-dependency-injection': path.resolve(__dirname, '../@quiet-space/core-dependency-injection/dist/index.es.js'),
      '@quiet-space/core-error': path.resolve(__dirname, '../@quiet-space/core-error/dist/index.es.js'),
      '@quiet-space/core-logging': path.resolve(__dirname, '../@quiet-space/core-logging/dist/index.es.js'),
      '@quiet-space/core-network': path.resolve(__dirname, '../@quiet-space/core-network/dist/index.es.js'),
      '@quiet-space/core-theming': path.resolve(__dirname, '../@quiet-space/core-theming/dist/index.es.js'),
      '@quiet-space/core-websocket': path.resolve(__dirname, '../@quiet-space/core-websocket/dist/index.es.js'),
      '@quiet-space/core-data-service': path.resolve(__dirname, '../@quiet-space/core-data-service/dist/index.es.js'),
      '@quiet-space/core-state-management': path.resolve(__dirname, '../@quiet-space/core-state-management/dist/index.es.js')
    }
  },
  optimizeDeps: {
    include: ['@quiet-space/ui-library']
  },
  plugins: [
    react({
      jsxImportSource: '@emotion/react',
      babel: {
        plugins: [
          'babel-plugin-styled-components',
          ['@babel/plugin-proposal-decorators', { legacy: true }],
          ['@babel/plugin-transform-class-properties', { loose: true }]
        ]
      }
    }),
    removeConsole(),
  ],
  server: {
    host: true,
    port: 5000,
    watch: {
      usePolling: true
    }
  },
  build: {
    outDir: './public',
    rollupOptions: {
      output: {
        manualChunks: {
          'styled-components': [
            'styled-components'
          ],
          'react-vendor': [
            'react',
            'react-dom',
            'react-router-dom',
            'react-error-boundary'
          ],
          'ui-library': [
            '@quiet-space/ui-library'
          ]
        }
      }
    }
  },
})