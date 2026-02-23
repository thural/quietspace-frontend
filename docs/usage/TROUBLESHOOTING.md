# Troubleshooting Guide

This guide helps you diagnose and resolve common issues with the lazy loading system and error handling infrastructure.

## Table of Contents

1. [Common Issues](#common-issues)
2. [Debug Mode](#debug-mode)
3. [Performance Issues](#performance-issues)
4. [Build Issues](#build-issues)
5. [Monitoring Issues](#monitoring-issues)
6. [Error Patterns](#error-patterns)
7. [FAQ](#faq)

## Common Issues

### 1. Module Loading Failures

#### Problem: `Failed to load oauth-providers: Network error`

**Symptoms**:
- Console shows network error
- Lazy loading fails after timeout
- User sees loading state indefinitely

**Causes**:
- Network connectivity issues
- CORS configuration problems
- Module path incorrect
- Server not responding

**Solutions**:

```typescript
// 1. Increase timeout
await lazyLoadingErrorBoundary.executeWithBoundary(
    'oauth-providers',
    loader,
    { timeout: 30000, retryAttempts: 5 }
);

// 2. Check network connectivity
const checkNetwork = () => {
    return navigator.onLine && 
           fetch('/health-check').then(r => r.ok).catch(() => false);
};

// 3. Verify module path
console.log('Module path:', import.meta.resolve('@quiet-space/core-auth-providers/oauth'));

// 4. Add network error handler
lazyLoadingErrorBoundary.registerErrorHandler('oauth-providers', (error) => {
    if (error.message.includes('network')) {
        showNetworkErrorDialog();
    }
});
```

#### Problem: `Cannot find module '@quiet-space/core-auth-mfa'`

**Symptoms**:
- TypeScript compilation error
- Module not found during runtime
- Import resolution failure

**Causes**:
- Module not installed
- Incorrect module path
- TypeScript configuration issues
- Missing in package.json dependencies

**Solutions**:

```bash
# 1. Check if module exists
find packages -name "*auth-mfa*" -type d

# 2. Install missing dependencies
yarn install

# 3. Check package.json
cat packages/@quiet-space/core-lazy-loading/package.json | grep auth-mfa

# 4. Update TypeScript paths
# In tsconfig.json:
{
    "compilerOptions": {
        "paths": {
            "@quiet-space/core-auth-mfa": ["packages/@quiet-space/core-auth-mfa/src"]
        }
    }
}
```

### 2. Error Boundary Issues

#### Problem: Error boundary not catching errors

**Symptoms**:
- Errors bubble up to global error handler
- No error boundary logging
- Fallback loaders not triggered

**Causes**:
- Error boundary not properly instantiated
- Monitoring adapter not configured
- Error thrown outside error boundary scope

**Solutions**:

```typescript
// 1. Verify error boundary instantiation
const errorBoundary = new LazyLoadingErrorBoundary(
    MonitoringAdapterFactory.getInstance()
);

// 2. Check monitoring adapter
const adapter = MonitoringAdapterFactory.getInstance();
console.log('Monitoring adapter:', adapter);

// 3. Ensure errors are caught in correct scope
try {
    await errorBoundary.executeWithBoundary('test', loader);
} catch (error) {
    console.log('Error caught by boundary:', error);
}

// 4. Add debug logging
const debugBoundary = new LazyLoadingErrorBoundary(
    new ConsoleMonitoringAdapter({
        enabled: true,
        serviceName: 'debug-service',
        version: '1.0.0',
        environment: 'development'
    })
);
```

#### Problem: Fallback loaders not working

**Symptoms**:
- Primary loader fails but fallback not triggered
- Multiple error messages
- No recovery from errors

**Causes**:
- Fallback loader not registered
- Fallback loader also fails
- Incorrect fallback loader signature

**Solutions**:

```typescript
// 1. Register fallback loader correctly
errorBoundary.registerFallbackLoader('oauth-providers', async () => {
    console.log('Executing fallback loader');
    return await createBasicOAuthProviders();
});

// 2. Test fallback loader independently
const testFallback = async () => {
    try {
        const result = await createBasicOAuthProviders();
        console.log('Fallback works:', result);
        return result;
    } catch (error) {
        console.error('Fallback failed:', error);
        throw error;
    }
};

// 3. Add fallback error handling
errorBoundary.registerFallbackLoader('oauth-providers', async () => {
    try {
        return await createBasicOAuthProviders();
    } catch (fallbackError) {
        console.error('Even fallback failed:', fallbackError);
        // Return minimal implementation
        return { createOAuth: () => ({}) };
    }
});
```

### 3. Performance Issues

#### Problem: Slow loading times

**Symptoms**:
- Loading takes >10 seconds
- User sees spinner for long time
- Performance monitoring shows high duration

**Causes**:
- Large bundle sizes
- Network latency
- Complex module initialization
- Insufficient timeout values

**Solutions**:

```typescript
// 1. Optimize bundle size
// In package.json:
{
    "sideEffects": false,
    "exports": {
        "./oauth": {
            "import": "./dist/oauth.es.js",
            "require": "./dist/oauth.cjs.js"
        }
    }
}

// 2. Use priority-based loading
const loadCriticalFirst = async () => {
    // Load critical modules first
    await lazyLoadingErrorBoundary.executeWithBoundary(
        'oauth-providers',
        createLazyOAuthProviders(),
        { priority: 'critical', timeout: 5000 }
    );
    
    // Load secondary modules later
    setTimeout(() => {
        lazyLoadingErrorBoundary.executeWithBoundary(
            'social-providers',
            createLazySocialProviders(),
            { priority: 'low', timeout: 15000 }
        );
    }, 2000);
};

// 3. Implement preloading
const preloadModules = () => {
    if ('requestIdleCallback' in window) {
        requestIdleCallback(() => {
            lazyLoadingErrorBoundary.executeWithBoundary(
                'enterprise-providers',
                createLazyEnterpriseProviders(),
                { priority: 'low' }
            );
        });
    }
};
```

#### Problem: Memory leaks

**Symptoms**:
- Memory usage increases over time
- Performance degrades with repeated loading
- Browser becomes slow

**Causes**:
- Cached references not cleared
- Event listeners not removed
- Large objects retained in memory

**Solutions**:

```typescript
// 1. Clear caches when appropriate
class AuthManager {
    private cleanup = () => {
        // Clear error boundary caches
        this.errorBoundary.clearCache?.();
        
        // Clear monitoring data
        this.monitoringAdapter.clear?.();
        
        // Remove event listeners
        window.removeEventListener('online', this.handleOnline);
    };
    
    componentWillUnmount() {
        this.cleanup();
    }
}

// 2. Use weak references for caches
const weakCache = new WeakMap();

// 3. Implement periodic cleanup
const cleanupInterval = setInterval(() => {
    if (performance.memory?.usedJSHeapSize > 100 * 1024 * 1024) { // 100MB
        console.warn('High memory usage detected, triggering cleanup');
        this.cleanup();
    }
}, 30000); // Every 30 seconds
```

### 4. Build Issues

#### Problem: TypeScript compilation errors

**Symptoms**:
- `tsc` command fails
- Type inference errors
- Module resolution errors

**Causes**:
- TypeScript version mismatch
- Incorrect type annotations
- Missing type declarations

**Solutions**:

```bash
# 1. Check TypeScript version
npx tsc --version

# 2. Update TypeScript if needed
yarn add -D typescript@latest

# 3. Check tsconfig.json
cat tsconfig.json

# 4. Verify type declarations
find packages -name "*.d.ts" | head -10
```

```typescript
// 5. Add explicit type annotations
const loadModule = (): ImportResult<typeof import('./module')> => 
    import('./module');

// 6. Fix dynamic import types
export const loadAuthMFA = (): ImportResult<typeof import('@quiet-space/core-auth-mfa')> => 
    import('@quiet-space/core-auth-mfa');
```

#### Problem: Bundle size too large

**Symptoms**:
- Bundle >500KB
- Slow initial load
- Poor performance on slow networks

**Causes**:
- Unused code not tree-shaken
- Large dependencies bundled
- Missing sideEffects configuration

**Solutions**:

```bash
# 1. Analyze bundle composition
yarn bundle:analyze

# 2. Check what's being bundled
npx webpack-bundle-analyzer dist/main.js

# 3. Identify large dependencies
npx depcheck
```

```json
// 4. Optimize package.json
{
    "sideEffects": false,
    "exports": {
        ".": {
            "import": "./dist/index.es.js",
            "require": "./dist/index.cjs.js"
        },
        "./oauth": {
            "import": "./dist/oauth.es.js",
            "require": "./dist/oauth.cjs.js"
        }
    }
}
```

```typescript
// 5. Use tree-shaking friendly imports
// ❌ Avoid: Import entire package
import * as AuthProviders from '@quiet-space/core-auth-providers';

// ✅ Good: Import specific modules
import { LazyLoadingErrorBoundary } from '@quiet-space/core-auth-providers/lazy';
import { createLazyOAuthProviders } from '@quiet-space/core-auth-providers/oauth';
```

### 5. Monitoring Issues

#### Problem: No monitoring data

**Symptoms**:
- No error tracking in monitoring service
- Performance metrics not appearing
- Dashboard shows no data

**Causes**:
- Monitoring adapter not configured
- Network connectivity to monitoring service
- Incorrect configuration

**Solutions**:

```typescript
// 1. Verify monitoring adapter setup
const adapter = MonitoringAdapterFactory.getInstance();
console.log('Monitoring adapter:', adapter);

// 2. Test monitoring manually
const testAdapter = new ConsoleMonitoringAdapter({
    enabled: true,
    serviceName: 'test-service',
    version: '1.0.0',
    environment: 'development'
});

testAdapter.trackError(new Error('Test error'), { test: true });
testAdapter.trackPerformance('test-operation', 1000, { test: true });

// 3. Check configuration
const config = {
    enabled: process.env.MONITORING_ENABLED === 'true',
    serviceName: process.env.SERVICE_NAME || 'unknown',
    version: process.env.APP_VERSION || '1.0.0',
    environment: process.env.NODE_ENV || 'development'
};

console.log('Monitoring config:', config);

// 4. Test network connectivity
const testMonitoringConnection = async () => {
    try {
        const response = await fetch('https://monitoring-service.com/health');
        console.log('Monitoring service reachable:', response.ok);
    } catch (error) {
        console.error('Monitoring service unreachable:', error);
    }
};
```

## Debug Mode

### Enable Debug Logging

```typescript
// Enable debug mode
process.env.DEBUG = 'quiet-space:*';

// Or enable specific debug categories
process.env.DEBUG = 'quiet-space:error-boundary,quiet-space:monitoring';

// Enable verbose logging
process.env.VERBOSE = 'true';
```

### Debug Error Boundaries

```typescript
// Create debug error boundary
const debugBoundary = new LazyLoadingErrorBoundary(
    new ConsoleMonitoringAdapter({
        enabled: true,
        serviceName: 'debug-service',
        version: '1.0.0',
        environment: 'development'
    })
);

// Add debug logging to error handlers
debugBoundary.registerErrorHandler('oauth-providers', (error) => {
    console.group('🐛 Debug: OAuth Error Handler');
    console.log('Error:', error);
    console.log('Stack:', error.stack);
    console.log('Timestamp:', new Date().toISOString());
    console.log('User Agent:', navigator.userAgent);
    console.log('Online Status:', navigator.onLine);
    console.groupEnd();
});
```

### Performance Debugging

```typescript
// Add performance debugging
const debugPerformance = (loaderName: string) => {
    const start = performance.now();
    
    return async (loader: () => Promise<any>) => {
        console.log(`🚀 Starting ${loaderName} load`);
        
        try {
            const result = await loader();
            const duration = performance.now() - start;
            
            console.log(`✅ ${loaderName} loaded in ${duration.toFixed(2)}ms`);
            console.log(`📊 Memory usage: ${JSON.stringify(performance.memory)}`);
            
            return result;
        } catch (error) {
            const duration = performance.now() - start;
            
            console.error(`❌ ${loaderName} failed after ${duration.toFixed(2)}ms`);
            console.error('Error:', error);
            
            throw error;
        }
    };
};

// Usage
await lazyLoadingErrorBoundary.executeWithBoundary(
    'oauth-providers',
    debugPerformance('oauth-providers')(createLazyOAuthProviders)
);
```

## Error Patterns

### Network Errors

```typescript
// Pattern: Handle network errors with retry
const handleNetworkError = (error: Error) => {
    if (error.message.includes('network') || error.message.includes('fetch')) {
        return {
            type: 'network',
            message: 'Network connection issue',
            suggestions: [
                'Check internet connection',
                'Try again in a moment',
                'Switch to offline mode if available'
            ],
            retry: true
        };
    }
};
```

### Timeout Errors

```typescript
// Pattern: Handle timeout errors with increased timeout
const handleTimeoutError = (error: Error, currentTimeout: number) => {
    if (error.message.includes('timeout')) {
        const newTimeout = Math.min(currentTimeout * 2, 60000); // Max 60 seconds
        
        return {
            type: 'timeout',
            message: 'Request timed out',
            suggestions: [
                'Try again with increased timeout',
                'Check network speed',
                'Consider using offline mode'
            ],
            retry: true,
            newTimeout
        };
    }
};
```

### Authentication Errors

```typescript
// Pattern: Handle authentication errors with user guidance
const handleAuthError = (error: Error) => {
    if (error.message.includes('401') || error.message.includes('unauthorized')) {
        return {
            type: 'auth',
            message: 'Authentication failed',
            suggestions: [
                'Check your credentials',
                'Try logging in again',
                'Contact support if issue persists'
            ],
            retry: false,
            action: 'redirect_to_login'
        };
    }
};
```

## FAQ

### Q: How do I know if the error boundary is working?

**A**: Check the console for error boundary logs:

```typescript
// Add this to test
const testBoundary = async () => {
    try {
        await lazyLoadingErrorBoundary.executeWithBoundary(
            'test',
            () => Promise.reject(new Error('Test error'))
        );
    } catch (error) {
        console.log('Error boundary working:', error instanceof LazyLoadingError);
    }
};
```

### Q: Why are my fallback loaders not being called?

**A**: Common reasons:

1. Fallback loader not registered
2. Fallback loader signature is incorrect
3. Fallback loader is also failing

```typescript
// Check registration
console.log('Registered fallbacks:', 
    Array.from(errorBoundary['fallbackLoaders'].keys())
);

// Test fallback independently
const testFallback = async () => {
    try {
        const fallback = errorBoundary['fallbackLoaders'].get('oauth-providers');
        if (fallback) {
            const result = await fallback();
            console.log('Fallback works:', result);
        }
    } catch (error) {
        console.error('Fallback failed:', error);
    }
};
```

### Q: How do I optimize bundle size?

**A**: Follow these steps:

1. Add `"sideEffects": false` to package.json
2. Use tree-shaking friendly imports
3. Analyze bundle with `yarn bundle:analyze`
4. Remove unused dependencies

```typescript
// ❌ Avoid: Import entire package
import * as Auth from '@quiet-space/core-auth-providers';

// ✅ Good: Import specific modules
import { LazyLoadingErrorBoundary } from '@quiet-space/core-auth-providers/lazy';
```

### Q: Why is monitoring not working?

**A**: Check these:

1. Monitoring adapter is configured
2. Network connectivity to monitoring service
3. Environment variables are set

```typescript
// Debug monitoring
const debugMonitoring = () => {
    const adapter = MonitoringAdapterFactory.getInstance();
    console.log('Adapter type:', adapter.constructor.name);
    
    // Test tracking
    adapter.trackError(new Error('Test'), { debug: true });
    adapter.trackPerformance('test', 100, { debug: true });
};
```

### Q: How do I handle TypeScript errors with dynamic imports?

**A**: Use explicit type annotations:

```typescript
type ImportResult<T = any> = Promise<T>;

export const loadModule = (): ImportResult<typeof import('./module')> => 
    import('./module');
```

### Q: What should I do if the build fails?

**A**: Follow these steps:

1. Check for TypeScript errors
2. Verify all dependencies are installed
3. Check for circular dependencies
4. Clean and rebuild

```bash
# Clean build
rm -rf dist node_modules/.cache
yarn install
yarn build:core
```

## Getting Help

If you're still stuck:

1. **Enable debug mode**: `process.env.DEBUG = 'quiet-space:*'`
2. **Check console logs**: Look for error messages and warnings
3. **Review this guide**: Look for similar issues
4. **Create minimal reproduction**: Isolate the problem
5. **Contact the team**: Provide debug logs and reproduction steps

```typescript
// Create debug report
const createDebugReport = () => {
    return {
        userAgent: navigator.userAgent,
        timestamp: new Date().toISOString(),
        memory: performance.memory,
        errors: console.errors || [],
        monitoring: MonitoringAdapterFactory.getInstance().constructor.name,
        environment: process.env.NODE_ENV
    };
};
```

---

Happy debugging! 🐛
