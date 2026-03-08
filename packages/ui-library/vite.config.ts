import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import dts from 'vite-plugin-dts';
import { PlatformAwareFeatureDetectionPlugin } from './vite/plugins/platform-aware-feature-detection';

// 🎯 PLATFORM-SPECIFIC FEATURE PATTERNS
const webFeaturePatterns = {
  analytics: 'onAnalytics=',
  formIntegration: 'onFormChange=',
  validation: 'onValidation=',
  focusManagement: 'enableFocusManagement=',
  publicAPI: 'publicAPI=',
  webSpecific: 'onWebClick=',
  webNavigation: 'onNavigate='
};

const windowsFeaturePatterns = {
  analytics: 'onAnalytics=',
  formIntegration: 'onFormChange=',
  validation: 'onValidation=',
  focusManagement: 'enableFocusManagement=',
  publicAPI: 'publicAPI=',
  windowsSpecific: 'onWindowsClick=',
  nativeAccelerator: 'nativeAccelerator=',
  systemIntegration: 'onSystemEvent='
};

const macosFeaturePatterns = {
  analytics: 'onAnalytics=',
  formIntegration: 'onFormChange=',
  validation: 'onValidation=',
  focusManagement: 'enableFocusManagement=',
  publicAPI: 'publicAPI=',
  macosSpecific: 'onMacOSClick=',
  nativeAccelerator: 'nativeAccelerator=',
  systemIntegration: 'onSystemEvent='
};

const linuxFeaturePatterns = {
  analytics: 'onAnalytics=',
  formIntegration: 'onFormChange=',
  validation: 'onValidation=',
  focusManagement: 'enableFocusManagement=',
  publicAPI: 'publicAPI=',
  linuxSpecific: 'onLinuxClick=',
  nativeAccelerator: 'nativeAccelerator=',
  systemIntegration: 'onSystemEvent='
};

const iosFeaturePatterns = {
  analytics: 'onAnalytics=',
  formIntegration: 'onFormChange=',
  validation: 'onValidation=',
  focusManagement: 'enableFocusManagement=',
  publicAPI: 'publicAPI=',
  iosSpecific: 'onIOSPress=',
  hapticFeedback: 'onHapticFeedback='
};

const androidFeaturePatterns = {
  analytics: 'onAnalytics=',
  formIntegration: 'onFormChange=',
  validation: 'onValidation=',
  focusManagement: 'enableFocusManagement=',
  publicAPI: 'publicAPI=',
  androidSpecific: 'onAndroidPress=',
  materialDesign: 'onMaterialEvent='
};

export default defineConfig(({ mode }) => {
  const platform = process.env.PLATFORM || 'web'; // 'web' | 'windows' | 'macos' | 'linux' | 'ios' | 'android'

  const platformPatterns = {
    web: webFeaturePatterns,
    windows: windowsFeaturePatterns,
    macos: macosFeaturePatterns,
    linux: linuxFeaturePatterns,
    ios: iosFeaturePatterns,
    android: androidFeaturePatterns
  };

  return {
    plugins: [
      react(),
      new PlatformAwareFeatureDetectionPlugin({
        include: ['src/**/*.{ts,tsx,js,jsx}'],
        exclude: ['node_modules/**/*', 'dist/**/*'],
        platforms: platformPatterns,
        currentPlatform: platform
      }),
      dts({
        include: ['src/**/*'],
        exclude: ['src/**/*.test.tsx', 'src/**/*.stories.tsx'],
        insertTypesEntry: true,
        rollupTypes: true
      })
    ],
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-native', 'react-native-web'],
      force: true
    },
    build: {
      lib: {
        entry: {
          // 🎯 PLATFORM-SPECIFIC ENTRY POINTS
          index: resolve(__dirname, `src/index.${platform}.ts`)
        },
        name: 'QuietSpaceUILibrary',
        fileName: (format, entryName) => {
          // 🎯 PLATFORM-SPECIFIC OUTPUT NAMING
          return `${entryName}-${platform}.${format}.js`;
        },
        formats: ['es', 'cjs']
      },
      // 🚀 VITE 8 + ROLLDOWN OPTIMIZATIONS
      target: 'esnext',
      minify: 'esbuild',
      sourcemap: true,
      rollupOptions: {
        external: [
          'react',
          'react-dom',
          'react-native',
          'react-native-web',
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
            'react-native': 'ReactNative',
            '@emotion/css': 'emotionCss'
          },
          // 🎯 PLATFORM-SPECIFIC CHUNKS
          manualChunks: {
            [`BaseButton-${platform}`]: [`src/components/Button/BaseButton.shared`],
            [`Button-${platform}`]: [`src/components/Button/Button.${platform}`],
            [`BaseInput-${platform}`]: [`src/components/Input/BaseInput.shared`],
            [`Input-${platform}`]: [`src/components/Input/Input.${platform}`]
          },
          assetFileNames: (assetInfo) => {
            if (assetInfo.name === 'style.css') return `index-${platform}.css`;
            return `${assetInfo.name}-${platform}` || `asset-${platform}`;
          }
        }
      },
      sourcemap: true,
      minify: 'esbuild',
      target: 'esnext',
      cssCodeSplit: true
    },
    // � VITE 8 + ROLLDOWN OPTIMIZATIONS
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-native', 'react-native-web'],
      force: true
    },
    // � COMPILE-TIME PLATFORM CONSTANTS
    define: {
      'process.env.PLATFORM': JSON.stringify(platform),
      'IS_WEB_BUILD': JSON.stringify(platform === 'web'),
      'IS_WINDOWS_BUILD': JSON.stringify(platform === 'windows'),
      'IS_MACOS_BUILD': JSON.stringify(platform === 'macos'),
      'IS_LINUX_BUILD': JSON.stringify(platform === 'linux'),
      'IS_IOS_BUILD': JSON.stringify(platform === 'ios'),
      'IS_ANDROID_BUILD': JSON.stringify(platform === 'android'),
      'PLATFORM_NAME': JSON.stringify(platform.toUpperCase()),
      'PLATFORM_SUFFIX': JSON.stringify(`.${platform}`)
    },
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src')
      }
    }
  };
});
