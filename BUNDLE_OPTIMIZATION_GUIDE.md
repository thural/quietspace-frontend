# 📦 Bundle Optimization Guide

## 🎯 Overview

This guide provides comprehensive strategies for optimizing the Core Authentication bundle architecture, focusing on tree shaking, lazy loading, and performance optimization techniques.

## 🏗️ Bundle Architecture

### **Current Bundle Structure**

```
@quiet-space/core-authentication/
├── essentials/          # Core auth functionality (1.16 kB)
├── orchestrator/         # Auth orchestration (0.25 kB)
├── jwt-provider/         # JWT authentication (0.65 kB)
├── totp/                # MFA/TOTP services (0.20 kB)
└── rate-limiter/         # Rate limiting (0.30 kB)
```

### **Bundle Responsibility Matrix**

| Bundle | Primary Responsibility | Dependencies | Size | Criticality |
|--------|---------------------|-------------|-------------|
| **essentials** | Core auth, factory, validation | None | 🔴 Critical |
| **orchestrator** | Auth orchestration, provider management | essentials | 🔴 Critical |
| **jwt-provider** | JWT authentication, token handling | essentials | 🟡 High |
| **totp** | MFA, TOTP, 2FA services | essentials | 🟡 High |
| **rate-limiter** | Rate limiting, security throttling | essentials | 🟡 High |

## 🌳 Tree Shaking Optimization

### **1. Export Strategy**

#### **Named Exports (Tree Shaking Friendly)**

```typescript
// ✅ GOOD: Named exports for optimal tree shaking
// src/essentials/index.ts
export { AuthModuleFactory } from './AuthModuleFactory';
export { validateAuthConfig } from './utils/validation';
export { sanitizeAuthData } from './utils/sanitization';
export { extractAuthError } from './utils/error-extraction';

// ✅ GOOD: Individual utility exports
// src/essentials/utils/validation.ts
export const validateAuthConfig = (config: AuthConfig): ValidationResult => {
  // Implementation
};

export const isValidEnvironment = (env: string): boolean => {
  return ['development', 'staging', 'production'].includes(env);
};

// ❌ AVOID: Default exports (harder to tree shake)
export default {
  AuthModuleFactory,
  validateAuthConfig,
  sanitizeAuthData,
  extractAuthError
};
```

#### **Side-Effect Free Exports**

```typescript
// ✅ GOOD: Pure functions (tree shakable)
export const createAuthConfig = (environment: string): AuthConfig => {
  return {
    environment,
    providers: [],
    rateLimiting: { windowMs: 900000, maxAttempts: 100 }
  };
};

// ❌ AVOID: Side effects (prevents tree shaking)
export const initializeAuth = (): void => {
  // Global side effects
  configureGlobalLogger();
  setupAuthInterceptors();
  registerGlobalErrorHandlers();
};
```

### **2. Import Strategy**

#### **Selective Imports**

```typescript
// ✅ GOOD: Import only what's needed
import { AuthModuleFactory, validateAuthConfig } from '@quiet-space/core-authentication/essentials';

// ❌ AVOID: Import all (larger bundle)
import * as Essentials from '@quiet-space/core-authentication/essentials';

// ✅ GOOD: Bundle-specific imports
import { AuthModuleFactory } from '@quiet-space/core-authentication/essentials';
import { JwtAuthProvider } from '@quiet-space/core-authentication/jwt-provider';

// ❌ AVOID: Main bundle imports (includes everything)
import { AuthModuleFactory, JwtAuthProvider } from '@quiet-space/core-authentication';
```

#### **Conditional Imports**

```typescript
// ✅ GOOD: Conditional imports for tree shaking
class AuthenticationManager {
  private config: AuthConfig;
  private mfaService: UnifiedTOTPService | null = null;

  constructor(config: AuthConfig) {
    this.config = config;
    
    // Only import MFA if configured
    if (config.mfa?.enabled) {
      import('@quiet-space/core-authentication/totp').then(({ UnifiedTOTPService }) => {
        this.mfaService = new UnifiedTOTPService(config.mfa);
      });
    }
  }
}

// ❌ AVOID: Unconditional imports
import { UnifiedTOTPService } from '@quiet-space/core-authentication/totp'; // Always loaded
```

