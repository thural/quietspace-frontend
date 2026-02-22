# 🏗️ Core Authentication Development Guidelines

## 📋 Overview

This document provides comprehensive development guidelines for the optimized Core Authentication system, focusing on bundle architecture, tree shaking, lazy loading, and performance optimization patterns.

## 🎯 Architecture Principles

### **Bundle Separation Strategy**

The Core Authentication system is organized into focused, optimized bundles:

```
@quiet-space/core-authentication/
├── essentials/          # Core auth functionality (1.16 kB)
├── orchestrator/         # Auth orchestration (0.25 kB)
├── jwt-provider/         # JWT authentication (0.65 kB)
├── totp/                # MFA/TOTP services (0.20 kB)
└── rate-limiter/         # Rate limiting (0.30 kB)
```

### **Bundle Responsibility Matrix**

| Bundle | Responsibility | Size | Criticality |
|--------|----------------|--------|-------------|
| **essentials** | Core auth, factory, validation | 1.16 kB | 🔴 Critical |
| **orchestrator** | Auth orchestration, provider management | 0.25 kB | 🔴 Critical |
| **jwt-provider** | JWT authentication, token handling | 0.65 kB | 🟡 High |
| **totp** | MFA, TOTP, 2FA services | 0.20 kB | 🟡 High |
| **rate-limiter** | Rate limiting, security throttling | 0.30 kB | 🟡 High |

## 🚀 Bundle Optimization Guidelines

### **1. Tree Shaking Best Practices**

#### **Export Patterns**

```typescript
// ✅ GOOD: Named exports for tree shaking
export const AuthModuleFactory = { /* ... */ };
export const validateAuthConfig = (config) => { /* ... */ };
export const sanitizeAuthData = (data) => { /* ... */ };

// ❌ AVOID: Default exports (harder to tree shake)
export default {
  AuthModuleFactory,
  validateAuthConfig,
  sanitizeAuthData
};
```

#### **Import Patterns**

```typescript
// ✅ GOOD: Selective imports
import { AuthModuleFactory, validateAuthConfig } from '@quiet-space/core-authentication/essentials';

// ❌ AVOID: Import all (larger bundle)
import * as Essentials from '@quiet-space/core-authentication/essentials';

// ✅ GOOD: Bundle-specific imports
import { AuthModuleFactory } from '@quiet-space/core-authentication/essentials';
import { JwtAuthProvider } from '@quiet-space/core-authentication/jwt-provider';

// ❌ AVOID: Main bundle imports
import { AuthModuleFactory, JwtAuthProvider } from '@quiet-space/core-authentication';
```

### **2. Bundle Size Optimization**

#### **Size Targets**

| Bundle | Target | Maximum | Alert Threshold |
|--------|--------|-----------|------------------|
| **essentials** | 1.16 kB | 1.5 kB | 2.0 kB |
| **orchestrator** | 0.25 kB | 0.4 kB | 0.6 kB |
| **jwt-provider** | 0.65 kB | 0.8 kB | 1.0 kB |
| **totp** | 0.20 kB | 0.3 kB | 0.5 kB |
| **rate-limiter** | 0.30 kB | 0.4 kB | 0.6 kB |

#### **Size Monitoring**

```typescript
// Bundle size monitoring utility
const BUNDLE_TARGETS = {
  essentials: { target: 1.16, max: 1.5, alert: 2.0 },
  orchestrator: { target: 0.25, max: 0.4, alert: 0.6 },
  'jwt-provider': { target: 0.65, max: 0.8, alert: 1.0 },
  totp: { target: 0.20, max: 0.3, alert: 0.5 },
  'rate-limiter': { target: 0.30, max: 0.4, alert: 0.6 }
};

const checkBundleSize = (bundle: string, size: number) => {
  const target = BUNDLE_TARGETS[bundle];
  if (size > target.alert) {
    console.warn(`🚨 Bundle ${bundle} size ${size}kB exceeds alert threshold ${target.alert}kB`);
  } else if (size > target.max) {
    console.warn(`⚠️ Bundle ${bundle} size ${size}kB exceeds maximum ${target.max}kB`);
  } else {
    console.log(`✅ Bundle ${bundle} size ${size}kB within target ${target.target}kB`);
  }
};
```

### **3. Lazy Loading Implementation**

#### **Dynamic Import Patterns**

