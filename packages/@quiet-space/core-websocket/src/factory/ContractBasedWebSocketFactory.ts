/**
 * Contract-based WebSocket Factory
 * 
 * Creates WebSocket services using dependency inversion contracts.
 * Replaces direct dependencies with contract abstractions.
 */

import { ICacher, ILogger } from '@quiet-space/core-contracts';
import { Container } from '@quiet-space/core-dependency-injection';

import { WebSocketState, WebSocketStatus } from '../types';
import type { IWebSocketService, WebSocketConfig } from '../types';

/**
 * Configuration for contract-based WebSocket service creation
 */
export interface ContractBasedWebSocketConfig {
  /** Base configuration for WebSocket service */
  config?: Partial<WebSocketConfig>;
  /** DI container instance */
  container?: Container;
  /** Cache instance */
  cacher?: ICacher;
  /** Logger instance */
  logger?: ILogger;
}

/**
 * Creates a WebSocket service with contract-based dependencies
 * @param config - Configuration for WebSocket service creation
 * @returns WebSocket service instance
 */
export function createContractBasedWebSocketService(config: ContractBasedWebSocketConfig = {}): IWebSocketService {
  // Get dependencies from DI container or use provided instances
  let cacher: ICacher;
  let logger: ILogger;

  if (config.cacher) {
    cacher = config.cacher;
  } else if (config.container) {
    try {
      cacher = config.container.get('ICacher');
    } catch (error) {
      console.warn('Cache service not found in DI container, using fallback');
      cacher = createFallbackCacher();
    }
  } else {
    cacher = createFallbackCacher();
  }

  if (config.logger) {
    logger = config.logger;
  } else if (config.container) {
    try {
      logger = config.container.get('ILogger');
    } catch (error) {
      console.warn('Logger service not found in DI container, using fallback');
      logger = createFallbackLogger();
    }
  } else {
    logger = createFallbackLogger();
  }

  // Create WebSocket service with injected dependencies
  const webSocketConfig = {
    url: 'ws://localhost:8080/ws',
    protocols: [],
    timeout: 10000,
    reconnect: {
      enabled: true,
      maxAttempts: 5,
      initialDelay: 1000,
      maxDelay: 30000,
      backoffMultiplier: 2
    },
    ...config.config
  };

  return createWebSocketService(webSocketConfig, cacher, logger);
}

/**
 * Creates a WebSocket service from DI container
 * @param container - DI container instance
 * @returns WebSocket service instance
 */
export function createWebSocketServiceFromDI(container: Container): IWebSocketService {
  return createContractBasedWebSocketService({ container });
}

/**
 * Creates a fallback cache implementation when DI is not available
 * @returns Basic cache implementation
 */
function createFallbackCacher(): ICacher {
  const cache = new Map<string, { data: any; timestamp: number; ttl?: number }>();

  return {
    get: async <T>(key: string): Promise<T | null> => {
      const entry = cache.get(key);
      if (!entry) return null;

      if (entry.ttl && Date.now() - entry.timestamp > entry.ttl) {
        cache.delete(key);
        return null;
      }

      return entry.data;
    },

    getEntry: async (_key: string) => {
      const entry = cache.get(_key);
      if (!entry) return null;

      return {
        data: entry.data,
        timestamp: entry.timestamp,
        ttl: entry.ttl || 0,
        accessCount: 1,
        lastAccessed: Date.now()
      };
    },

    set: async <T>(key: string, data: T, ttl?: number): Promise<void> => {
      cache.set(key, {
        data,
        timestamp: Date.now(),
        ttl
      });
    },

    invalidate: async (key: string): Promise<boolean> => {
      return cache.delete(key);
    },

    delete: async (key: string): Promise<boolean> => {
      return cache.delete(key);
    },

    invalidatePattern: async (pattern: string | RegExp | ((key: string) => boolean)): Promise<number> => {
      let count = 0;
      for (const key of cache.keys()) {
        let shouldDelete = false;

        if (typeof pattern === 'string') {
          shouldDelete = key.includes(pattern);
        } else if (pattern instanceof RegExp) {
          shouldDelete = pattern.test(key);
        } else if (typeof pattern === 'function') {
          shouldDelete = pattern(key);
        }

        if (shouldDelete) {
          cache.delete(key);
          count++;
        }
      }
      return count;
    },

    clear: async (): Promise<void> => {
      cache.clear();
    },

    has: async (key: string): Promise<boolean> => {
      const entry = cache.get(key);
      if (!entry) return false;

      if (entry.ttl && Date.now() - entry.timestamp > entry.ttl) {
        cache.delete(key);
        return false;
      }

      return true;
    },

    getStats: () => ({
      size: cache.size,
      hits: 0,
      misses: 0,
      hitRate: 0,
      evictions: 0,
      totalRequests: 0
    }),

    getConfig: () => ({
      defaultTTL: 300000,
      maxSize: 1000,
      cleanupInterval: 60000,
      enableStats: false,
      enableLRU: false
    }),

    updateConfig: async (_newConfig): Promise<void> => {
      console.warn('Configuration update not supported in fallback cache');
    },

    dispose: async (): Promise<void> => {
      cache.clear();
    },

    on: (_events): void => {
      console.warn('Event handlers not supported in fallback cache');
    },

    warmUp: async <T>(entries: Array<{ key: string; data: T; ttl?: number }>): Promise<void> => {
      for (const entry of entries) {
        cache.set(entry.key, {
          data: entry.data,
          timestamp: Date.now(),
          ttl: entry.ttl
        });
      }
    }
  };
}