## ⚡ Lazy Loading Implementation

### **1. Dynamic Import Patterns**

#### **On-Demand Loading**

```typescript
// ✅ GOOD: Lazy load non-critical bundles
class LazyAuthenticationService {
  private totpService: Promise<UnifiedTOTPService> | null = null;
  private rateLimiter: Promise<AuthRateLimiter> | null = null;

  async getTOTPService(): Promise<UnifiedTOTPService> {
    if (!this.totpService) {
      this.totpService = import('@quiet-space/core-authentication/totp')
        .then(({ UnifiedTOTPService }) => new UnifiedTOTPService());
    }
    return this.totpService;
  }

  async getRateLimiter(): Promise<AuthRateLimiter> {
    if (!this.rateLimiter) {
      this.rateLimiter = import('@quiet-space/core-authentication/rate-limiter')
        .then(({ AuthRateLimiter }) => new AuthRateLimiter());
    }
    return this.rateLimiter;
  }
}
```

#### **Preloading Strategy**

```typescript
// ✅ GOOD: Strategic preloading
class AuthenticationPreloader {
  private preloadedBundles = new Set<string>();

  async preloadCriticalBundles(): Promise<void> {
    // Preload critical bundles synchronously
    await Promise.all([
      import('@quiet-space/core-authentication/essentials'),
      import('@quiet-space/core-authentication/orchestrator')
    ]);
    
    this.preloadedBundles.add('essentials', 'orchestrator');
  }

  async preloadConditionalBundles(userContext: UserContext): Promise<void> {
    const preloadPromises: Promise<any>[] = [];

    // Conditional preloading based on user context
    if (userContext.requiresMFA) {
      preloadPromises.push(import('@quiet-space/core-authentication/totp'));
    }

    if (userContext.requiresRateLimiting) {
      preloadPromises.push(import('@quiet-space/core-authentication/rate-limiter'));
    }

    if (userContext.requiresCustomProviders) {
      preloadPromises.push(import('@quiet-space/core-authentication/jwt-provider'));
    }

    await Promise.all(preloadPromises);
  }
}
```

#### **Progressive Loading**

```typescript
// ✅ GOOD: Progressive enhancement
class ProgressiveAuthentication {
  private loadingPhase: 'initial' | 'enhanced' | 'full' = 'initial';

  async initializeBasicAuth(): Promise<void> {
    // Phase 1: Load only essential functionality
    const { AuthModuleFactory } = await import('@quiet-space/core-authentication/essentials');
    this.auth = await AuthModuleFactory.createForEnvironment('production');
    this.loadingPhase = 'initial';
  }

  async enhanceWithMFA(): Promise<void> {
    // Phase 2: Add MFA capabilities
    if (this.loadingPhase === 'initial') {
      const { UnifiedTOTPService } = await import('@quiet-space/core-authentication/totp');
      this.mfaService = new UnifiedTOTPService();
      this.loadingPhase = 'enhanced';
    }
  }

  async enableFullFeatures(): Promise<void> {
    // Phase 3: Load all features
    if (this.loadingPhase === 'enhanced') {
      await Promise.all([
        import('@quiet-space/core-authentication/jwt-provider'),
        import('@quiet-space/core-authentication/rate-limiter')
      ]);
      this.loadingPhase = 'full';
    }
  }
}
```

### **2. Caching Strategy**

#### **Bundle Caching**