```typescript
// ✅ GOOD: Lazy load non-critical bundles
class AuthenticationManager {
  private totpService: UnifiedTOTPService | null = null;
  private rateLimiter: AuthRateLimiter | null = null;

  async getTOTPService(): Promise<UnifiedTOTPService> {
    if (!this.totpService) {
      const { UnifiedTOTPService } = await import('@quiet-space/core-authentication/totp');
      this.totpService = new UnifiedTOTPService();
    }
    return this.totpService;
  }

  async getRateLimiter(): Promise<AuthRateLimiter> {
    if (!this.rateLimiter) {
      const { AuthRateLimiter } = await import('@quiet-space/core-authentication/rate-limiter');
      this.rateLimiter = new AuthRateLimiter();
    }
    return this.rateLimiter;
  }
}

// ✅ GOOD: Conditional lazy loading
const enableMFA = async (user: User) => {
  if (user.mfaEnabled) {
    const { UnifiedTOTPService } = await import('@quiet-space/core-authentication/totp');
    return new UnifiedTOTPService();
  }
  return null;
};
```

#### **Preloading Strategy**

```typescript
// ✅ GOOD: Strategic preloading
class AuthenticationPreloader {
  private preloadedBundles = new Set<string>();

  async preloadCriticalBundles(): Promise<void> {
    // Always preload critical bundles
    await Promise.all([
      import('@quiet-space/core-authentication/essentials'),
      import('@quiet-space/core-authentication/orchestrator')
    ]);
    this.preloadedBundles.add('essentials', 'orchestrator');
  }

  async preloadConditionalBundles(userContext: UserContext): Promise<void> {
    // Conditionally preload based on user needs
    const preloadPromises = [];

    if (userContext.mfaRequired) {
      preloadPromises.push(import('@quiet-space/core-authentication/totp'));
    }

    if (userContext.rateLimitingRequired) {
      preloadPromises.push(import('@quiet-space/core-authentication/rate-limiter'));
    }

    await Promise.all(preloadPromises);
  }
}
```

## 🏗️ Development Patterns

### **1. Bundle Development Guidelines**

#### **Bundle Entry Points**

```typescript
// ✅ GOOD: Clean bundle entry point
// src/essentials/index.ts
export { AuthModuleFactory } from './AuthModuleFactory';
export { validateAuthConfig } from './utils/validation';
export { sanitizeAuthData } from './utils/sanitization';
export { extractAuthError } from './utils/error-extraction';

// ✅ GOOD: Focused bundle exports
// src/totp/index.ts
export { UnifiedTOTPService } from './UnifiedTOTPService';
export { TOTPService } from './TOTPService';
export { generateTOTPSecret, verifyTOTPToken } from './utils';
```

#### **Bundle Dependencies**

```typescript
// ✅ GOOD: Minimal cross-bundle dependencies
// src/orchestrator/index.ts
import { AuthModuleFactory } from '../essentials';
import { ProviderManager } from './ProviderManager';
import { AuthValidator } from './AuthValidator';

export { AuthOrchestrator, ProviderManager, AuthValidator };

// ❌ AVOID: Heavy cross-bundle dependencies
import { UnifiedTOTPService } from '../totp'; // Creates dependency cycle
import { JwtAuthProvider } from '../jwt-provider'; // Increases bundle size
```

### **2. Type Safety Guidelines**

#### **TypeScript Configuration**

```json
// tsconfig.json for bundles
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "node",
    "declaration": true,
    "declarationMap": true,
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "treeShakeable": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist", "**/*.test.ts"]
}
```

#### **Export Type Definitions**

```typescript
// ✅ GOOD: Explicit type exports
export interface AuthConfig {
  environment: string;
  providers: ProviderConfig[];
  rateLimiting?: RateLimitConfig;
}

export interface AuthResult {
  success: boolean;
  data?: AuthSession;
  error?: AuthError;
}

export type AuthFactory = (config: AuthConfig) => Promise<AuthOrchestrator>;

// ✅ GOOD: Generic type exports
export interface Provider<T = any> {
  name: string;
  authenticate(credentials: T): Promise<AuthResult>;
}
```

### **3. Performance Guidelines**

#### **Bundle Performance Monitoring**

