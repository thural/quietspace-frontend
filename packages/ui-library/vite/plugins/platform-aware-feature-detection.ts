/**
 * Platform-Aware Feature Detection Plugin
 * 
 * Scans components for feature usage at build time and injects compile-time flags
 * for feature elimination. Supports 6 platforms: web, windows, macos, linux, ios, android.
 */

interface PlatformPluginOptions {
  include: string[];
  exclude: string[];
  platforms: {
    web: Record<string, Record<string, string>>;
    windows: Record<string, Record<string, string>>;
    macos: Record<string, Record<string, string>>;
    linux: Record<string, Record<string, string>>;
    ios: Record<string, Record<string, string>>;
    android: Record<string, Record<string, string>>;
  };
  currentPlatform: 'web' | 'windows' | 'macos' | 'linux' | 'ios' | 'android';
}

export class PlatformAwareFeatureDetectionPlugin {
  private options: PlatformPluginOptions;
  private componentFeatures = new Map<string, Set<string>>();

  constructor(options: PlatformPluginOptions) {
    this.options = options;
  }

  apply(compiler: any) {
    compiler.hooks.compilation.tap('PlatformAwareDetection', (compilation: any) => {
      compilation.hooks.optimizeModules.tap('PlatformAwareDetection', (modules: any[]) => {
        modules.forEach(module => {
          if (this.isComponentFile(module.resource)) {
            this.analyzeComponent(module);
          }
        });
      });
      
      compilation.hooks.optimizeCodeGeneration.tap('PlatformAwareDetection', () => {
        this.generateComponentFeatureFlags(compilation);
      });
    });
  }
  
  // 🎯 PLATFORM-SPECIFIC ANALYSIS
  private analyzeComponent(module: any) {
    const source = module.source();
    const componentPath = module.resource;
    const componentName = this.getComponentName(componentPath).toLowerCase();
    const patterns = this.options.platforms[this.options.currentPlatform][componentName] || {};

    const features = new Set<string>();
    for (const [feature, patternStr] of Object.entries(patterns)) {
      const regex = new RegExp(`${patternStr.replace('=', '\\s*=')}`);
      if (regex.test(source)) {
        features.add(feature);
      }
    }

    this.componentFeatures.set(componentPath, features);
  }
  
  // 🎯 PLATFORM-SPECIFIC FLAG GENERATION
  private generateComponentFeatureFlags(compilation: any) {
    this.componentFeatures.forEach((features, componentPath) => {
      const componentName = this.getComponentName(componentPath).toUpperCase();
      const platform = this.options.currentPlatform.toUpperCase();
      const featureFlags: Record<string, boolean> = {};

      const patterns = this.options.platforms[this.options.currentPlatform][componentName.toLowerCase()] || {};
      for (const feature of Object.keys(patterns)) {
        const flagSuffix = feature.replace(/([a-z])([A-Z])/g, '$1_$2').toUpperCase();
        featureFlags[`ENABLE_${platform}_${componentName}_${flagSuffix}`] = features.has(feature);
      }

      this.injectComponentFeatureFlags(compilation, featureFlags);
    });
  }
  
  // 🎯 DYNAMIC COMPONENT NAME EXTRACTION
  private getComponentName(resource: string): string {
    const match = resource.match(/\/([^\/]+)\.(shared|web|windows|macos|linux|ios|android)\.tsx?$/);
    if (!match) return 'UNKNOWN';

    let name = match[1];
    const isBase = name.includes('.base');
    if (isBase) {
      name = name.replace('.base', '');
    }
    return (isBase ? 'BASE' + name : name);
  }
  
  // 🎯 PLATFORM-AWARE FILE DETECTION
  private isComponentFile(resource: string): boolean {
    if (!resource) return false;
    if (this.options.exclude.some(ex => resource.includes(ex))) return false;
    if (!this.options.include.some(inc => resource.includes(inc))) return false;

    const platformSuffix = this.options.currentPlatform;
    return resource.includes(`.${platformSuffix}.tsx`) || resource.includes('.shared.tsx');
  }

  // 🎯 INJECT FEATURE FLAGS INTO COMPILATION
  private injectComponentFeatureFlags(compilation: any, featureFlags: Record<string, boolean>) {
    // This would integrate with the build system to inject flags
    // Implementation depends on the specific build tool being used
    compilation.featureFlags = {
      ...compilation.featureFlags,
      ...featureFlags
    };
  }
}