```typescript
// ✅ GOOD: Bundle caching for performance
class BundleCache {
  private cache = new Map<string, any>();
  private loadingPromises = new Map<string, Promise<any>>();

  async loadBundle(bundleName: string): Promise<any> {
    // Return cached bundle if available
    if (this.cache.has(bundleName)) {
      return this.cache.get(bundleName);
    }

    // Return existing promise if loading
    if (this.loadingPromises.has(bundleName)) {
      return this.loadingPromises.get(bundleName);
    }

    // Load and cache bundle
    const loadPromise = this.loadBundleFromSource(bundleName);
    this.loadingPromises.set(bundleName, loadPromise);

    try {
      const bundle = await loadPromise;
      this.cache.set(bundleName, bundle);
      return bundle;
    } finally {
      this.loadingPromises.delete(bundleName);
    }
  }

  private async loadBundleFromSource(bundleName: string): Promise<any> {
    switch (bundleName) {
      case 'totp':
        return import('@quiet-space/core-authentication/totp');
      case 'rate-limiter':
        return import('@quiet-space/core-authentication/rate-limiter');
      case 'jwt-provider':
        return import('@quiet-space/core-authentication/jwt-provider');
      default:
        throw new Error(`Unknown bundle: ${bundleName}`);
    }
  }
}
```

## 📊 Bundle Size Optimization

### **1. Size Analysis**

#### **Bundle Size Breakdown**

```typescript
// Bundle size analyzer
interface BundleAnalysis {
  name: string;
  size: number;
  gzipped: number;
  dependencies: string[];
  exports: string[];
  unusedExports: string[];
}

class BundleAnalyzer {
  analyzeBundle(bundlePath: string): BundleAnalysis {
    const content = fs.readFileSync(bundlePath, 'utf8');
    const stats = fs.statSync(bundlePath);
    
    return {
      name: path.basename(bundlePath),
      size: stats.size / 1024, // kB
      gzipped: this.getGzippedSize(content),
      dependencies: this.extractDependencies(content),
      exports: this.extractExports(content),
      unusedExports: this.findUnusedExports(content)
    };
  }

  private extractDependencies(content: string): string[] {
    const imports = content.match(/import.*from\s+['"]([^'"]+)['"]/g) || [];
    return [...new Set(imports.map(match => match.split(/from\s+['"]/)[1]))];
  }

  private extractExports(content: string): string[] {
    const exports = content.match(/export\s+(const|function|class|interface)\s+(\w+)/g) || [];
    return [...new Set(exports.map(match => match.split(/\s+/)[2]))];
  }
}
```

#### **Size Optimization Techniques**

```typescript
// ✅ GOOD: Minimal exports
// src/totp/index.ts
export { UnifiedTOTPService } from './UnifiedTOTPService';
export { generateSecret, verifyToken } from './utils/totp';

// ❌ AVOID: Excessive exports
export * from './UnifiedTOTPService';
export * from './utils/totp';
export * from './types';
export * from './constants';
```

### **2. Compression Optimization**

#### **Build-Time Optimization**

```typescript
// vite.config.ts optimization
export default defineConfig({
  build: {
    lib: {
      formats: ['es', 'cjs'],
      fileName: (format, entryName) => {
        const suffix = format === 'es' ? '.es.js' : '.cjs.js';
        return `${entryName}${suffix}`;
      }
    },
    rollupOptions: {
      output: {
        // Enable tree shaking
        treeshake: 'smallest',
        // Minify exports
        minifyInternalExports: true,
        // Optimize chunks
        manualChunks: undefined
      },
      plugins: [
        // Remove unused exports
        {
          name: 'remove-unused-exports',
          generateBundle(options, bundle) {
            // Remove unused exports during build
            const usedExports = this.getUsedExports(bundle);
            const code = this.removeUnusedExports(bundle.code, usedExports);
            return { ...bundle, code };
          }
        }
      ]
    }
  }
});
```

## 🚀 Performance Optimization

### **1. Load Performance**

#### **Parallel Loading**

