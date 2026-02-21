/**
 * Application Container Configuration
 * 
 * Sets up the main DI container with all contract bindings and application services.
 * Provides environment-based provider selection and service registration.
 */

import { Container, createContainer, createContractBinder, TYPES } from '@quiet-space/core-dependency-injection';
import { CONTRACT_SYMBOLS } from '@quiet-space/core-contracts';

// Import adapters for existing implementations
import { ContractLoggerAdapter, createContractLoggerAdapter } from '@quiet-space/core-logging';
import { ContractCacheAdapter, createContractCacheAdapter } from '@quiet-space/core-caching';

// Import contract-based factories
import { createContractBasedApiClient } from '@quiet-space/core-network';
import { createContractBasedWebSocketService } from '@quiet-space/core-websocket';

/**
 * Application container configuration
 */
export interface ApplicationContainerConfig {
  /** Environment (development, production, test) */
  environment?: 'development' | 'production' | 'test';
  /** Enable fallback implementations */
  enableFallbacks?: boolean;
  /** Custom implementation overrides */
  overrides?: Record<string, any>;
  /** Feature flags */
  features?: {
    enableWebSocket?: boolean;
    enableCaching?: boolean;
    enableMetrics?: boolean;
  };
}

/**
 * Creates and configures the main application DI container
 */
export function createApplicationContainer(config: ApplicationContainerConfig = {}): Container {
  const container = createContainer();
  
  // Create contract binder
  const contractBinder = createContractBinder(container, {
    environment: config.environment || 'development',
    enableFallbacks: config.enableFallbacks ?? true,
    overrides: config.overrides
  });
  
  // Bind all contracts
  contractBinder.bindContracts();
  
  // Register application-specific services
  registerApplicationServices(container, config);
  
  // Register feature-specific services
  registerFeatureServices(container, config);
  
  return container;
}

/**
 * Register application-level services
 */
function registerApplicationServices(container: Container, config: ApplicationContainerConfig): void {
  // Register logger implementation
  if (config.overrides?.loggerAdapter) {
    container.registerInstanceByToken(TYPES.CONTRACT_LOGGER, config.overrides.loggerAdapter);
  }
  
  // Register cache implementation
  if (config.overrides?.cacheAdapter) {
    container.registerInstanceByToken(TYPES.CONTRACT_CACHER, config.overrides.cacheAdapter);
  }
  
  // Register network client
  container.registerInstanceByToken(
    TYPES.CONTRACT_NETWORK_CLIENT,
    createContractBasedApiClient({ container })
  );
  
  // Register WebSocket service if enabled
  if (config.features?.enableWebSocket !== false) {
    container.registerInstanceByToken(
      TYPES.CONTRACT_WEBSOCKET_CONNECTION,
      createContractBasedWebSocketService({ container })
    );
  }
}

/**
 * Register feature-specific services
 */
function registerFeatureServices(container: Container, config: ApplicationContainerConfig): void {
  // Register caching services if enabled
  if (config.features?.enableCaching !== false) {
    registerCachingServices(container, config);
  }
  
  // Register metrics services if enabled
  if (config.features?.enableMetrics) {
    registerMetricsServices(container, config);
  }
  
  // Register environment-specific services
  registerEnvironmentServices(container, config);
}

/**
 * Register caching-related services
 */
function registerCachingServices(container: Container, config: ApplicationContainerConfig): void {
  // Cache invalidator
  container.registerInstanceByToken(TYPES.CONTRACT_CACHE_INVALIDATOR, {
    invalidate: async (key: string): Promise<boolean> => {
      const cacher = container.getByToken(TYPES.CONTRACT_CACHER);
      return cacher.invalidate(key);
    },
    invalidatePattern: async (pattern: string | RegExp | ((key: string) => boolean)): Promise<number> => {
      const cacher = container.getByToken(TYPES.CONTRACT_CACHER);
      return cacher.invalidatePattern(pattern);
    },
    invalidateAll: async (): Promise<void> => {
      const cacher = container.getByToken(TYPES.CONTRACT_CACHER);
      return cacher.clear();
    },
    on: (events): void => {
      console.warn('Cache invalidator events not supported');
    }
  });
}

/**
 * Register metrics and monitoring services
 */
function registerMetricsServices(container: Container, config: ApplicationContainerConfig): void {
  // Metrics collector
  container.registerInstanceByToken('METRICS_COLLECTOR', {
    collectMetrics: () => ({
      timestamp: Date.now(),
      memory: {
        used: 0,
        total: 0,
        percentage: 0
      },
      performance: {
        responseTime: 0,
        throughput: 0,
        errorRate: 0
      },
      cache: {
        hitRate: 0,
        size: 0,
        evictions: 0
      }
    }),
    incrementCounter: (name: string, value?: number): void => {
      console.log(`[Metrics] Counter ${name} incremented by ${value || 1}`);
    },
    recordTiming: (name: string, duration: number): void => {
      console.log(`[Metrics] Timing ${name}: ${duration}ms`);
    },
    recordGauge: (name: string, value: number): void => {
      console.log(`[Metrics] Gauge ${name}: ${value}`);
    }
  });
}