```typescript
// Performance monitoring utility
class BundlePerformanceMonitor {
  private metrics = new Map<string, PerformanceMetric>();

  startBundleLoad(bundleName: string): void {
    const metric = {
      name: bundleName,
      startTime: performance.now(),
      endTime: 0,
      loadTime: 0,
      size: 0
    };
    this.metrics.set(bundleName, metric);
  }

  endBundleLoad(bundleName: string, bundleSize: number): void {
    const metric = this.metrics.get(bundleName);
    if (metric) {
      metric.endTime = performance.now();
      metric.loadTime = metric.endTime - metric.startTime;
      metric.size = bundleSize;
      
      console.log(`📦 Bundle ${bundleName}: ${bundleSize}kB loaded in ${metric.loadTime.toFixed(2)}ms`);
      
      // Alert on performance issues
      if (metric.loadTime > 100) {
        console.warn(`🚨 Bundle ${bundleName} load time ${metric.loadTime.toFixed(2)}ms exceeds 100ms`);
      }
    }
  }

  getPerformanceReport(): PerformanceReport {
    return {
      bundles: Array.from(this.metrics.values()),
      totalLoadTime: Array.from(this.metrics.values()).reduce((sum, m) => sum + m.loadTime, 0),
      totalSize: Array.from(this.metrics.values()).reduce((sum, m) => sum + m.size, 0)
    };
  }
}
```

#### **Memory Management**

```typescript
// ✅ GOOD: Memory-efficient patterns
class AuthenticationCache {
  private cache = new Map<string, CacheEntry>();
  private readonly maxSize = 100;
  private readonly ttl = 5 * 60 * 1000; // 5 minutes

  set(key: string, value: any): void {
    // Implement LRU eviction
    if (this.cache.size >= this.maxSize) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }

    this.cache.set(key, {
      value,
      timestamp: Date.now()
    });
  }

  get(key: string): any | null {
    const entry = this.cache.get(key);
    if (!entry) return null;

    // Check TTL
    if (Date.now() - entry.timestamp > this.ttl) {
      this.cache.delete(key);
      return null;
    }

    return entry.value;
  }
}
```

## 🧪 Testing Guidelines

### **1. Bundle Testing**

#### **Unit Testing Patterns**

```typescript
// ✅ GOOD: Bundle-specific testing
describe('Essentials Bundle', () => {
  test('should export AuthModuleFactory', () => {
    const { AuthModuleFactory } = require('@quiet-space/core-authentication/essentials');
    expect(typeof AuthModuleFactory).toBe('function');
  });

  test('should have correct bundle size', async () => {
    const stats = fs.statSync('./dist/essentials.es.js');
    const sizeKB = stats.size / 1024;
    expect(sizeKB).toBeLessThan(1.5); // Alert threshold
  });
});

describe('TOTP Bundle', () => {
  test('should export UnifiedTOTPService', () => {
    const { UnifiedTOTPService } = require('@quiet-space/core-authentication/totp');
    expect(typeof UnifiedTOTPService).toBe('function');
  });

  test('should lazy load correctly', async () => {
    const totpModule = await import('@quiet-space/core-authentication/totp');
    expect(totpModule.UnifiedTOTPService).toBeDefined();
  });
});
```

#### **Integration Testing**

```typescript
// ✅ GOOD: Cross-bundle integration testing
describe('Bundle Integration', () => {
  test('should work with direct imports', async () => {
    const { AuthModuleFactory } = require('@quiet-space/core-authentication/essentials');
    const { AuthOrchestrator } = require('@quiet-space/core-authentication/orchestrator');
    
    const auth = await AuthModuleFactory.createForEnvironment('test');
    expect(auth).toBeInstanceOf(AuthOrchestrator);
  });

  test('should support lazy loading', async () => {
    const authManager = new AuthenticationManager();
    
    // Should not be loaded initially
    expect(authManager.isTOTPLoaded()).toBe(false);
    
    // Should load on demand
    await authManager.getTOTPService();
    expect(authManager.isTOTPLoaded()).toBe(true);
  });
});
```

### **2. Performance Testing**

#### **Bundle Load Performance**

