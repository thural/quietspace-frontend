# 📦 Split Module Architecture Guide

## 🎯 Overview

The Core Authentication system uses a split module architecture to provide focused, optimized bundles that enable perfect tree shaking and minimal bundle sizes. This guide explains the architecture, patterns, and best practices for working with split modules.

## 🏗️ Architecture Overview

### **Split Module Structure**

```
@quiet-space/
├── core-authentication/           # Main authentication package
│   ├── essentials/              # Core auth functionality
│   ├── orchestrator/           # Auth orchestration
│   ├── jwt-provider/           # JWT authentication
│   ├── totp/                  # MFA/TOTP services
│   └── rate-limiter/           # Rate limiting
├── core-auth-basic/            # Basic authentication wrapper
├── core-auth-mfa/              # MFA authentication wrapper
├── core-auth-providers/         # Provider authentication wrapper
└── core-auth-security/          # Security authentication wrapper
```

### **Bundle Flow Architecture**

```mermaid
graph TD
    A[Application] --> B[core-auth-basic]
    A --> C[core-auth-mfa]
    A --> D[core-auth-providers]
    A --> E[core-auth-security]
    
    B --> F[core-authentication/essentials]
    C --> G[core-authentication/totp]
    D --> H[core-authentication/jwt-provider]
    E --> I[core-authentication/rate-limiter]
    
    F --> J[AuthModuleFactory]
    G --> K[UnifiedTOTPService]
    H --> L[JwtAuthProvider]
    I --> M[AuthRateLimiter]
```

## 📦 Split Module Patterns

### **1. Wrapper Module Pattern**

Each split module acts as a focused wrapper around specific optimized bundles:

#### **Core Auth Basic**

```typescript
// packages/@quiet-space/core-auth-basic/src/index.ts
import { 
  AuthModuleFactory,
  validateAuthConfig,
  sanitizeAuthData,
  extractAuthError,
  AUTH_VERSION
} from '@quiet-space/core-authentication/essentials';

// Re-export with module-specific version
export { 
  AuthModuleFactory,
  validateAuthConfig,
  sanitizeAuthData,
  extractAuthError 
};

export const AUTH_BASIC_VERSION = '1.0.0';

// Module-specific utilities
export const createBasicAuth = async (environment?: string) => {
  const config = validateAuthConfig({ environment });
  return AuthModuleFactory.createWithConfig(config);
};
```

#### **Core Auth MFA**

```typescript
// packages/@quiet-space/core-auth-mfa/src/index.ts
import {
  UnifiedTOTPService,
  TOTPService,
  generateTOTPSecret,
  verifyTOTPToken
} from '@quiet-space/core-authentication/totp';

// Re-export MFA functionality
export {
  UnifiedTOTPService,
  TOTPService,
  generateTOTPSecret,
  verifyTOTPToken
};

export const AUTH_MFA_VERSION = '1.0.0';

// MFA-specific utilities
export const createMFAService = (config: MFAConfig) => {
  return new UnifiedTOTPService(config);
};
```

#### **Core Auth Providers**

```typescript
// packages/@quiet-space/core-auth-providers/src/index.ts
import {
  JwtAuthProvider,
  BaseAuthenticator,
  ProviderManager,
  createJWTProvider
} from '@quiet-space/core-authentication/jwt-provider';

// Re-export provider functionality
export {
  JwtAuthProvider,
  BaseAuthenticator,
  ProviderManager,
  createJWTProvider
};

export const AUTH_PROVIDERS_VERSION = '1.0.0';

// Provider-specific utilities
export const createProviderAuth = (config: ProviderConfig) => {
  return new JwtAuthProvider(config);
};
```

#### **Core Auth Security**