```typescript
// ✅ GOOD: Parallel bundle loading
class ParallelBundleLoader {
  async loadBundlesParallel(bundleNames: string[]): Promise<Map<string, any>> {
    const loadPromises = bundleNames.map(async (bundleName) => {
      const bundle = await this.loadBundle(bundleName);
      return [bundleName, bundle] as [string, any];
    });

    const loadedBundles = await Promise.all(loadPromises);
    return new Map(loadedBundles);
  }

  async loadAuthenticationBundles(): Promise<void> {
    // Load critical bundles in parallel
    const criticalBundles = ['essentials', 'orchestrator'];
    await this.loadBundlesParallel(criticalBundles);

    // Load optional bundles in parallel after critical ones
    const optionalBundles = ['jwt-provider', 'totp', 'rate-limiter'];
    await this.loadBundlesParallel(optionalBundles);
  }
}
```

#### **Streaming Loading**

```typescript
// ✅ GOOD: Streaming bundle loading
class StreamingBundleLoader {
  async loadBundleWithProgress(bundleName: string): Promise<any> {
    const response = await fetch(`/bundles/${bundleName}.es.js`);
    const reader = response.body?.getReader();
    
    if (!reader) {
      throw new Error('Streaming not supported');
    }

    const chunks: Uint8Array[] = [];
    let loadedBytes = 0;
    const totalBytes = parseInt(response.headers.get('content-length') || '0');

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      chunks.push(value);
      loadedBytes += value.length;

      // Report loading progress
      const progress = (loadedBytes / totalBytes) * 100;
      this.reportProgress(bundleName, progress);
    }

    // Combine chunks and execute
    const bundleCode = new Uint8Array(loadedBytes);
    return this.executeBundle(bundleCode);
  }

  private reportProgress(bundleName: string, progress: number): void {
    console.log(`📦 Loading ${bundleName}: ${progress.toFixed(1)}%`);
    // Emit progress event for UI updates
    this.emit('bundle-progress', { bundleName, progress });
  }
}
```

### **2. Memory Optimization**

#### **Bundle Unloading**

```typescript
// ✅ GOOD: Memory management
class BundleManager {
  private loadedBundles = new Map<string, any>();
  private bundleReferences = new Map<string, number>();

  async loadBundle(bundleName: string): Promise<any> {
    // Increment reference count
    const currentCount = this.bundleReferences.get(bundleName) || 0;
    this.bundleReferences.set(bundleName, currentCount + 1);

    // Load if not already loaded
    if (!this.loadedBundles.has(bundleName)) {
      const bundle = await this.importBundle(bundleName);
      this.loadedBundles.set(bundleName, bundle);
    }

    return this.loadedBundles.get(bundleName);
  }

  unloadBundle(bundleName: string): void {
    // Decrement reference count
    const currentCount = this.bundleReferences.get(bundleName) || 0;
    const newCount = currentCount - 1;
    this.bundleReferences.set(bundleName, newCount);

    // Unload if no more references
    if (newCount <= 0) {
      this.loadedBundles.delete(bundleName);
      this.bundleReferences.delete(bundleName);
      
      // Clear from module cache (if possible)
      this.clearModuleCache(bundleName);
    }
  }

  private clearModuleCache(bundleName: string): void {
    // Clear from require cache (Node.js)
    if (typeof require !== 'undefined' && require.cache) {
      const modulePath = require.resolve(`@quiet-space/core-authentication/${bundleName}`);
      delete require.cache[modulePath];
    }
  }
}
```

## 📈 Monitoring and Analytics

### **1. Performance Monitoring**

#### **Bundle Performance Metrics**

