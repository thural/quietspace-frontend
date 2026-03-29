/**
 * Metro Configuration for RSD Mobile Builds
 * 
 * Metro bundler configuration for React Native mobile builds
 * with React Strict DOM (RSD) support.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

const { getDefaultConfig } = require('expo/metro-config');
const { FileStore } = require('metro');
const path = require('path');

// 🎯 PROJECT ROOTS
const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '.');

// 🎯 WATCH FOLDERS
const watchFolders = [
  path.resolve(workspaceRoot, 'packages'),
  path.resolve(workspaceRoot, 'node_modules'),
];

// 🎯 RSD BUILD DETECTION
const isRsdBuild = process.env.RSD_BUILD === 'true';

// 🎯 RESOLUTION ALIASES
const resolverConfig = {
  alias: {
    '@quiet-space/ui-library': path.resolve(projectRoot, 'packages/ui-library/src'),
    '@': path.resolve(projectRoot, 'packages/ui-library/src'),
    '@/atoms': path.resolve(projectRoot, 'packages/ui-library/src/atoms'),
    '@/molecules': path.resolve(projectRoot, 'packages/ui-library/src/molecules'),
    '@/organisms': path.resolve(projectRoot, 'packages/ui-library/src/organisms'),
    '@/shared': path.resolve(projectRoot, 'packages/ui-library/src/shared'),
    '@/utils': path.resolve(projectRoot, 'packages/ui-library/src/utils'),
  },
};

// 🎯 TRANSFORMER CONFIGURATION
const transformer = {
  babelTransformerPath: require.resolve('metro-react-native-babel-transformer'),
  assetPlugins: ['expo-asset/tools/hashAssetFiles'],
  minifierConfig: {
    keep_fnames: true,
    mangle: {
      keep_fnames: true,
    },
    output: {
      comments: false,
    },
  },
};

// 🎯 MODULE RESOLUTION
const moduleResolution = {
  nodeModulesPaths: [
    path.resolve(projectRoot, 'node_modules'),
    path.resolve(projectRoot, 'packages/ui-library/node_modules'),
  ],
  ...resolverConfig,
};

// 🎯 CONFIGURATION
const config = {
  ...getDefaultConfig(projectRoot),
  watchFolders,
  resolver: moduleResolution,
  transformer,
  
  // 🎯 RSD-SPECIFIC CONFIGURATION
  serializer: {
    getModulesRunBeforeMainModule: isRsdBuild ? [
      'react-native-unistyles',
    ] : [],
  },
  
  // 🎯 SOURCE EXTS
  resolver: {
    ...moduleResolution,
    sourceExts: isRsdBuild 
      ? ['js', 'jsx', 'ts', 'tsx', 'json', 'rsd.ts', 'rsd.tsx']
      : ['js', 'jsx', 'ts', 'tsx', 'json'],
  },
  
  // 🎯 PLATFORM EXTENSIONS
  resolver: {
    ...moduleResolution,
    platforms: isRsdBuild 
      ? ['ios', 'android', 'native', 'rsd']
      : ['ios', 'android', 'native'],
  },
};

// 🎯 RSD BUILD SPECIFIC OVERRIDES
if (isRsdBuild) {
  config.transformer = {
    ...transformer,
    babelTransformerPath: require.resolve('metro-react-native-babel-transformer'),
    getTransformOptions: async () => ({
      transform: {
        plugins: [
          ['react-strict-dom/babel', { platform: 'native' }],
          ['@babel/plugin-transform-class-properties', { loose: true }],
        ],
      },
    }),
  };
}

module.exports = config;