/**
 * Creates a fallback logger implementation when DI is not available
 * @returns Basic logger implementation
 */
function createFallbackLogger(): ILogger {
  return {
    debug: (message: string, context?: any): void => {
      console.debug(`[WebSocket] ${message}`, context);
    },

    info: (message: string, context?: any): void => {
      console.info(`[WebSocket] ${message}`, context);
    },

    warn: (message: string, context?: any): void => {
      console.warn(`[WebSocket] ${message}`, context);
    },

    error: (message: string, error?: Error, context?: any): void => {
      console.error(`[WebSocket] ${message}`, error, context);
    },

    critical: (message: string, error?: Error, context?: any): void => {
      console.error(`[WebSocket] CRITICAL: ${message}`, error, context);
    },

    child: (_context: any): ILogger => {
      return createFallbackLogger();
    },

    setLevel: (_level: 'debug' | 'info' | 'warn' | 'error' | 'critical'): void => {
      console.warn(`Log level setting not supported in fallback logger`);
    },

    getLevel: (): 'debug' | 'info' | 'warn' | 'error' | 'critical' => {
      return 'info';
    }
  };
}

/**
 * Creates a basic WebSocket service implementation
 * @param config - WebSocket configuration
 * @param cacher - Cache service
 * @param logger - Logger service
 * @returns WebSocket service instance
 */
function createWebSocketService(
  config: WebSocketConfig,
  _cacher: ICacher,
  logger: ILogger
): IWebSocketService {
  let ws: WebSocket | null = null;
  let connectionState: WebSocketState = WebSocketState.DISCONNECTED;
  const messageHandlers = new Map<string, Function[]>();

  return {
    isConnected: () => connectionState === 'connected',

    connect: async (): Promise<void> => {
      if (ws && ws.readyState === WebSocket.OPEN) {
        return;
      }

      connectionState: WebSocketState.CONNECTING;
      logger.info('Connecting to WebSocket', { url: config.url });

      try {
        ws = new WebSocket(config.url);

        ws.onopen = () => {
          connectionState = WebSocketState.CONNECTED;
          logger.info('WebSocket connected');
        };

        ws.onclose = () => {
          connectionState = WebSocketState.DISCONNECTED;
          logger.info('WebSocket disconnected');
        };

        ws.onerror = (error) => {
          connectionState = WebSocketState.ERROR;
          logger.error('WebSocket error', new Error('WebSocket connection error'), { error: error as any });
        };

        ws.onmessage = (event) => {
          try {
            const message = JSON.parse(event.data);
            logger.debug('WebSocket message received', { message });

            // Route message to handlers
            if (message.topic && messageHandlers.has(message.topic)) {
              const handlers = messageHandlers.get(message.topic)!;
              handlers.forEach(handler => handler(message));
            }
          } catch (error) {
            logger.error('Failed to parse WebSocket message', error as Error);
          }
        };
      } catch (error) {
        connectionState = WebSocketState.ERROR;
        logger.error('Failed to create WebSocket connection', error as Error);
        throw error;
      }
    },

    disconnect: async (): Promise<void> => {
      if (ws) {
        ws.close();
        ws = null;
      }
      connectionState = WebSocketState.DISCONNECTED;
      logger.info('WebSocket disconnected');
    },

    send: async (message: any): Promise<void> => {
      if (!ws || ws.readyState !== WebSocket.OPEN) {
        throw new Error('WebSocket is not connected');
      }

      const messageStr = typeof message === 'string' ? message : JSON.stringify(message);
      ws.send(messageStr);
      logger.debug('WebSocket message sent', { message });
    },

    subscribe: (topic: string, handler: Function) => {
      if (!messageHandlers.has(topic)) {
        messageHandlers.set(topic, []);
      }
      messageHandlers.get(topic)!.push(handler);
      return () => {
        const handlers = messageHandlers.get(topic);
        if (handlers) {
          const index = handlers.indexOf(handler);
          if (index > -1) {
            handlers.splice(index, 1);
          }
        }
      };
    },

    unsubscribe: (topic: string, handler?: Function) => {
      if (handler) {
        const handlers = messageHandlers.get(topic);
        if (handlers) {
          const index = handlers.indexOf(handler);
          if (index > -1) {
            handlers.splice(index, 1);
          }
        }
      } else {
        messageHandlers.delete(topic);
      }
    },

    getState: (): WebSocketState => connectionState,

    getConnectionInfo: () => ({
      url: config.url,
      state: connectionState,
      status: connectionState === WebSocketState.CONNECTED ? WebSocketStatus.OPEN : WebSocketStatus.CLOSED,
      connectedAt: connectionState === WebSocketState.CONNECTED ? Date.now() : undefined,
      lastActivity: Date.now(),
      reconnectAttempts: 0,
      protocol: undefined,
      authenticated: false,
      connectionId: 'fallback-websocket'
    }),

    ping: async (): Promise<number> => {
      console.warn('[FallbackWebSocket] Ping not supported');
      return Date.now();
    }
  };
}
