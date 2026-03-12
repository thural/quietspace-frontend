/**
 * WebSocket Module Index
 * 
 * Re-exports from public API to maintain backward compatibility.
 * Internal implementation details are completely hidden.
 */

export * from './public/index';

// Module information
export const WEBSOCKET_MODULE_VERSION = '1.0.0';
export const WEBSOCKET_MODULE_INFO = {
  name: 'Enterprise WebSocket Module',
  version: WEBSOCKET_MODULE_VERSION,
  description: 'Enterprise WebSocket service with contract-based abstractions',
  features: [
    'Automatic reconnection',
    'Message caching',
    'Connection pooling',
    'Enterprise patterns',
    'TypeScript support',
    'Black Box architecture',
    'Dependency inversion',
    'Contract-based abstractions'
  ],
  dependencies: [
    '@quiet-space/core-contracts',
    '@quiet-space/core-dependency-injection'
  ]
};