```typescript
// packages/@quiet-space/core-auth-security/src/index.ts
import {
  AuthRateLimiter,
  RateLimiter,
  InMemoryRateLimitStorage,
  DEFAULT_RATE_LIMIT_CONFIG
} from '@quiet-space/core-authentication/rate-limiter';

// Re-export security functionality
export {
  AuthRateLimiter,
  RateLimiter,
  InMemoryRateLimitStorage,
  DEFAULT_RATE_LIMIT_CONFIG
};

export const AUTH_SECURITY_VERSION = '1.0.0';

// Security-specific utilities
export const createSecurityService = (config: SecurityConfig) => {
  return new AuthRateLimiter(config);
};
```

### **2. Direct Import Pattern**

Split modules use direct imports from optimized bundles to eliminate re-export overhead:

```typescript
// ✅ GOOD: Direct import from optimized bundle
import { AuthModuleFactory } from '@quiet-space/core-authentication/essentials';

// ❌ AVOID: Re-export chain (slower)
import { AuthModuleFactory } from '@quiet-space/core-auth-basic'; // → essentials
```

## 🎯 Migration Patterns

### **1. Legacy to Split Module Migration**

#### **Before (Legacy Monolithic)**

```typescript
// Old pattern: Import from main package
import { 
  AuthModuleFactory,
  JwtAuthProvider,
  UnifiedTOTPService,
  AuthRateLimiter 
} from '@quiet-space/core-authentication';

// Issues:
// - Large bundle size (includes everything)
// - No tree shaking
// - Slow load times
// - Memory waste
```

#### **After (Split Module Architecture)**

```typescript
// New pattern: Import from focused split modules
import { AuthModuleFactory } from '@quiet-space/core-auth-basic';
import { UnifiedTOTPService } from '@quiet-space/core-auth-mfa';
import { JwtAuthProvider } from '@quiet-space/core-auth-providers';
import { AuthRateLimiter } from '@quiet-space/core-auth-security';

// Benefits:
// - Smaller bundle sizes
// - Better tree shaking
// - Faster load times
// - Memory efficient
```

#### **Optimal Pattern (Direct Bundle Imports)**

```typescript
// Best pattern: Direct from optimized bundles
import { AuthModuleFactory } from '@quiet-space/core-authentication/essentials';
import { UnifiedTOTPService } from '@quiet-space/core-authentication/totp';
import { JwtAuthProvider } from '@quiet-space/core-authentication/jwt-provider';
import { AuthRateLimiter } from '@quiet-space/core-authentication/rate-limiter';

// Maximum benefits:
// - Zero re-export overhead
// - Perfect tree shaking
// - Minimal bundle sizes
// - Optimal performance
```

### **2. Progressive Migration Strategy**

#### **Phase 1: Critical Path Migration**

```typescript
// Step 1: Migrate core authentication
import { AuthModuleFactory } from '@quiet-space/core-authentication/essentials';

// Step 2: Migrate orchestration
import { AuthOrchestrator } from '@quiet-space/core-authentication/orchestrator';

// Step 3: Update authentication service
class AuthenticationService {
  private auth: AuthOrchestrator;

  constructor() {
    this.auth = AuthModuleFactory.createForEnvironment('production');
  }
}
```

#### **Phase 2: Feature-Specific Migration**

```typescript
// Step 4: Migrate MFA
import { UnifiedTOTPService } from '@quiet-space/core-authentication/totp';

// Step 5: Migrate providers
import { JwtAuthProvider } from '@quiet-space/core-authentication/jwt-provider';

// Step 6: Migrate security
import { AuthRateLimiter } from '@quiet-space/core-authentication/rate-limiter';
```

#### **Phase 3: Optimization Migration**

```typescript
// Step 7: Implement lazy loading
class LazyAuthenticationService {
  async getMFAService(): Promise<UnifiedTOTPService> {
    const { UnifiedTOTPService } = await import('@quiet-space/core-authentication/totp');
    return new UnifiedTOTPService();
  }
}

// Step 8: Add performance monitoring
const monitor = new BundlePerformanceMonitor();
monitor.trackBundleLoad('totp', loadTime);
```

## 📊 Bundle Size Analysis

### **Size Comparison**

