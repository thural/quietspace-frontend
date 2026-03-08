import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import dts from 'vite-plugin-dts';
import { PlatformAwareFeatureDetectionPlugin } from './vite/plugins/platform-aware-feature-detection';
import { fileURLToPath } from 'url';

// 🎯 PLATFORM-SPECIFIC FEATURE PATTERNS
const webFeaturePatterns: Record<string, string> = {
  analytics: 'onAnalytics=',
  formIntegration: 'onFormChange=',
  validation: 'onValidation=',
  focusManagement: 'enableFocusManagement=',
  publicAPI: 'publicAPI=',
  webSpecific: 'onWebClick=',
  webNavigation: 'onNavigate='
};

const windowsFeaturePatterns: Record<string, string> = {
  analytics: 'onAnalytics=',
  formIntegration: 'onFormChange=',
  validation: 'onValidation=',
  focusManagement: 'enableFocusManagement=',
  publicAPI: 'publicAPI=',
  windowsSpecific: 'onWindowsClick=',
  nativeAccelerator: 'nativeAccelerator=',
  systemIntegration: 'onSystemEvent='
};

const macosFeaturePatterns: Record<string, string> = {
  analytics: 'onAnalytics=',
  formIntegration: 'onFormChange=',
  validation: 'onValidation=',
  focusManagement: 'enableFocusManagement=',
  publicAPI: 'publicAPI=',
  macosSpecific: 'onMacOSClick=',
  nativeAccelerator: 'nativeAccelerator=',
  systemIntegration: 'onSystemEvent='
};

const linuxFeaturePatterns: Record<string, string> = {
  analytics: 'onAnalytics=',
  formIntegration: 'onFormChange=',
  validation: 'onValidation=',
  focusManagement: 'enableFocusManagement=',
  publicAPI: 'publicAPI=',
  linuxSpecific: 'onLinuxClick=',
  nativeAccelerator: 'nativeAccelerator=',
  systemIntegration: 'onSystemEvent='
};

const iosFeaturePatterns: Record<string, string> = {
  analytics: 'onAnalytics=',
  formIntegration: 'onFormChange=',
  validation: 'onValidation=',
  focusManagement: 'enableFocusManagement=',
  publicAPI: 'publicAPI=',
  iosSpecific: 'onIOSPress=',
  hapticFeedback: 'hapticFeedback=',
  systemIntegration: 'onSystemEvent='
};

const androidFeaturePatterns: Record<string, string> = {
  analytics: 'onAnalytics=',
  formIntegration: 'onFormChange=',
  validation: 'onValidation=',
  focusManagement: 'enableFocusManagement=',
  publicAPI: 'publicAPI=',
  androidSpecific: 'onAndroidPress=',
  materialDesign: 'materialDesign=',
  systemIntegration: 'onSystemEvent='
};

// 🎯 PLATFORM CONFIGURATION
type Platform = 'web' | 'windows' | 'macos' | 'linux' | 'ios' | 'android';
const platform = (process.env.PLATFORM || 'web') as Platform;

const platformPatterns: Record<string, Record<string, string>> = {
  web: webFeaturePatterns,
  windows: windowsFeaturePatterns,
  macos: macosFeaturePatterns,
  linux: linuxFeaturePatterns,
  ios: iosFeaturePatterns,
  android: androidFeaturePatterns
};

const currentPlatformPatterns = platformPatterns[platform] || webFeaturePatterns;

// 🎯 GET DIRECTORY NAME
const __filename = fileURLToPath(import.meta.url);
const __dirname = resolve(__filename, '..');

// 🎯 VITE CONFIGURATION
export default defineConfig({
  plugins: [
    react({
      jsxImportSource: '@emotion/react',
      babel: {
        plugins: ['@emotion/babel-plugin']
      }
    }),
    dts({
      outDir: `dist/${platform}/types`,
      insertTypesEntry: true,
      rollupTypes: true
    }),
    new PlatformAwareFeatureDetectionPlugin({
      platform,
      featurePatterns: currentPlatformPatterns,
      outputDir: `dist/${platform}`
    })
  ],

  // 🎯 BUILD CONFIGURATION
  build: {
    outDir: `dist/${platform}`,
    lib: {
      entry: resolve(__dirname, `src/index.${platform}.ts`),
      name: 'QuietSpaceUILibrary',
      formats: ['es', 'cjs'],
      fileName: (format: string, entryName: string) => {
        return `${entryName}.${format === 'es' ? 'esm' : 'cjs'}.js`;
      }
    },
    rollupOptions: {
      external: [
        'react',
        'react-dom',
        'react-native',
        'react-native-web',
        '@emotion/css',
        /@quiet-space\/core-.*/
      ],
      output: {
        globals: {
          'react': 'React',
          'react-dom': 'ReactDOM',
          'react-native': 'ReactNative',
          'react-native-web': 'ReactNativeWeb',
          '@emotion/css': 'emotionCSS'
        },
        manualChunks: {
          'button': ['src/components/Button'],
          'input': ['src/components/Input'],
          'card': ['src/components/Card'],
          'modal': ['src/components/Modal'],
          'shared': ['src/shared']
        },
        assetFileNames: (assetInfo: any) => {
          return `assets/${platform}/[name].[hash][extname]`;
        }
      }
    },
    sourcemap: true,
    minify: 'esbuild',
    target: 'esnext'
  },

  // 🎯 OPTIMIZATION
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-native',
      'react-native-web',
      '@emotion/css'
    ],
    exclude: ['@quiet-space/core-*']
  },

  // 🎯 RESOLUTION
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@/components': resolve(__dirname, 'src/components'),
      '@/shared': resolve(__dirname, 'src/shared'),
      '@/utils': resolve(__dirname, 'src/utils')
    }
  },

  // 🎯 COMPILER OPTIONS
  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development'),
    'process.env.PLATFORM': JSON.stringify(platform),
    'IS_WEB_BUILD': platform === 'web',
    'IS_WINDOWS_BUILD': platform === 'windows',
    'IS_MACOS_BUILD': platform === 'macos',
    'IS_LINUX_BUILD': platform === 'linux',
    'IS_IOS_BUILD': platform === 'ios',
    'IS_ANDROID_BUILD': platform === 'android',
    'IS_DESKTOP_BUILD': ['windows', 'macos', 'linux'].includes(platform),
    'IS_MOBILE_BUILD': ['ios', 'android'].includes(platform)
  },

  // 🎯 DEVELOPMENT SERVER
  server: {
    port: 5000,
    open: false,
    cors: true
  },

  // 🎯 PREVIEW SERVER
  preview: {
    port: 5001,
    open: false
  }
});
