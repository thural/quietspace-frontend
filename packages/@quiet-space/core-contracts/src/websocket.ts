/**
 * WebSocket Contracts
 * 
 * Defines interfaces for WebSocket functionality across all core modules.
 * Provides abstraction for different WebSocket implementations and strategies.
 */

/**
 * WebSocket connection states
 */
export type WebSocketState = 'connecting' | 'connected' | 'disconnecting' | 'disconnected' | 'reconnecting' | 'error';

/**
 * WebSocket message types
 */
export type MessageType = 'text' | 'binary' | 'json' | 'custom';

/**
 * WebSocket event types
 */
export type WebSocketEvent = 
  | 'connect'
  | 'disconnect'
  | 'error'
  | 'message'
  | 'reconnect'
  | 'close'
  | 'ping'
  | 'pong';

/**
 * WebSocket message interface
 */
export interface WebSocketMessage {
  /** Message content */
  data: any;
  /** Message type */
  type: MessageType;
  /** Message topic/destination */
  topic?: string;
  /** Message identifier */
  id?: string;
  /** Timestamp */
  timestamp?: number;
  /** Message metadata */
  metadata?: Record<string, any>;
}

/**
 * WebSocket configuration
 */
export interface WebSocketConfig {
  /** WebSocket server URL */
  url: string;
  /** Connection protocols */
  protocols?: string[];
  /** Connection timeout in milliseconds */
  timeout?: number;
  /** Reconnection configuration */
  reconnect?: ReconnectConfig;
  /** Authentication configuration */
  auth?: WebSocketAuthConfig;
  /** Message compression */
  compression?: boolean;
  /** Binary type for binary messages */
  binaryType?: 'blob' | 'arraybuffer';
  /** Heartbeat configuration */
  heartbeat?: HeartbeatConfig;
  /** Message queue configuration */
  messageQueue?: MessageQueueConfig;
}

/**
 * Reconnection configuration
 */
export interface ReconnectConfig {
  /** Whether to enable automatic reconnection */
  enabled: boolean;
  /** Maximum reconnection attempts */
  maxAttempts: number;
  /** Initial delay in milliseconds */
  initialDelay: number;
  /** Maximum delay in milliseconds */
  maxDelay: number;
  /** Backoff multiplier */
  backoffMultiplier: number;
  /** Reconnection condition */
  shouldReconnect?: (error: Error) => boolean;
}

/**
 * WebSocket authentication configuration
 */
export interface WebSocketAuthConfig {
  /** Authentication type */
  type: 'token' | 'basic' | 'custom';
  /** Authentication token */
  token?: string;
  /** Authentication headers */
  headers?: Record<string, string>;
  /** Custom authentication handler */
  handler?: () => Promise<Record<string, string>>;
}

/**
 * Heartbeat configuration
 */
export interface HeartbeatConfig {
  /** Whether to enable heartbeat */
  enabled: boolean;
  /** Ping interval in milliseconds */
  interval: number;
  /** Timeout for pong response */
  timeout: number;
  /** Custom ping message */
  pingMessage?: any;
}

/**
 * Message queue configuration
 */
export interface MessageQueueConfig {
  /** Whether to enable message queuing when disconnected */
  enabled: boolean;
  /** Maximum queue size */
  maxSize: number;
  /** Whether to persist queue across sessions */
  persistent: boolean;
  /** Queue storage key */
  storageKey?: string;
}

/**
 * Message handler function
 */
export type MessageHandler = (message: WebSocketMessage) => void | Promise<void>;

/**
 * Event handler function
 */
export type EventHandler = (event: WebSocketEvent, data?: any) => void;

/**
 * WebSocket connection interface
 */
export interface IWebSocketConnection {
  /**
   * Connects to WebSocket server
   * @returns Promise resolving when connection is established
   */
  connect(): Promise<void>;

  /**
   * Disconnects from WebSocket server
   * @param code - Disconnect code
   * @param reason - Disconnect reason
   * @returns Promise resolving when connection is closed
   */
  disconnect(code?: number, reason?: string): Promise<void>;

  /**
   * Sends a message through WebSocket
   * @param message - Message to send
   * @returns Promise resolving when message is sent
   */
  send(message: WebSocketMessage): Promise<void>;

  /**
   * Sends a message to a specific topic
   * @param topic - Message topic
   * @param message - Message to send
   * @returns Promise resolving when message is sent
   */
  sendToTopic(topic: string, message: WebSocketMessage): Promise<void>;

  /**
   * Subscribes to a topic
   * @param topic - Topic to subscribe to
   * @param handler - Message handler for this topic
   * @returns Unsubscribe function
   */
  subscribe(topic: string, handler: MessageHandler): () => void;

  /**
   * Unsubscribes from a topic
   * @param topic - Topic to unsubscribe from
   * @param handler - Optional specific handler to remove
   */
  unsubscribe(topic: string, handler?: MessageHandler): void;

  /**
   * Gets current connection state
   * @returns Current WebSocket state
   */
  getConnectionState(): WebSocketState;

  /**
   * Checks if connection is active
   * @returns True if connected
   */
  isConnected(): boolean;