```typescript
// Performance monitoring system
interface BundleMetrics {
  name: string;
  loadTime: number;
  size: number;
  cacheHit: boolean;
  timestamp: number;
}

class BundlePerformanceMonitor {
  private metrics: BundleMetrics[] = [];
  private readonly MAX_METRICS = 1000;

  recordBundleLoad(bundleName: string, loadTime: number, size: number, cacheHit: boolean): void {
    const metric: BundleMetrics = {
      name: bundleName,
      loadTime,
      size,
      cacheHit,
      timestamp: Date.now()
    };

    this.metrics.push(metric);

    // Keep metrics array bounded
    if (this.metrics.length > this.MAX_METRICS) {
      this.metrics = this.metrics.slice(-this.MAX_METRICS);
    }

    // Check performance thresholds
    this.checkPerformanceThresholds(metric);
  }

  private checkPerformanceThresholds(metric: BundleMetrics): void {
    const THRESHOLDS = {
      loadTime: 100, // ms
      size: {
        essentials: 2.0, // kB
        orchestrator: 0.6,
        'jwt-provider': 1.0,
        totp: 0.5,
        'rate-limiter': 0.6
      }
    };

    // Check load time
    if (metric.loadTime > THRESHOLDS.loadTime) {
      this.sendAlert({
        level: 'warning',
        type: 'performance',
        bundle: metric.name,
        message: `Load time ${metric.loadTime}ms exceeds threshold ${THRESHOLDS.loadTime}ms`
      });
    }

    // Check bundle size
    const sizeThreshold = THRESHOLDS.size[metric.name];
    if (sizeThreshold && metric.size > sizeThreshold) {
      this.sendAlert({
        level: 'critical',
        type: 'size',
        bundle: metric.name,
        message: `Bundle size ${metric.size}kB exceeds threshold ${sizeThreshold}kB`
      });
    }
  }

  getPerformanceReport(): BundlePerformanceReport {
    const bundleMetrics = new Map<string, BundleMetrics[]>();
    
    // Group metrics by bundle
    this.metrics.forEach(metric => {
      const existing = bundleMetrics.get(metric.name) || [];
      existing.push(metric);
      bundleMetrics.set(metric.name, existing);
    });

    // Calculate statistics
    const report: BundlePerformanceReport = {
      totalBundles: bundleMetrics.size,
      averageLoadTimes: new Map(),
      cacheHitRates: new Map(),
      sizeDistribution: new Map()
    };

    bundleMetrics.forEach((metrics, bundleName) => {
      const loadTimes = metrics.map(m => m.loadTime);
      const cacheHits = metrics.filter(m => m.cacheHit).length;
      
      report.averageLoadTimes.set(bundleName, {
        average: loadTimes.reduce((sum, time) => sum + time, 0) / loadTimes.length,
        min: Math.min(...loadTimes),
        max: Math.max(...loadTimes),
        p95: this.calculatePercentile(loadTimes, 0.95)
      });

      report.cacheHitRates.set(bundleName, cacheHits / metrics.length);
      report.sizeDistribution.set(bundleName, {
        min: Math.min(...metrics.map(m => m.size)),
        max: Math.max(...metrics.map(m => m.size)),
        average: metrics.reduce((sum, m) => sum + m.size, 0) / metrics.length
      });
    });

    return report;
  }
}
```

### **2. Real User Monitoring**

#### **RUM Integration**

```typescript
// Real User Monitoring integration
class BundleRUM {
  private observer: PerformanceObserver;

  constructor() {
    this.observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.name.includes('core-authentication')) {
          this.analyzeBundleLoad(entry);
        }
      }
    });

    this.observer.observe({ entryTypes: ['resource'] });
  }

  private analyzeBundleLoad(entry: PerformanceEntry): void {
    const bundleName = this.extractBundleName(entry.name);
    const loadTime = entry.duration;
    const size = entry.transferSize || 0;

    // Send to analytics
    this.sendAnalytics({
      event: 'bundle_load',
      bundle: bundleName,
      loadTime,
      size,
      userAgent: navigator.userAgent,
      timestamp: Date.now()
    });
  }

  private extractBundleName(url: string): string {
    const match = url.match(/core-authentication\/([^\/]+)\//);
    return match ? match[1] : 'unknown';
  }
}
```

## 🛠️ Build Optimization

### **1. Advanced Build Configuration**

#### **Tree Shaking Configuration**