```typescript
// Performance test suite
describe('Bundle Performance', () => {
  test('should load essentials bundle within 50ms', async () => {
    const startTime = performance.now();
    await import('@quiet-space/core-authentication/essentials');
    const loadTime = performance.now() - startTime;
    
    expect(loadTime).toBeLessThan(50);
  });

  test('should load all bundles within 200ms total', async () => {
    const startTime = performance.now();
    
    await Promise.all([
      import('@quiet-space/core-authentication/essentials'),
      import('@quiet-space/core-authentication/orchestrator'),
      import('@quiet-space/core-authentication/jwt-provider'),
      import('@quiet-space/core-authentication/totp'),
      import('@quiet-space/core-authentication/rate-limiter')
    ]);
    
    const totalTime = performance.now() - startTime;
    expect(totalTime).toBeLessThan(200);
  });
});
```

## 📦 Build Configuration

### **1. Vite Configuration**

```typescript
// vite.config.ts for optimized bundles
import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    lib: {
      entry: {
        // Main bundle (legacy compatibility)
        index: resolve(__dirname, 'src/index.ts'),
        
        // Optimized bundles
        essentials: resolve(__dirname, 'src/essentials/index.ts'),
        orchestrator: resolve(__dirname, 'src/orchestrator/index.ts'),
        'jwt-provider': resolve(__dirname, 'src/providers/jwt/index.ts'),
        totp: resolve(__dirname, 'src/mfa/totp/index.ts'),
        'rate-limiter': resolve(__dirname, 'src/security/rate-limiter/index.ts')
      },
      formats: ['es', 'cjs'],
      fileName: (format, entryName) => {
        const suffix = format === 'es' ? '.es.js' : '.cjs.js';
        return `${entryName}${suffix}`;
      }
    },
    rollupOptions: {
      external: ['@quiet-space/core-dependency-injection'],
      output: {
        // Ensure tree shaking
        treeshake: true,
        // Minimize bundle sizes
        minifyInternalExports: true
      }
    },
    // Generate declaration files
    emptyOutDir: false
  },
  // Generate TypeScript declarations
  plugins: [
    dts({
      include: ['src/**/*'],
      exclude: ['src/**/*.test.ts']
    })
  ]
});
```

### **2. Package Configuration**

```json
// package.json exports
{
  "name": "@quiet-space/core-authentication",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.es.js",
      "require": "./dist/index.cjs.js"
    },
    "./essentials": {
      "types": "./dist/essentials.d.ts",
      "import": "./dist/essentials.es.js",
      "require": "./dist/essentials.cjs.js"
    },
    "./orchestrator": {
      "types": "./dist/orchestrator.d.ts",
      "import": "./dist/orchestrator.es.js",
      "require": "./dist/orchestrator.cjs.js"
    },
    "./jwt-provider": {
      "types": "./dist/jwt-provider.d.ts",
      "import": "./dist/jwt-provider.es.js",
      "require": "./dist/jwt-provider.cjs.js"
    },
    "./totp": {
      "types": "./dist/totp.d.ts",
      "import": "./dist/totp.es.js",
      "require": "./dist/totp.cjs.js"
    },
    "./rate-limiter": {
      "types": "./dist/rate-limiter.d.ts",
      "import": "./dist/rate-limiter.es.js",
      "require": "./dist/rate-limiter.cjs.js"
    }
  }
}
```

## 🔄 Migration Guidelines

### **1. Legacy Migration**

#### **From Monolithic to Bundle Architecture**

```typescript
// Before (monolithic)
import { 
  AuthModuleFactory, 
  JwtAuthProvider, 
  UnifiedTOTPService, 
  AuthRateLimiter 
} from '@quiet-space/core-authentication';

// After (bundle-optimized)
import { AuthModuleFactory } from '@quiet-space/core-authentication/essentials';
import { JwtAuthProvider } from '@quiet-space/core-authentication/jwt-provider';
import { UnifiedTOTPService } from '@quiet-space/core-authentication/totp';
import { AuthRateLimiter } from '@quiet-space/core-authentication/rate-limiter';
```

#### **From Re-exports to Direct Imports**

```typescript
// Before (re-exports)
import { AuthModuleFactory } from '@quiet-space/core-auth-basic';

// After (direct)
import { AuthModuleFactory } from '@quiet-space/core-authentication/essentials';
```

### **2. Progressive Enhancement**

#### **Gradual Adoption Strategy**

```typescript
// Phase 1: Critical bundles (always loaded)
import { AuthModuleFactory } from '@quiet-space/core-authentication/essentials';
import { AuthOrchestrator } from '@quiet-space/core-authentication/orchestrator';

// Phase 2: Conditional bundles (lazy loaded)
const loadMFA = () => import('@quiet-space/core-authentication/totp');
const loadRateLimiter = () => import('@quiet-space/core-authentication/rate-limiter');

// Phase 3: Optional bundles (on-demand)
const loadJWTProvider = () => import('@quiet-space/core-authentication/jwt-provider');
```