  /**
   * Registers event listener
   * @param event - Event type
   * @param handler - Event handler
   */
  on(event: WebSocketEvent, handler: EventHandler): void;

  /**
   * Removes event listener
   * @param event - Event type
   * @param handler - Event handler to remove
   */
  off(event: WebSocketEvent, handler: EventHandler): void;

  /**
   * Gets connection information
   * @returns Connection details
   */
  getConnectionInfo(): WebSocketConnectionInfo;

  /**
   * Gets connection statistics
   * @returns Connection statistics
   */
  getStats(): ConnectionStats;

  /**
   * Pings the server
   * @returns Promise resolving when pong is received
   */
  ping(): Promise<void>;

  /**
   * Updates connection configuration
   * @param newConfig - Partial configuration to merge
   */
  updateConfig(newConfig: Partial<WebSocketConfig>): void;
}

/**
 * WebSocket manager interface
 */
export interface IWebSocketManager {
  /**
   * Gets or creates a WebSocket connection
   * @param url - WebSocket URL (optional for default connection)
   * @returns WebSocket connection instance
   */
  getConnection(url?: string): IWebSocketConnection;

  /**
   * Creates a new WebSocket connection with configuration
   * @param config - WebSocket configuration
   * @returns WebSocket connection instance
   */
  createConnection(config: WebSocketConfig): IWebSocketConnection;

  /**
   * Closes all WebSocket connections
   * @returns Promise resolving when all connections are closed
   */
  closeAll(): Promise<void>;

  /**
   * Gets all active connections
   * @returns Array of active connections
   */
  getAllConnections(): IWebSocketConnection[];

  /**
   * Gets connection statistics across all connections
   * @returns Aggregated statistics
   */
  getConnectionStats(): ConnectionStats;

  /**
   * Registers global event handler for all connections
   * @param event - Event type
   * @param handler - Event handler
   */
  onGlobal(event: WebSocketEvent, handler: EventHandler): void;

  /**
   * Removes global event handler
   * @param event - Event type
   * @param handler - Event handler to remove
   */
  offGlobal(event: WebSocketEvent, handler: EventHandler): void;

  /**
   * Sets default configuration for new connections
   * @param config - Default configuration
   */
  setDefaultConfig(config: Partial<WebSocketConfig>): void;

  /**
   * Gets manager health status
   * @returns Health status information
   */
  getHealthStatus(): WebSocketManagerHealthStatus;
}

/**
 * WebSocket connection information
 */
export interface WebSocketConnectionInfo {
  /** Connection URL */
  url: string;
  /** Connection state */
  state: WebSocketState;
  /** Connection timestamp */
  connectedAt?: number;
  /** Last activity timestamp */
  lastActivity?: number;
  /** Number of reconnection attempts */
  reconnectAttempts: number;
  /** Protocol being used */
  protocol?: string;
  /** Authentication status */
  authenticated: boolean;
  /** Connection ID */
  connectionId: string;
}

/**
 * Connection statistics
 */
export interface ConnectionStats {
  /** Number of messages sent */
  messagesSent: number;
  /** Number of messages received */
  messagesReceived: number;
  /** Number of bytes sent */
  bytesSent: number;
  /** Number of bytes received */
  bytesReceived: number;
  /** Connection uptime in milliseconds */
  uptime: number;
  /** Number of reconnections */
  reconnections: number;
  /** Average message size */
  averageMessageSize: number;
  /** Messages per second */
  messagesPerSecond: number;
  /** Last message timestamp */
  lastMessageAt?: number;
  /** Error count */
  errorCount: number;
}

/**
 * WebSocket manager health status
 */
export interface WebSocketManagerHealthStatus {
  /** Overall health status */
  status: 'healthy' | 'degraded' | 'unhealthy';
  /** Number of active connections */
  activeConnections: number;
  /** Number of failed connections */
  failedConnections: number;
  /** Average connection uptime */
  averageUptime: number;
  /** Total messages per second across all connections */
  totalMessagesPerSecond: number;
  /** Health check details */
  details: {
    connectivity: boolean;
    authentication: boolean;
    messageFlow: boolean;
    reconnectionLogic: boolean;
  };
}

/**
 * Message router interface for topic-based messaging
 */
export interface IMessageRouter {
  /**
   * Routes a message to appropriate handlers
   * @param message - Message to route
   */
  route(message: WebSocketMessage): void;

  /**
   * Registers a handler for a topic pattern
   * @param pattern - Topic pattern (supports wildcards)
   * @param handler - Message handler
   * @returns Handler ID for removal
   */
  registerHandler(pattern: string, handler: MessageHandler): string;

  /**
   * Removes a handler
   * @param handlerId - Handler ID to remove
   */
  removeHandler(handlerId: string): void;

  /**
   * Gets routing statistics
   * @returns Routing statistics
   */
  getRoutingStats(): RoutingStats;
}

/**
 * Routing statistics
 */
export interface RoutingStats {
  /** Total messages routed */
  totalMessages: number;
  /** Number of registered handlers */
  handlerCount: number;
  /** Messages per second */
  messagesPerSecond: number;
  /** Most active topics */
  topTopics: Array<{ topic: string; count: number }>;
  /** Average routing time */
  averageRoutingTime: number;
}