| Architecture | Total Size | Load Time | Memory Usage | Tree Shaking |
|-------------|-------------|------------|---------------|---------------|
| **Legacy Monolithic** | ~15 kB | ~200ms | High | ❌ Poor |
| **Split Modules** | ~8 kB | ~120ms | Medium | ⚠️ Partial |
| **Direct Bundles** | ~2.5 kB | ~50ms | Low | ✅ Perfect |

### **Bundle Size Breakdown**

| Bundle | Size | Gzipped | Tree Shaking | Load Order |
|--------|-------|-----------|---------------|------------|
| **essentials** | 1.16 kB | 0.58 kB | ✅ Perfect | 1 (Critical) |
| **orchestrator** | 0.25 kB | 0.21 kB | ✅ Perfect | 2 (Critical) |
| **jwt-provider** | 0.65 kB | 0.40 kB | ✅ Perfect | 3 (High) |
| **totp** | 0.20 kB | 0.17 kB | ✅ Perfect | 4 (High) |
| **rate-limiter** | 0.30 kB | 0.23 kB | ✅ Perfect | 5 (High) |

## 🚀 Performance Optimization

### **1. Load Performance**

#### **Critical Path Loading**

```typescript
// Load critical bundles first
class CriticalPathLoader {
  async loadCriticalBundles(): Promise<void> {
    // Phase 1: Load essentials (always needed)
    const { AuthModuleFactory } = await import('@quiet-space/core-authentication/essentials');
    
    // Phase 2: Load orchestrator (always needed)
    const { AuthOrchestrator } = await import('@quiet-space/core-authentication/orchestrator');
    
    // Initialize core authentication
    const auth = await AuthModuleFactory.createForEnvironment('production');
    const orchestrator = new AuthOrchestrator(auth);
    
    return { auth, orchestrator };
  }
}
```

#### **Progressive Enhancement**

```typescript
// Load optional bundles on demand
class ProgressiveLoader {
  private loadedBundles = new Set<string>();

  async enhanceWithMFA(): Promise<void> {
    if (!this.loadedBundles.has('totp')) {
      const { UnifiedTOTPService } = await import('@quiet-space/core-authentication/totp');
      this.loadedBundles.add('totp');
      return new UnifiedTOTPService();
    }
  }

  async enhanceWithProviders(): Promise<void> {
    if (!this.loadedBundles.has('jwt-provider')) {
      const { JwtAuthProvider } = await import('@quiet-space/core-authentication/jwt-provider');
      this.loadedBundles.add('jwt-provider');
      return new JwtAuthProvider();
    }
  }
}
```

### **2. Memory Optimization**

#### **Bundle Lifecycle Management**

```typescript
class BundleLifecycleManager {
  private bundleRefs = new Map<string, number>();
  private bundleInstances = new Map<string, any>();

  async getBundle(bundleName: string): Promise<any> {
    // Increment reference count
    const currentRefs = this.bundleRefs.get(bundleName) || 0;
    this.bundleRefs.set(bundleName, currentRefs + 1);

    // Load if not cached
    if (!this.bundleInstances.has(bundleName)) {
      const bundle = await this.loadBundle(bundleName);
      this.bundleInstances.set(bundleName, bundle);
    }

    return this.bundleInstances.get(bundleName);
  }

  releaseBundle(bundleName: string): void {
    // Decrement reference count
    const currentRefs = this.bundleRefs.get(bundleName) || 0;
    const newRefs = currentRefs - 1;
    this.bundleRefs.set(bundleName, newRefs);

    // Cleanup if no more references
    if (newRefs <= 0) {
      this.bundleInstances.delete(bundleName);
      this.bundleRefs.delete(bundleName);
      this.clearBundleCache(bundleName);
    }
  }
}
```

## 🛠️ Development Guidelines

### **1. Split Module Development**

#### **Wrapper Module Structure**

