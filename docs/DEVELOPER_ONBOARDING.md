# Developer Onboarding Guide

Welcome to the QuietSpace monorepo! This guide will help you get up and running quickly with our advanced lazy loading system and error handling infrastructure.

## Table of Contents

1. [Quick Start](#quick-start)
2. [Development Setup](#development-setup)
3. [Architecture Overview](#architecture-overview)
4. [Lazy Loading System](#lazy-loading-system)
5. [Error Handling](#error-handling)
6. [Monitoring & Analytics](#monitoring--analytics)
7. [Best Practices](#best-practices)
8. [Troubleshooting](#troubleshooting)

## Quick Start

### Prerequisites

- Node.js >= 18.0.0
- Yarn >= 1.22.0
- Git

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd QuietSpace-Frontend

# Install dependencies
yarn install

# Build all packages
yarn build:core

# Start development
yarn dev
```

## Development Setup

### Environment Configuration

Create a `.env.local` file in the root directory:

```env
NODE_ENV=development
LOG_LEVEL=debug
MONITORING_ENABLED=true
```

### Development Scripts

```bash
# Build all core packages
yarn build:core

# Run tests
yarn core:test

# Type checking
yarn core:type-check

# Linting
yarn core:lint

# Bundle analysis
yarn bundle:analyze
```

## Architecture Overview

### Monorepo Structure

```
QuietSpace-Frontend/
├── packages/@quiet-space/
│   ├── core-auth-providers/     # Authentication providers
│   ├── core-auth-security/      # Security features
│   ├── core-network/           # Network utilities
│   ├── core-data-service/      # Data management
│   └── core-lazy-loading/      # Lazy loading orchestration
├── packages/main-app/          # Main application
├── packages/ui-library/        # UI components
└── tools/                      # Build tools and utilities
```

### Key Concepts

- **Lazy Loading**: On-demand module loading with error boundaries
- **Error Boundaries**: Comprehensive error handling with fallback mechanisms
- **Monitoring**: Loose coupling with analytics services
- **Bundle Optimization**: Tree shaking and size optimization

## Lazy Loading System

### Basic Usage

```typescript
import { lazyLoadingErrorBoundary } from '@quiet-space/core-auth-providers';

// Load OAuth providers with error boundary protection
const result = await lazyLoadingErrorBoundary.executeWithBoundary(
    'oauth-providers',
    createLazyOAuthProviders(),
    { timeout: 15000, retryAttempts: 5, priority: 'high' }
);
```

### Advanced Configuration

```typescript
import { LazyLoadingErrorBoundary, MonitoringAdapterFactory } from '@quiet-space/core-auth-providers';

// Create custom error boundary with monitoring
const customBoundary = new LazyLoadingErrorBoundary(
    MonitoringAdapterFactory.getInstance()
);

// Register error handlers
customBoundary.registerErrorHandler('oauth-providers', (error) => {
    console.error('OAuth loading failed:', error);
    // Send to monitoring service
});

// Register fallback loaders
customBoundary.registerFallbackLoader('oauth-providers', async () => {
    // Fallback implementation
    return await createBasicOAuthProviders();
});
```

### React Integration

```typescript
import { useLazyProviderLoader } from '@quiet-space/core-auth-providers';

function AuthComponent() {
    const { providers, loading, error, reload } = useLazyProviderLoader(
        'oauth-providers',
        createLazyOAuthProviders(),
        { timeout: 10000, retryAttempts: 3, priority: 'high' }
    );

    if (loading) return <div>Loading providers...</div>;
    if (error) return <div>Error: {error.message}</div>;

    return <div>{/* Render providers */}</div>;
}
```

## Error Handling

### Error Boundary Pattern

Our error boundaries provide comprehensive error handling with:

- **Contextual Error Messages**: Detailed error information with suggestions
- **Fallback Mechanisms**: Automatic fallback to alternative implementations
- **Performance Tracking**: Monitoring of error recovery performance
- **User-Friendly Suggestions**: Actionable error resolution steps

### Error Types

```typescript
// Lazy loading errors with context
try {
    await lazyLoadingErrorBoundary.executeWithBoundary('oauth-providers', loader);
} catch (error) {
    if (error instanceof LazyLoadingError) {
        console.log('Error suggestions:', error.suggestions);
        console.log('Error context:', error.context);
        console.log('Loader key:', error.loaderKey);
        console.log('Timestamp:', error.timestamp);
    }
}
```

### Custom Error Handlers

```typescript
// Register custom error handler
lazyLoadingErrorBoundary.registerErrorHandler('oauth-providers', (error) => {
    // Send to error monitoring service
    errorReporting.captureException(error, {
        tags: {
            component: 'auth-providers',
            loader: 'oauth'
        }
    });
    
    // Show user notification
    showNotification({
        type: 'error',
        message: 'OAuth providers failed to load',
        actions: ['Retry', 'Use Basic Auth']
    });
});
```

## Monitoring & Analytics

### Monitoring Integration

```typescript
import { MonitoringAdapterFactory, ConsoleMonitoringAdapter } from '@quiet-space/core-auth-providers';

// Create custom monitoring adapter
const customAdapter = new ConsoleMonitoringAdapter({
    enabled: true,
    serviceName: 'my-app',
    version: '1.0.0',
    environment: 'production'
});

// Set custom adapter
MonitoringAdapterFactory.setInstance(customAdapter);
```

### Performance Tracking

The system automatically tracks:

- **Loading Performance**: Duration and success rates
- **Error Recovery**: Fallback usage and recovery rates
- **Error Patterns**: Common error types and frequencies
- **User Experience**: Loading states and error impacts

### Custom Metrics

```typescript
import { MonitoredErrorBoundary } from '@quiet-space/core-auth-providers';

const monitoredBoundary = new MonitoredErrorBoundary();

// Track custom events
monitoredBoundary.trackEvent('user_action', {
    action: 'login_attempt',
    provider: 'oauth'
});

// Track custom metrics
monitoredBoundary.trackMetric('login_success_rate', 0.95, {
    provider: 'oauth',
    timeframe: '24h'
});
```

## Best Practices

### 1. Lazy Loading Strategy

```typescript
// ✅ Good: Prioritize critical modules
const criticalLoaders = [
    ['oauth-providers', createLazyOAuthProviders(), { priority: 'critical' }],
    ['social-providers', createLazySocialProviders(), { priority: 'high' }],
    ['enterprise-providers', createLazyEnterpriseProviders(), { priority: 'medium' }]
];

// ❌ Avoid: Loading everything at once
const allLoaders = [
    ['oauth-providers', createLazyOAuthProviders()],
    ['social-providers', createLazySocialProviders()],
    ['enterprise-providers', createLazyEnterpriseProviders()]
];
```

### 2. Error Handling

```typescript
// ✅ Good: Comprehensive error handling
try {
    const result = await lazyLoadingErrorBoundary.executeWithBoundary(
        'oauth-providers',
        loader,
        { timeout: 15000, retryAttempts: 3 }
    );
    return result;
} catch (error) {
    if (error instanceof LazyLoadingError) {
        // Log error with context
        logger.error('OAuth loading failed', {
            suggestions: error.suggestions,
            context: error.context
        });
        
        // Show user-friendly message
        showErrorToast('OAuth providers unavailable. Using basic authentication.');
        
        // Fallback to basic auth
        return await loadBasicAuth();
    }
}

// ❌ Avoid: Silent failures
try {
    return await loader();
} catch (error) {
    // Error is lost
    return null;
}
```

### 3. Performance Optimization

```typescript
// ✅ Good: Bundle optimization
import { createLazyOAuthProviders } from '@quiet-space/core-auth-providers/oauth';
// Instead of importing the entire package

// ✅ Good: Tree shaking
export { LazyLoadingErrorBoundary } from '@quiet-space/core-auth-providers/lazy';
// Import only what you need

// ✅ Good: Preloading strategy
useEffect(() => {
    // Preload critical modules on app start
    lazyLoadingErrorBoundary.executeWithBoundary(
        'oauth-providers',
        createLazyOAuthProviders(),
        { priority: 'critical' }
    );
}, []);
```

## Troubleshooting

### Common Issues

#### 1. Module Loading Failures

**Problem**: `Failed to load oauth-providers: Network error`

**Solutions**:
- Check network connectivity
- Verify module paths in configuration
- Increase timeout values
- Check CORS configuration

```typescript
// Increase timeout for slow networks
await lazyLoadingErrorBoundary.executeWithBoundary(
    'oauth-providers',
    loader,
    { timeout: 30000, retryAttempts: 5 }
);
```

#### 2. Bundle Size Issues

**Problem**: Bundle size too large

**Solutions**:
- Use tree shaking with `sideEffects: false`
- Import specific modules instead of entire packages
- Enable bundle analysis

```bash
# Analyze bundle composition
yarn bundle:analyze
```

#### 3. TypeScript Errors

**Problem**: Type inference errors for dynamic imports

**Solutions**:
- Add explicit type annotations
- Use `ImportResult<T>` helper type
- Check module declarations

```typescript
// ✅ Good: Explicit types
const loadModule = (): ImportResult<typeof import('./module')> => 
    import('./module');
```

#### 4. Monitoring Not Working

**Problem**: No monitoring data appearing

**Solutions**:
- Check monitoring adapter configuration
- Verify monitoring service is enabled
- Check network connectivity to monitoring service

```typescript
// Debug monitoring
const adapter = MonitoringAdapterFactory.getInstance();
console.log('Monitoring adapter:', adapter);
```

### Debug Mode

Enable debug logging:

```typescript
// Enable debug mode
process.env.DEBUG = 'quiet-space:*';

// Or use console monitoring adapter
const debugAdapter = new ConsoleMonitoringAdapter({
    enabled: true,
    serviceName: 'debug-app',
    version: '1.0.0',
    environment: 'development'
});

MonitoringAdapterFactory.setInstance(debugAdapter);
```

### Getting Help

1. **Check Documentation**: Review this guide and API documentation
2. **Search Issues**: Look for similar problems in the issue tracker
3. **Debug Mode**: Enable debug logging to get detailed information
4. **Community**: Ask questions in the developer community

## Development Workflow

### 1. Feature Development

```bash
# Create feature branch
git checkout -b feature/new-auth-provider

# Make changes
# ...

# Test changes
yarn core:test
yarn core:type-check
yarn core:lint

# Build and test
yarn build:core

# Commit changes
git commit -m "feat: add new auth provider"

# Push and create PR
git push origin feature/new-auth-provider
```

### 2. Performance Testing

```bash
# Build with optimization
yarn build:core

# Analyze bundle size
yarn bundle:analyze

# Run performance tests
yarn test:performance
```

### 3. Error Handling Testing

```typescript
// Test error boundaries
describe('Error Boundary', () => {
    it('should handle loading failures', async () => {
        const mockLoader = () => Promise.reject(new Error('Test error'));
        
        await expect(
            lazyLoadingErrorBoundary.executeWithBoundary('test', mockLoader)
        ).rejects.toThrow(LazyLoadingError);
    });
});
```

## Resources

- [API Reference](./API_REFERENCE.md)
- [Migration Guide](./MIGRATION_GUIDE.md)
- [Troubleshooting Guide](./TROUBLESHOOTING.md)
- [Best Practices](./BEST_PRACTICES.md)
- [Examples and Tutorials](./EXAMPLES.md)

---

Happy coding! 🚀