## 📊 Monitoring and Analytics

### **1. Bundle Analytics**

```typescript
// Bundle analytics collector
class BundleAnalytics {
  private metrics = {
    loads: new Map<string, number>(),
    errors: new Map<string, number>(),
    performance: new Map<string, number[]>()
  };

  recordBundleLoad(bundleName: string, loadTime: number): void {
    // Record load count
    const currentLoads = this.metrics.loads.get(bundleName) || 0;
    this.metrics.loads.set(bundleName, currentLoads + 1);

    // Record performance
    const currentPerf = this.metrics.performance.get(bundleName) || [];
    currentPerf.push(loadTime);
    this.metrics.performance.set(bundleName, currentPerf);

    // Send to analytics
    this.sendAnalytics({
      event: 'bundle_load',
      bundle: bundleName,
      loadTime,
      loadCount: currentLoads + 1
    });
  }

  recordBundleError(bundleName: string, error: Error): void {
    const currentErrors = this.metrics.errors.get(bundleName) || 0;
    this.metrics.errors.set(bundleName, currentErrors + 1);

    this.sendAnalytics({
      event: 'bundle_error',
      bundle: bundleName,
      error: error.message
    });
  }

  getAnalyticsReport(): BundleAnalyticsReport {
    return {
      totalLoads: Array.from(this.metrics.loads.values()).reduce((sum, count) => sum + count, 0),
      totalErrors: Array.from(this.metrics.errors.values()).reduce((sum, count) => sum + count, 0),
      averageLoadTimes: Array.from(this.metrics.performance.entries()).map(([bundle, times]) => ({
        bundle,
        average: times.reduce((sum, time) => sum + time, 0) / times.length,
        min: Math.min(...times),
        max: Math.max(...times)
      }))
    };
  }
}
```

### **2. Performance Alerts**

```typescript
// Performance alerting system
class PerformanceAlerts {
  private readonly THRESHOLDS = {
    bundleLoadTime: 100, // ms
    bundleSize: {
      essentials: 2.0, // kB
      orchestrator: 0.6,
      'jwt-provider': 1.0,
      totp: 0.5,
      'rate-limiter': 0.6
    }
  };

  checkBundlePerformance(bundleName: string, loadTime: number, bundleSize: number): void {
    // Check load time
    if (loadTime > this.THRESHOLDS.bundleLoadTime) {
      this.sendAlert({
        level: 'warning',
        type: 'performance',
        message: `Bundle ${bundleName} load time ${loadTime}ms exceeds threshold ${this.THRESHOLDS.bundleLoadTime}ms`
      });
    }

    // Check bundle size
    const sizeThreshold = this.THRESHOLDS.bundleSize[bundleName];
    if (sizeThreshold && bundleSize > sizeThreshold) {
      this.sendAlert({
        level: 'critical',
        type: 'size',
        message: `Bundle ${bundleName} size ${bundleSize}kB exceeds threshold ${sizeThreshold}kB`
      });
    }
  }
}
```

## 🎯 Best Practices Summary

### **Do's**
- ✅ Use direct bundle imports for optimal performance
- ✅ Implement lazy loading for non-critical bundles
- ✅ Monitor bundle sizes and performance
- ✅ Follow bundle separation principles
- ✅ Use TypeScript for type safety
- ✅ Write comprehensive tests for each bundle
- ✅ Document bundle dependencies clearly

### **Don'ts**
- ❌ Import from main bundle (larger size)
- ❌ Create circular dependencies between bundles
- ❌ Export unused functionality
- ❌ Ignore bundle size thresholds
- ❌ Skip performance monitoring
- ❌ Mix concerns within bundles
- ❌ Break tree shaking compatibility

---

## 📚 Additional Resources

- [Bundle Optimization Guide](./BUNDLE_OPTIMIZATION_GUIDE.md)
- [Performance Testing Guide](./PERFORMANCE_TESTING.md)
- [Migration Guide](./MIGRATION_GUIDE.md)
- [API Reference](./API_REFERENCE.md)

---

*This document should be updated as the bundle architecture evolves to reflect current best practices and patterns.*
