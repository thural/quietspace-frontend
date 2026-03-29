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

// 🎯 RSD BUILD DETECTION
const isRsdBuild = process.env.RSD_BUILD === 'true';

// 🎯 GET DIRECTORY NAME
const __filename = fileURLToPath(import.meta.url);
const __dirname = resolve(__filename, '..');

// 🎯 VITE CONFIGURATION
export default defineConfig({
  plugins: [
    react({
      jsxImportSource: isRsdBuild ? undefined : '@emotion/react',
      babel: {
        plugins: [
          ['@babel/plugin-proposal-decorators', { version: 'legacy' }],
          ['@babel/plugin-transform-class-properties', { loose: true }],
          '@emotion/babel-plugin'
        ]
      }
    }),
    // Only include DTS for non-RSD builds
    ...(isRsdBuild ? [] : [
      dts({
        outDir: `dist/${platform}/types`,
        insertTypesEntry: true,
        rollupTypes: true
      })
    ]),
    // Temporarily disabled platform plugin due to Vite compatibility issues
    // ...(isRsdBuild ? [] : [
    //   new PlatformAwareFeatureDetectionPlugin({
    //     platform,
    //     featurePatterns: currentPlatformPatterns,
    //     outputDir: `dist/${platform}`
    //   })
    // ])
  ],

  // 🎯 BUILD CONFIGURATION
  build: {
    outDir: `dist/${platform}`,
    lib: {
      entry: isRsdBuild
        ? resolve(__dirname, `src/index.rsd.minimal.ts`)
        : resolve(__dirname, `src/index.${platform}.ts`),
      name: 'QuietSpaceUILibrary',
      formats: ['es', 'cjs'],
      fileName: (format: string, entryName: string) => {
        const rsdPrefix = isRsdBuild ? 'rsd.' : '';
        return `${rsdPrefix}${entryName}.${format === 'es' ? 'esm' : 'cjs'}.js`;
      }
    },
    rollupOptions: {
      external: [
        'react',
        'react-dom',
        'react-native',
        'react-native-web',
        'react-strict-dom',
        '@emotion/css',
        'react-native-unistyles',
        /@quiet-space\/core-.*/
      ],
      output: {
        globals: {
          'react': 'React',
          'react-dom': 'ReactDOM',
          'react-native': 'ReactNative',
          'react-native-web': 'ReactNativeWeb',
          'react-strict-dom': 'ReactStrictDOM',
          '@emotion/css': 'emotionCSS',
          'react-native-unistyles': 'ReactNativeUnistyles'
        },
        manualChunks: isRsdBuild ? ((id: string) => {
          if (id.includes('Button.rsd')) return 'rsd-button';
          if (id.includes('BaseClassComponent') || id.includes('tokens')) return 'rsd-shared';
          if (id.includes('react') || id.includes('react-dom') || id.includes('react-strict-dom')) return 'react-vendor';
          return 'vendor';
        }) : ((id: string) => {
          if (id.includes('Button')) return 'button';
          if (id.includes('Input')) return 'input';
          if (id.includes('Card')) return 'card';
          if (id.includes('Modal')) return 'modal';
          if (id.includes('shared')) return 'shared';
          return 'vendor';
        }),
        assetFileNames: (assetInfo: any) => {
          const rsdPrefix = isRsdBuild ? 'rsd.' : '';
          return `assets/${platform}/${rsdPrefix}[name].[hash][extname]`;
        }
      }
    },
    sourcemap: true,
    minify: 'esbuild',
    target: 'esnext'
  },

  // 🎯 OPTIMIZATION
  optimizeDeps: {
    include: isRsdBuild ? [
      'react',
      'react-dom',
      'react-strict-dom',
      'react-native-unistyles'
    ] : [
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
