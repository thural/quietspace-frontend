/**
 * WebSocket Module Public API
 *
 * Clean public interface for WebSocket system following Black Box pattern.
 * Only essential exports are exposed - internal implementation hidden.
 */

// Core WebSocket interfaces - Public API Only
export type {
  IWebSocketService,
  IWebSocketManager,
  WebSocketConfig,
  WebSocketMessage,
  WebSocketState,
  WebSocketConnectionInfo,
  WebSocketStatus
} from './types';

// Services - Public API Only
export type {
  ConnectionMetrics,
  WebSocketEventListener
} from './services/EnterpriseWebSocketService';

// Message Router - Public API Only
export type {
  FeatureMessageStats,
  MessageHandler,
  MessageRoute,
  MessageRouter
} from './services/MessageRouterService';

// Factory functions - Clean API for service creation
export {
  createWebSocketService,
  createWebSocketManager,
  createWebSocketRouter,
  createWebSocketWithDI,
  createWebSocketManagerWithDI
} from './factory';

// Utility functions - Public API
export {
  createWebSocketMessage,
  parseWebSocketMessage,
  isValidWebSocketMessage,
  createConnectionMetrics,
  calculateConnectionHealth,
  formatWebSocketUrl,
  getDefaultWebSocketConfig
} from './utils';

// Constants - Public configuration values
export {
  WEBSOCKET_STATES,
  WEBSOCKET_EVENTS,
  DEFAULT_WEBSOCKET_CONFIG,
  WEBSOCKET_ERROR_CODES,
  CONNECTION_TIMEOUTS,
  RETRY_CONFIGS
} from './constants';

// Module information
export const WEBSOCKET_MODULE_VERSION = '1.0.0';

export const WEBSOCKET_MODULE_INFO = {
  name: 'Enterprise WebSocket Module',
  version: WEBSOCKET_MODULE_VERSION,
  description: 'Enterprise WebSocket management with reconnection, routing, and monitoring',
  features: [
    'Automatic reconnection with exponential backoff',
    'Message routing and filtering',
    'Connection health monitoring',
    'Performance metrics collection',
    'Dependency injection support',
    'Type-safe message handling',
    'Enterprise-grade error handling',
    'Bundle splitting for optimized loading'
  ]
};
