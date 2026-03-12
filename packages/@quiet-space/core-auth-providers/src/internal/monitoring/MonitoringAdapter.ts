/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Monitoring Adapter Interface
 * 
 * Provides loose coupling with monitoring/analytics services.
 * Allows integration with various monitoring platforms without tight dependencies.
 */

export interface IMonitoringAdapter {
    /**
     * Track error occurrence
     */
    trackError(error: Error, context?: Record<string, any>): void;

    /**
     * Track performance metrics
     */
    trackPerformance(name: string, duration: number, context?: Record<string, any>): void;

    /**
     * Track user event
     */
    trackEvent(name: string, properties?: Record<string, any>): void;

    /**
     * Track custom metric
     */
    trackMetric(name: string, value: number, context?: Record<string, any>): void;
}

export interface MonitoringConfig {
    enabled: boolean;
    serviceName: string;
    version: string;
    environment: string;
    sampleRate?: number;
}

/**
 * Console Monitoring Adapter
 * 
 * Fallback adapter that logs to console when no monitoring service is available.
 */
export class ConsoleMonitoringAdapter implements IMonitoringAdapter {
    constructor(private config: MonitoringConfig) {}

    trackError(error: Error, context?: Record<string, any>): void {
        if (!this.config.enabled) return;
        
        console.error('[Monitoring Error]', {
            error: error.message,
            stack: error.stack,
            context,
            service: this.config.serviceName,
            timestamp: new Date().toISOString()
        });
    }

    trackPerformance(name: string, duration: number, context?: Record<string, any>): void {
        if (!this.config.enabled) return;
        
        console.info('[Monitoring Performance]', {
            name,
            duration,
            context,
            service: this.config.serviceName,
            timestamp: new Date().toISOString()
        });
    }

    trackEvent(name: string, properties?: Record<string, any>): void {
        if (!this.config.enabled) return;
        
        console.info('[Monitoring Event]', {
            name,
            properties,
            service: this.config.serviceName,
            timestamp: new Date().toISOString()
        });
    }

    trackMetric(name: string, value: number, context?: Record<string, any>): void {
        if (!this.config.enabled) return;
        
        console.info('[Monitoring Metric]', {
            name,
            value,
            context,
            service: this.config.serviceName,
            timestamp: new Date().toISOString()
        });
    }
}

/**
 * Null Monitoring Adapter
 * 
 * No-op adapter for when monitoring is disabled.
 */
export class NullMonitoringAdapter implements IMonitoringAdapter {
    trackError(): void {}
    trackPerformance(): void {}
    trackEvent(): void {}
    trackMetric(): void {}
}

/**
 * Monitoring Adapter Factory
 */
export class MonitoringAdapterFactory {
    private static instance: IMonitoringAdapter;

    static create(config: MonitoringConfig): IMonitoringAdapter {
        if (!config.enabled) {
            return new NullMonitoringAdapter();
        }

        // In a real implementation, this would detect and create appropriate adapters
        // For now, we'll use the console adapter as default
        return new ConsoleMonitoringAdapter(config);
    }

    static getInstance(): IMonitoringAdapter {
        if (!this.instance) {
            // Default configuration
            this.instance = this.create({
                enabled: true,
                serviceName: 'core-auth-providers',
                version: '1.0.0',
                environment: process.env.NODE_ENV || 'development'
            });
        }
        return this.instance;
    }

    static setInstance(adapter: IMonitoringAdapter): void {
        this.instance = adapter;
    }
}

/**
 * Enhanced Error Boundary with Monitoring Integration
 */
export class MonitoredErrorBoundary {
    private monitoring: IMonitoringAdapter;

    constructor(monitoring?: IMonitoringAdapter) {
        this.monitoring = monitoring || MonitoringAdapterFactory.getInstance();
    }

    /**
     * Track error with enhanced context
     */
    trackError(error: Error, context?: Record<string, any>): void {
        const enhancedContext = {
            ...context,
            errorType: error.constructor.name,
            timestamp: Date.now(),
            userAgent: typeof window !== 'undefined' ? window.navigator.userAgent : 'server'
        };

        this.monitoring.trackError(error, enhancedContext);
    }

    /**
     * Track lazy loading performance
     */
    trackLoadingPerformance(loaderName: string, startTime: number, success: boolean): void {
        const duration = Date.now() - startTime;
        
        this.monitoring.trackPerformance('lazy_loading', duration, {
            loaderName,
            success,
            category: success ? 'success' : 'failure'
        });

        // Track additional metrics
        this.monitoring.trackMetric('lazy_loading_duration', duration, {
            loaderName,
            success
        });

        if (!success) {
            this.monitoring.trackEvent('lazy_loading_failed', {
                loaderName,
                duration
            });
        }
    }

    /**
     * Track error boundary usage
     */
    trackErrorBoundaryUsage(loaderKey: string, errorType: string, recovered: boolean): void {
        this.monitoring.trackEvent('error_boundary_used', {
            loaderKey,
            errorType,
            recovered,
            timestamp: Date.now()
        });

        this.monitoring.trackMetric('error_boundary_recovery_rate', recovered ? 1 : 0, {
            loaderKey,
            errorType
        });
    }

    /**
     * Track fallback loader usage
     */
    trackFallbackUsage(loaderKey: string, primaryFailed: boolean, fallbackSucceeded: boolean): void {
        this.monitoring.trackEvent('fallback_loader_used', {
            loaderKey,
            primaryFailed,
            fallbackSucceeded,
            timestamp: Date.now()
        });

        this.monitoring.trackMetric('fallback_success_rate', fallbackSucceeded ? 1 : 0, {
            loaderKey
        });
    }
}