```typescript
// Advanced vite configuration for optimal tree shaking
export default defineConfig({
  build: {
    lib: {
      entry: {
        essentials: 'src/essentials/index.ts',
        orchestrator: 'src/orchestrator/index.ts',
        'jwt-provider': 'src/providers/jwt/index.ts',
        totp: 'src/mfa/totp/index.ts',
        'rate-limiter': 'src/security/rate-limiter/index.ts'
      },
      formats: ['es', 'cjs']
    },
    rollupOptions: {
      treeshake: {
        moduleSideEffects: false,
        propertyReadSideEffects: false,
        unknownGlobalSideEffects: false
      },
      output: {
        manualChunks: undefined, // Let Rollup optimize chunks
        chunkFileNames: '[name]-[hash].js'
      }
    },
    minify: 'esbuild' // Fast minification
  },
  plugins: [
    // Custom plugin for bundle optimization
    {
      name: 'bundle-optimizer',
      generateBundle(options, bundle) {
        // Remove dead code
        const optimizedCode = this.removeDeadCode(bundle.code);
        
        // Optimize exports
        const optimizedExports = this.optimizeExports(bundle.moduleIds);
        
        return {
          ...bundle,
          code: optimizedCode,
          moduleIds: optimizedExports
        };
      }
    }
  ]
});
```

#### **Bundle Analysis Plugin**

```typescript
// Custom plugin for bundle analysis
const bundleAnalyzerPlugin = () => ({
  name: 'bundle-analyzer',
  generateBundle(options, bundle) {
    const analysis = {
      name: bundle.name,
      size: bundle.code.length / 1024, // kB
      exports: this.extractExports(bundle.code),
      dependencies: this.extractDependencies(bundle.code),
      treeShakingEfficiency: this.calculateTreeShakingEfficiency(bundle)
    };

    // Write analysis to file
    this.emitFile({
      type: 'asset',
      fileName: `${bundle.name}-analysis.json`,
      source: JSON.stringify(analysis, null, 2)
    });

    return bundle;
  },

  extractExports(code: string): string[] {
    const exportRegex = /export\s+(?:const|function|class|interface)\s+(\w+)/g;
    const matches = code.match(exportRegex) || [];
    return [...new Set(matches.map(match => match.split(/\s+/)[2]))];
  },

  extractDependencies(code: string): string[] {
    const importRegex = /import.*from\s+['"]([^'"]+)['"]/g;
    const matches = code.match(importRegex) || [];
    return [...new Set(matches.map(match => match.split(/from\s+['"]/)[1]))];
  },

  calculateTreeShakingEfficiency(bundle: any): number {
    const totalExports = this.extractExports(bundle.code).length;
    const usedExports = bundle.moduleIds?.length || totalExports;
    return (usedExports / totalExports) * 100;
  }
});
```

## 🎯 Best Practices Summary

### **Tree Shaking Best Practices**

1. ✅ Use named exports instead of default exports
2. ✅ Export pure functions without side effects
3. ✅ Import only what you need
4. ✅ Use conditional imports for optional features
5. ✅ Avoid re-exporting entire modules

### **Lazy Loading Best Practices**

1. ✅ Use dynamic imports for non-critical bundles
2. ✅ Implement caching for loaded bundles
3. ✅ Preload critical bundles synchronously
4. ✅ Use progressive enhancement patterns
5. ✅ Implement proper error handling for failed loads

### **Performance Best Practices**

1. ✅ Monitor bundle load times
2. ✅ Set size thresholds and alerts
4. ✅ Use parallel loading when possible
5. ✅ Implement proper memory management
6. ✅ Track real user performance metrics

### **Build Optimization Best Practices**

1. ✅ Configure aggressive tree shaking
2. ✅ Use fast minification (esbuild)
3. ✅ Generate bundle analysis reports
4. ✅ Optimize chunk splitting
5. ✅ Enable source maps for debugging

---

## 📚 Additional Resources

- [Development Guidelines](./CORE_AUTHENTICATION_DEVELOPMENT_GUIDELINES.md)
- [Performance Testing Guide](./PERFORMANCE_TESTING.md)
- [Migration Guide](./MIGRATION_GUIDE.md)
- [API Reference](./API_REFERENCE.md)

---

*This guide should be updated regularly to reflect the latest optimization techniques and best practices.*