/**
 * Register environment-specific services
 */
function registerEnvironmentServices(container: Container, config: ApplicationContainerConfig): void {
  const environment = config.environment || 'development';
  
  switch (environment) {
    case 'development':
      registerDevelopmentServices(container);
      break;
    case 'production':
      registerProductionServices(container);
      break;
    case 'test':
      registerTestServices(container);
      break;
  }
}

/**
 * Register development-specific services
 */
function registerDevelopmentServices(container: Container): void {
  // Development logger with enhanced debugging
  container.registerInstanceByToken('DEV_LOGGER', {
    debug: (message: string, context?: any): void => {
      console.debug(`[DEV] ${message}`, context);
    },
    info: (message: string, context?: any): void => {
      console.info(`[DEV] ${message}`, context);
    },
    warn: (message: string, context?: any): void => {
      console.warn(`[DEV] ${message}`, context);
    },
    error: (message: string, error?: Error, context?: any): void => {
      console.error(`[DEV] ${message}`, error, context);
    },
    critical: (message: string, error?: Error, context?: any): void => {
      console.error(`[DEV] CRITICAL: ${message}`, error, context);
    },
    child: (context: any) => {
      return container.getByToken('DEV_LOGGER');
    },
    setLevel: (level: 'debug' | 'info' | 'warn' | 'error' | 'critical'): void => {
      console.log(`[DEV] Logger level set to: ${level}`);
    },
    getLevel: (): 'debug' | 'info' | 'warn' | 'error' | 'critical' => {
      return 'debug';
    }
  });
}

/**
 * Register production-specific services
 */
function registerProductionServices(container: Container): void {
  // Production error handler with enhanced monitoring
  container.registerInstanceByToken('PROD_ERROR_HANDLER', {
    classify: (error: Error) => {
      return {
        severity: 'high',
        category: 'production',
        recoverable: false,
        recoveryActions: ['Report to monitoring', 'Check logs'],
        errorCode: 'PROD_ERROR'
      };
    },
    createError: (options) => {
      const error = new Error(options.message);
      error.name = options.type;
      return error;
    },
    getRecoveryActions: (error: Error) => {
      return [{
        id: 'monitor',
        description: 'Monitor and report',
        type: 'manual' as const,
        automatic: false
      }];
    },
    handleError: async (error: Error, context?: Record<string, any>): Promise<void> => {
      // In production, send to monitoring service
      console.error('[PROD] Error handled:', error, context);
      // TODO: Send to external monitoring service
    },
    registerHandler: (errorType: string, handler: (error: Error) => Promise<void>): void => {
      console.warn(`[PROD] Handler registration for: ${errorType}`);
    },
    configure: (config): void => {
      console.warn('[PROD] Error handler configuration');
    }
  });
}

/**
 * Register test-specific services
 */
function registerTestServices(container: Container): void {
  // Test logger that captures logs for assertions
  const testLogs: Array<{ level: string; message: string; context?: any }> = [];
  
  container.registerInstanceByToken('TEST_LOGGER', {
    debug: (message: string, context?: any): void => {
      testLogs.push({ level: 'debug', message, context });
    },
    info: (message: string, context?: any): void => {
      testLogs.push({ level: 'info', message, context });
    },
    warn: (message: string, context?: any): void => {
      testLogs.push({ level: 'warn', message, context });
    },
    error: (message: string, error?: Error, context?: any): void => {
      testLogs.push({ level: 'error', message, context, error });
    },
    critical: (message: string, error?: Error, context?: any): void => {
      testLogs.push({ level: 'critical', message, context, error });
    },
    child: (context: any) => {
      return container.getByToken('TEST_LOGGER');
    },
    setLevel: (level: 'debug' | 'info' | 'warn' | 'error' | 'critical'): void => {
      // No-op in test mode
    },
    getLevel: (): 'debug' | 'info' | 'warn' | 'error' | 'critical' => {
      return 'debug';
    },
    getLogs: () => testLogs,
    clearLogs: () => testLogs.length = 0
  });
}

/**
 * Get the default application container
 */
export function getDefaultApplicationContainer(): Container {
  const environment = process.env.NODE_ENV as 'development' | 'production' | 'test' || 'development';
  
  return createApplicationContainer({
    environment,
    enableFallbacks: true,
    features: {
      enableWebSocket: environment !== 'test',
      enableCaching: true,
      enableMetrics: environment === 'production'
    }
  });
}

/**
 * Container factory for different environments
 */
export const ApplicationContainerFactory = {
  development: () => createApplicationContainer({ environment: 'development' }),
  production: () => createApplicationContainer({ environment: 'production' }),
  test: () => createApplicationContainer({ 
    environment: 'test',
    features: {
      enableWebSocket: false,
      enableCaching: false,
      enableMetrics: false
    }
  })
};
