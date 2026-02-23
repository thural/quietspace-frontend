# API Reference

Complete API documentation for the enhanced lazy loading system and error handling infrastructure.

## Table of Contents

1. [Error Boundaries](#error-boundaries)
2. [Monitoring System](#monitoring-system)
3. [Lazy Loading](#lazy-loading)
4. [React Hooks](#react-hooks)
5. [Types and Interfaces](#types-and-interfaces)
6. [Utilities](#utilities)

## Error Boundaries

### LazyLoadingErrorBoundary

Main error boundary class for lazy loading operations.

#### Constructor

```typescript
constructor(monitoring?: IMonitoringAdapter)
```

**Parameters**:
- `monitoring` (optional): Monitoring adapter instance

**Example**:
```typescript
const errorBoundary = new LazyLoadingErrorBoundary(
    MonitoringAdapterFactory.getInstance()
);
```

#### Methods

##### registerErrorHandler()

Registers error handler for specific loader.

```typescript
registerErrorHandler(loaderKey: string, handler: (error: Error) => void): void
```

**Parameters**:
- `loaderKey`: Unique identifier for the loader
- `handler`: Error handling function

**Example**:
```typescript
errorBoundary.registerErrorHandler('oauth-providers', (error) => {
    console.error('OAuth loading failed:', error);
    sendToMonitoring(error);
});
```

##### registerFallbackLoader()

Registers fallback loader for specific loader.

```typescript
registerFallbackLoader(loaderKey: string, fallbackLoader: () => Promise<any>): void
```

**Parameters**:
- `loaderKey`: Unique identifier for the loader
- `fallbackLoader`: Fallback loader function

**Example**:
```typescript
errorBoundary.registerFallbackLoader('oauth-providers', async () => {
    return await createBasicOAuthProviders();
});
```

##### executeWithBoundary()

Executes loader with error boundary protection.

```typescript
executeWithBoundary<T>(
    loaderKey: string,
    loader: () => Promise<T>,
    context?: { timeout?: number; retryAttempts?: number; priority?: string }
): Promise<T>
```

**Parameters**:
- `loaderKey`: Unique identifier for the loader
- `loader`: Primary loader function
- `context`: Optional context for timeout, retry, and priority

**Returns**: Promise with loader result

**Throws**: `LazyLoadingError` Enhanced error with context and suggestions

**Example**:
```typescript
try {
    const result = await errorBoundary.executeWithBoundary(
        'oauth-providers',
        createLazyOAuthProviders(),
        { timeout: 15000, retryAttempts: 5, priority: 'high' }
    );
    return result;
} catch (error) {
    if (error instanceof LazyLoadingError) {
        console.log('Suggestions:', error.suggestions);
    }
}
```

### LazyLoadingError

Enhanced error class with context and suggestions.

#### Constructor

```typescript
constructor(message: string, originalError: Error, context: {
    loaderKey: string;
    context?: any;
    suggestions: string[];
    timestamp: number;
})
```

#### Properties

- `message`: Error message
- `originalError`: Original error that triggered this error
- `loaderKey`: Loader identifier
- `context`: Error context object
- `suggestions`: Array of actionable suggestions
- `timestamp`: Error timestamp

#### Methods

##### getSuggestions()

Gets user-friendly error suggestions.

```typescript
getSuggestions(): string[]
```

##### getContext()

Gets error context information.

```typescript
getContext(): any
```

##### getOriginalError()

Gets original error that caused this error.

```typescript
getOriginalError(): Error
```

## Monitoring System

### IMonitoringAdapter

Interface for monitoring adapters.

#### Methods

##### trackError()

Track error occurrence.

```typescript
trackError(error: Error, context?: Record<string, any>): void
```

##### trackPerformance()

Track performance metrics.

```typescript
trackPerformance(name: string, duration: number, context?: Record<string, any>): void
```

##### trackEvent()

Track user event.

```typescript
trackEvent(name: string, properties?: Record<string, any>): void
```

##### trackMetric()

Track custom metric.

```typescript
trackMetric(name: string, value: number, context?: Record<string, any>): void
```

### MonitoringAdapterFactory

Factory for creating monitoring adapters.

#### Static Methods

##### create()

Creates monitoring adapter based on configuration.

```typescript
static create(config: MonitoringConfig): IMonitoringAdapter
```

##### getInstance()

Gets singleton monitoring adapter instance.

```typescript
static getInstance(): IMonitoringAdapter
```

##### setInstance()

Sets custom monitoring adapter instance.

```typescript
static setInstance(adapter: IMonitoringAdapter): void
```

### ConsoleMonitoringAdapter

Console-based monitoring adapter for development.

#### Constructor

```typescript
constructor(config: MonitoringConfig)
```

**Parameters**:
- `config`: Monitoring configuration

### MonitoringConfig

Configuration for monitoring adapters.

#### Properties

```typescript
interface MonitoringConfig {
    enabled: boolean;
    serviceName: string;
    version: string;
    environment: string;
    sampleRate?: number;
}
```

### MonitoredErrorBoundary

Enhanced error boundary with monitoring integration.

#### Constructor

```typescript
constructor(monitoring?: IMonitoringAdapter)
```

#### Methods

##### trackError()

Track error with enhanced context.

```typescript
trackError(error: Error, context?: Record<string, any>): void
```

##### trackLoadingPerformance()

Track lazy loading performance.

```typescript
trackLoadingPerformance(loaderName: string, startTime: number, success: boolean): void
```

##### trackErrorBoundaryUsage()

Track error boundary usage.

```typescript
trackErrorBoundaryUsage(loaderKey: string, errorType: string, recovered: boolean): void
```

##### trackFallbackUsage()

Track fallback loader usage.

```typescript
trackFallbackUsage(loaderKey: string, primaryFailed: boolean, fallbackSucceeded: boolean): void
```

## Lazy Loading

### Lazy Loading Functions

#### createLazyOAuthProviders()

Creates lazy OAuth providers loader.

```typescript
createLazyOAuthProviders(options?: LazyLoadOptions): () => Promise<typeof import('../oauth')>
```

**Parameters**:
- `options`: Loading options (timeout, retryAttempts, priority)

**Returns**: Lazy loader function

#### createLazySocialProviders()

Creates lazy social providers loader.

```typescript
createLazySocialProviders(options?: LazyLoadOptions): () => Promise<typeof import('../social')>
```

#### createLazyEnterpriseProviders()

Creates lazy enterprise providers loader.

```typescript
createLazyEnterpriseProviders(options?: LazyLoadOptions): () => Promise<typeof import('../enterprise')>
```

### LazyLoadOptions

Options for lazy loading.

```typescript
interface LazyLoadOptions {
    timeout?: number;
    retryAttempts?: number;
    cache?: boolean;
    priority?: 'critical' | 'high' | 'medium' | 'low';
}
```

### loadWithRetry()

Utility function for loading with retry logic.

```typescript
loadWithRetry<T>(
    loader: () => Promise<T>,
    options: { timeout?: number; retryAttempts?: number; priority?: string }
): Promise<T>
```

## React Hooks

### useLazyProviderLoader

Hook for lazy loading providers with error handling.

```typescript
useLazyProviderLoader<T>(
    loaderKey: string,
    loader: () => Promise<T>,
    options?: LazyLoadOptions
): {
    data: T | null;
    loading: boolean;
    error: Error | null;
    reload: () => void;
}
```

**Parameters**:
- `loaderKey`: Unique identifier for the loader
- `loader`: Loader function
- `options`: Loading options

**Returns**: Loading state and controls

**Example**:
```typescript
function AuthComponent() {
    const { data: providers, loading, error, reload } = useLazyProviderLoader(
        'oauth-providers',
        createLazyOAuthProviders(),
        { timeout: 15000, retryAttempts: 3, priority: 'high' }
    );

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;
    
    return <AuthProvider providers={providers} />;
}
```

### useLazySecurityLoader

Hook for lazy loading security modules.

```typescript
useLazySecurityLoader<T>(
    loaderKey: string,
    loader: () => Promise<T>,
    options?: { timeout?: number; retryAttempts?: number; securityPriority?: string }
): {
    data: T | null;
    loading: boolean;
    error: Error | null;
    reload: () => void;
}
```

## Types and Interfaces

### LazyLoadResult

Result interface for lazy loading operations.

```typescript
interface LazyLoadResult<T> {
    loading: boolean;
    error: string | null;
    data: T | null;
    progress: number;
}
```

### ImportResult

Type helper for dynamic imports.

```typescript
type ImportResult<T = any> = Promise<T>
```

### Priority Levels

```typescript
type Priority = 'critical' | 'high' | 'medium' | 'low';
```

## Utilities

### BundleUsagePatterns

Bundle usage patterns and best practices.

#### Properties

```typescript
export const BundleUsagePatterns = {
    recommendedLoadingSequence: string[],
    timeoutConfigurations: Record<string, LazyLoadOptions>,
    errorHandlingStrategies: {
        registerCustomHandlers: () => void;
        setupFallbackLoaders: () => void;
    }
};
```

#### Usage

```typescript
// Get recommended loading sequence
const sequence = BundleUsagePatterns.recommendedLoadingSequence;

// Setup error handling strategies
BundleUsagePatterns.errorHandlingStrategies.registerCustomHandlers();
BundleUsagePatterns.errorHandlingStrategies.setupFallbackLoaders();
```

### SecurityMonitor

Security monitoring utilities.

#### Methods

##### monitorLoadingPerformance()

Monitor loading performance for security modules.

```typescript
monitorLoadingPerformance(loaderName: string, startTime: number): {
    loadTime: number;
    performance: 'excellent' | 'good' | 'poor';
}
```

##### trackUsage()

Track security module usage.

```typescript
trackUsage(moduleName: string, operation: string): {
    module: string;
    operation: string;
    timestamp: number;
}
```

## Global Instances

### lazyLoadingErrorBoundary

Global error boundary instance for immediate use.

```typescript
export const lazyLoadingErrorBoundary = new LazyLoadingErrorBoundary(
    MonitoringAdapterFactory.getInstance()
);
```

### securityLoadingErrorBoundary

Global security error boundary instance.

```typescript
export const securityLoadingErrorBoundary = new SecurityLoadingErrorBoundary();
```

## Configuration Examples

### Basic Setup

```typescript
import { 
    LazyLoadingErrorBoundary, 
    MonitoringAdapterFactory,
    createLazyOAuthProviders 
} from '@quiet-space/core-auth-providers';

// Setup monitoring
const monitoring = MonitoringAdapterFactory.create({
    enabled: true,
    serviceName: 'my-app',
    version: '1.0.0',
    environment: 'production'
});

// Create error boundary
const errorBoundary = new LazyLoadingErrorBoundary(monitoring);

// Register error handlers
errorBoundary.registerErrorHandler('oauth-providers', (error) => {
    console.error('OAuth failed:', error);
});

// Register fallback loader
errorBoundary.registerFallbackLoader('oauth-providers', async () => {
    return await createBasicOAuthProviders();
});
```

### Advanced Setup

```typescript
import { 
    LazyLoadingErrorBoundary,
    MonitoringAdapterFactory,
    MonitoredErrorBoundary,
    createLazyOAuthProviders,
    createLazySocialProviders
} from '@quiet-space/core-auth-providers';

class AuthManager {
    private errorBoundary: LazyLoadingErrorBoundary;
    private monitoredBoundary: MonitoredErrorBoundary;

    constructor() {
        // Setup monitoring
        const monitoring = MonitoringAdapterFactory.create({
            enabled: true,
            serviceName: 'auth-service',
            version: '2.0.0',
            environment: process.env.NODE_ENV || 'development',
            sampleRate: 1.0
        });

        this.errorBoundary = new LazyLoadingErrorBoundary(monitoring);
        this.monitoredBoundary = new MonitoredErrorBoundary(monitoring);

        this.setupErrorHandlers();
        this.setupFallbackLoaders();
    }

    private setupErrorHandlers() {
        this.errorBoundary.registerErrorHandler('oauth-providers', (error) => {
            this.monitoredBoundary.trackError(error, {
                component: 'AuthManager',
                loader: 'oauth-providers'
            });
        });

        this.errorBoundary.registerErrorHandler('social-providers', (error) => {
            this.monitoredBoundary.trackError(error, {
                component: 'AuthManager',
                loader: 'social-providers'
            });
        });
    }

    private setupFallbackLoaders() {
        this.errorBoundary.registerFallbackLoader('oauth-providers', async () => {
            this.monitoredBoundary.trackFallbackUsage('oauth-providers', true, false);
            
            try {
                const result = await createBasicOAuthProviders();
                this.monitoredBoundary.trackFallbackUsage('oauth-providers', true, true);
                return result;
            } catch (fallbackError) {
                this.monitoredBoundary.trackFallbackUsage('oauth-providers', true, false);
                throw fallbackError;
            }
        });
    }

    async loadOAuthProviders() {
        const startTime = Date.now();
        
        try {
            const result = await this.errorBoundary.executeWithBoundary(
                'oauth-providers',
                createLazyOAuthProviders(),
                { timeout: 15000, retryAttempts: 5, priority: 'critical' }
            );
            
            this.monitoredBoundary.trackLoadingPerformance('oauth-providers', startTime, true);
            return result;
        } catch (error) {
            this.monitoredBoundary.trackLoadingPerformance('oauth-providers', startTime, false);
            throw error;
        }
    }

    async loadSocialProviders() {
        const startTime = Date.now();
        
        try {
            const result = await this.errorBoundary.executeWithBoundary(
                'social-providers',
                createLazySocialProviders(),
                { timeout: 10000, retryAttempts: 3, priority: 'medium' }
            );
            
            this.monitoredBoundary.trackLoadingPerformance('social-providers', startTime, true);
            return result;
        } catch (error) {
            this.monitoredBoundary.trackLoadingPerformance('social-providers', startTime, false);
            throw error;
        }
    }
}
```

## Error Codes

### Common Error Types

| Error Type | Description | Suggested Action |
|------------|-------------|------------------|
| `NetworkError` | Network connectivity issues | Check connection, retry |
| `TimeoutError` | Request timeout | Increase timeout, check network |
| `ModuleNotFoundError` | Module not found | Check module path, install dependencies |
| `AuthenticationError` | Authentication failed | Check credentials, re-authenticate |
| `AuthorizationError` | Insufficient permissions | Check permissions, contact admin |
| `ValidationError` | Input validation failed | Check input format, required fields |
| `ServerError` | Server-side error | Check server status, contact support |

### Error Context Properties

```typescript
interface ErrorContext {
    loaderKey: string;
    timestamp: number;
    userAgent?: string;
    onlineStatus?: boolean;
    memoryUsage?: number;
    retryCount?: number;
    lastSuccessTime?: number;
}
```

## Performance Metrics

### Tracked Metrics

The system automatically tracks these metrics:

- **Loading Duration**: Time taken to load modules
- **Success Rate**: Percentage of successful loads
- **Error Rate**: Percentage of failed loads
- **Fallback Usage**: Frequency of fallback loader usage
- **Recovery Rate**: Success rate of error recovery
- **Retry Count**: Number of retry attempts

### Custom Metrics

```typescript
// Track custom metrics
const monitoredBoundary = new MonitoredErrorBoundary();

// Track custom event
monitoredBoundary.trackEvent('user_action', {
    action: 'login_attempt',
    provider: 'oauth',
    timestamp: Date.now()
});

// Track custom metric
monitoredBoundary.trackMetric('login_success_rate', 0.95, {
    provider: 'oauth',
    timeframe: '24h'
});
```

---

For more examples and tutorials, see the [Examples Guide](./EXAMPLES.md).