```typescript
// Template for split modules
// packages/@quiet-space/core-auth-{feature}/src/index.ts

// 1. Import from optimized bundle
import { 
  // Core functionality from optimized bundle
  FeatureService,
  FeatureConfig,
  // Utilities from optimized bundle
  createFeatureConfig,
  validateFeature
} from '@quiet-space/core-authentication/{target-bundle}';

// 2. Re-export with module-specific naming
export {
  FeatureService,
  FeatureConfig,
  createFeatureConfig,
  validateFeature
};

// 3. Add module-specific version
export const AUTH_{FEATURE}_VERSION = '1.0.0';

// 4. Add module-specific utilities
export const create{Feature}Service = (config: FeatureConfig) => {
  return new FeatureService(config);
};
```

#### **Package Configuration**

```json
{
  "name": "@quiet-space/core-auth-{feature}",
  "version": "1.0.0",
  "description": "Focused {feature} authentication wrapper",
  "main": "dist/index.js",
  "module": "dist/index.es.js",
  "types": "dist/index.d.ts",
  "dependencies": {
    "@quiet-space/core-authentication": "workspace:*"
  },
  "peerDependencies": {
    "@quiet-space/core-authentication/{target-bundle}": "workspace:*"
  }
}
```

### **2. Bundle Dependency Management**

#### **Dependency Graph**

```mermaid
graph TD
    A[core-auth-basic] --> B[essentials]
    C[core-auth-mfa] --> D[totp]
    E[core-auth-providers] --> F[jwt-provider]
    G[core-auth-security] --> H[rate-limiter]
    
    B --> I[AuthModuleFactory]
    D --> J[UnifiedTOTPService]
    F --> K[JwtAuthProvider]
    H --> L[AuthRateLimiter]
```

#### **Circular Dependency Prevention**

```typescript
// ✅ GOOD: Unidirectional dependencies
// essentials bundle has no dependencies
// totp bundle depends only on essentials
// jwt-provider bundle depends only on essentials
// rate-limiter bundle depends only on essentials

// ❌ AVOID: Circular dependencies
// essentials → totp → essentials (creates cycle)
// jwt-provider → orchestrator → jwt-provider (creates cycle)
```

## 📈 Monitoring and Analytics

### **1. Bundle Usage Tracking**

#### **Import Tracking**

```typescript
class BundleUsageTracker {
  private static instance: BundleUsageTracker;
  private bundleUsage = new Map<string, number>();

  static getInstance(): BundleUsageTracker {
    if (!BundleUsageTracker.instance) {
      BundleUsageTracker.instance = new BundleUsageTracker();
    }
    return BundleUsageTracker.instance;
  }

  trackBundleUsage(bundleName: string): void {
    const currentUsage = this.bundleUsage.get(bundleName) || 0;
    this.bundleUsage.set(bundleName, currentUsage + 1);
    
    // Send usage analytics
    this.sendUsageAnalytics({
      bundle: bundleName,
      usageCount: currentUsage + 1,
      timestamp: Date.now()
    });
  }

  getUsageReport(): BundleUsageReport {
    return {
      totalBundles: this.bundleUsage.size,
      mostUsed: this.getMostUsedBundle(),
      usageDistribution: new Map(this.bundleUsage),
      totalUsage: Array.from(this.bundleUsage.values()).reduce((sum, count) => sum + count, 0)
    };
  }
}
```

#### **Performance Impact Analysis**

```typescript
class PerformanceImpactAnalyzer {
  analyzeBundleImpact(bundleName: string): BundleImpact {
    return {
      bundle: bundleName,
      size: this.getBundleSize(bundleName),
      loadTime: this.getAverageLoadTime(bundleName),
      memoryUsage: this.getMemoryUsage(bundleName),
      treeShakingEfficiency: this.getTreeShakingEfficiency(bundleName),
      recommendations: this.generateRecommendations(bundleName)
    };
  }

  private generateRecommendations(bundleName: string): string[] {
    const recommendations: string[] = [];
    const impact = this.analyzeBundleImpact(bundleName);

    if (impact.loadTime > 100) {
      recommendations.push('Consider lazy loading for non-critical usage');
    }

    if (impact.treeShakingEfficiency < 80) {
      recommendations.push('Review exports for better tree shaking');
    }

    if (impact.memoryUsage > 1000) {
      recommendations.push('Implement bundle unloading when not needed');
    }

    return recommendations;
  }
}
```

