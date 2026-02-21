/**
 * WebSocket Module Index.
 *
 * Main entry point for the WebSocket enterprise module.
 * Exports only public interfaces and types (Black Box Pattern).
 * Internal implementation is completely encapsulated.
 */

// Core WebSocket interfaces - Public API Only (Black Box Pattern)
export type {
  IWebSocketService,
  IWebSocketManager,
  WebSocketConfig,
  WebSocketMessage,
  WebSocketState,
  WebSocketConnectionInfo,
  WebSocketStatus
} from './types';

// Services - Public API Only (Black Box Pattern)
export type {
  ConnectionMetrics,
  WebSocketEventListener
} from './services/EnterpriseWebSocketService';

// Message Router - Public API Only (Black Box Pattern)
export type {
  FeatureMessageStats,
  MessageHandler,
  MessageRoute,
  MessageTransformer,
  MessageValidator,
  RoutingMetrics
} from './services/MessageRouter';

// Contract-based factory functions - Dependency inversion support
export {
  createContractBasedWebSocketService,
  createWebSocketServiceFromDI,
  type ContractBasedWebSocketConfig
} from './factory/ContractBasedWebSocketFactory';

// Default export for convenience
import { createContractBasedWebSocketService } from './factory/ContractBasedWebSocketFactory';
export default createContractBasedWebSocketService;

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
