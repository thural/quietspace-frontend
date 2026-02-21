/**
 * Core Contracts Module Index
 * 
 * Exports all contracts for dependency inversion across QuietSpace core modules.
 * Provides clean abstractions for logging, error handling, caching, network, and WebSocket functionality.
 */

// Logging contracts
export * from './logging';

// Error handling contracts
export * from './error';

// Caching contracts
export * from './caching';

// Network contracts
export * from './network';

// WebSocket contracts
export * from './websocket';

// Contract symbols for DI binding
export const CONTRACT_SYMBOLS = {
  LOGGER: Symbol('ILogger'),
  LOGGING_FACTORY: Symbol('ILoggingFactory'),
  ERROR_HANDLER: Symbol('IErrorHandler'),
  ERROR_CLASSIFIER: Symbol('IErrorClassifier'),
  CACHER: Symbol('ICacher'),
  CACHE_INVALIDATOR: Symbol('ICacheInvalidator'),
  CACHE_FACTORY: Symbol('ICacheFactory'),
  NETWORK_CLIENT: Symbol('INetworkClient'),
  HTTP_CLIENT: Symbol('IHttpClient'),
  WEBSOCKET_CONNECTION: Symbol('IWebSocketConnection'),
  WEBSOCKET_MANAGER: Symbol('IWebSocketManager'),
  MESSAGE_ROUTER: Symbol('IMessageRouter'),
} as const;

// Contract type exports for convenience
export type ContractSymbols = typeof CONTRACT_SYMBOLS;

// Module information
export const CORE_CONTRACTS_VERSION = '1.0.0';

export const CORE_CONTRACTS_INFO = {
  name: 'QuietSpace Core Contracts',
  version: CORE_CONTRACTS_VERSION,
  description: 'Shared contracts for dependency inversion across QuietSpace core modules',
  features: [
    'Logging abstraction with structured context',
    'Error handling with classification and recovery',
    'Caching with multiple strategies and invalidation',
    'Network client with retry and interceptors',
    'WebSocket management with reconnection and routing',
    'Dependency injection symbols for clean binding',
    'TypeScript interfaces with full type safety',
    'Enterprise patterns and best practices'
  ],
  contracts: [
    'ILogger',
    'ILoggingFactory',
    'IErrorHandler',
    'IErrorClassifier',
    'ICacher',
    'ICacheInvalidator',
    'ICacheFactory',
    'INetworkClient',
    'IHttpClient',
    'IWebSocketConnection',
    'IWebSocketManager',
    'IMessageRouter'
  ]
};