## 🔄 Migration Best Practices

### **1. Gradual Migration**

#### **Backward Compatibility Strategy**

```typescript
// Phase 1: Add new optimized imports alongside legacy
import { AuthModuleFactory } from '@quiet-space/core-authentication'; // Legacy
import { AuthModuleFactory as OptimizedAuthModuleFactory } from '@quiet-space/core-authentication/essentials'; // Optimized

// Phase 2: Gradually switch to optimized
const useOptimized = process.env.USE_OPTIMIZED_BUNDLES === 'true';
const AuthFactory = useOptimized ? OptimizedAuthModuleFactory : AuthModuleFactory;

// Phase 3: Remove legacy imports
import { AuthModuleFactory } from '@quiet-space/core-authentication/essentials'; // Only optimized
```

#### **Testing Strategy**

```typescript
// A/B testing for migration
class MigrationABTest {
  async testMigration(): Promise<TestResult> {
    // Test Group A: Legacy imports
    const legacyStart = performance.now();
    const legacyResult = await this.testLegacyImports();
    const legacyTime = performance.now() - legacyStart;

    // Test Group B: Optimized imports
    const optimizedStart = performance.now();
    const optimizedResult = await this.testOptimizedImports();
    const optimizedTime = performance.now() - optimizedStart;

    return {
      legacy: { time: legacyTime, result: legacyResult },
      optimized: { time: optimizedTime, result: optimizedResult },
      improvement: ((legacyTime - optimizedTime) / legacyTime) * 100
    };
  }
}
```

### **2. Rollback Strategy**

```typescript
// Safe rollback mechanism
class SafeMigration {
  private rollbackStack: MigrationState[] = [];

  async migrateWithRollback(migration: Migration): Promise<void> {
    // Save current state
    const currentState = this.captureCurrentState();
    this.rollbackStack.push(currentState);

    try {
      // Apply migration
      await migration.apply();
      
      // Verify migration
      const verification = await migration.verify();
      if (!verification.success) {
        throw new Error(verification.error);
      }
    } catch (error) {
      // Rollback on failure
      await this.rollback();
      throw error;
    }
  }

  async rollback(): Promise<void> {
    const previousState = this.rollbackStack.pop();
    if (previousState) {
      await this.restoreState(previousState);
    }
  }
}
```

## 🎯 Best Practices Summary

### **Split Module Development**

1. ✅ Use focused wrapper pattern
2. ✅ Import from optimized bundles
3. ✅ Maintain clear bundle boundaries
4. ✅ Avoid circular dependencies
5. ✅ Export module-specific versions
6. ✅ Add module-specific utilities

### **Migration Strategy**

1. ✅ Use gradual migration approach
2. ✅ Maintain backward compatibility
3. ✅ Implement A/B testing
4. ✅ Use safe rollback mechanisms
5. ✅ Monitor performance impact

### **Performance Optimization**

1. ✅ Load critical bundles first
2. ✅ Use progressive enhancement
3. ✅ Implement bundle lifecycle management
4. ✅ Track bundle usage patterns
5. ✅ Monitor performance impact

---

## 📚 Additional Resources

- [Core Authentication Development Guidelines](./CORE_AUTHENTICATION_DEVELOPMENT_GUIDELINES.md)
- [Bundle Optimization Guide](./BUNDLE_OPTIMIZATION_GUIDE.md)
- [Performance Testing Guide](./PERFORMANCE_TESTING.md)
- [API Reference](./API_REFERENCE.md)

---

*This guide should be updated as the split module architecture evolves to reflect current patterns and best practices.*
