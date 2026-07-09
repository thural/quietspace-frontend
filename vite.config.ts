import react from '@vitejs/plugin-react'
import path from 'path'
import { defineConfig, loadEnv } from 'vite'
import removeConsole from 'vite-plugin-remove-console'
import postcssPresetMantine from 'postcss-preset-mantine'
import postcssSimpleVars from 'postcss-simple-vars'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const backendHost = env.VITE_BACKEND_HOST ?? 'localhost'
  const backendPort = env.VITE_BACKEND_PORT ?? '8000'

  return {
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
      react(),
      removeConsole(),
    ],
    server: {
      host: true,
      port: 5000,
      proxy: {
        '/api': {
          target: `http://${backendHost}:${backendPort}`,
          changeOrigin: true,
        },
        '/ws': {
          target: `http://${backendHost}:${backendPort}`,
          changeOrigin: true,
          ws: true,
        },
      },
      watch: {
        usePolling: true
      }
    },
    build: {
    outDir: './public',
    rollupOptions: {
      output: {
        manualChunks: {
          'mantine': [
            '@mantine/core',
            '@mantine/dates',
            '@mantine/form',
            '@mantine/hooks',
            '@mantine/modals',
            '@mantine/nprogress'
          ],
          'react-vendor': [
            'react',
            'react-dom',
            'react-router-dom',
            'react-error-boundary'
          ]
        }
      }
    }
  },
  css: {
    postcss: {
      plugins: [
        postcssPresetMantine(),
        postcssSimpleVars()
      ]
    }
  }
  }
})