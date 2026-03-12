/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * WebSocket Bundle
 *
 * Provides WebSocket client services with connection management.
 * This bundle handles WebSocket connections, message handling, and reconnection logic.
 */

/**
 * WebSocket State
 */
export enum WebSocketState {
    /** Connection is being established */
    CONNECTING = 0,
    /** Connection is open and ready */
    OPEN = 1,
    /** Connection is being closed */
    CLOSING = 2,
    /** Connection is closed or couldn't be established */
    CLOSED = 3
}

/**
 * WebSocket Message Type
 */
export enum WebSocketMessageType {
    /** Text message */
    TEXT = 'text',
    /** Binary message */
    BINARY = 'binary',
    /** JSON message */
    JSON = 'json',
    /** Ping message */
    PING = 'ping',
    /** Pong message */
    PONG = 'pong'
}

/**
 * WebSocket Configuration
 */
export interface WebSocketConfig {
    /** WebSocket URL */
    url: string;
    /** Connection timeout in milliseconds */
    timeout?: number;
    /** Reconnection attempts */
    maxReconnectAttempts?: number;
    /** Reconnection delay in milliseconds */
    reconnectDelay?: number;
    /** Enable automatic reconnection */
    autoReconnect?: boolean;
    /** Heartbeat interval in milliseconds */
    heartbeatInterval?: number;
    /** Enable message compression */
    compression?: boolean;
    /** Connection protocols */
    protocols?: string[];
    /** Connection headers */
    headers?: Record<string, string>;
}

/**
 * WebSocket Message
 */
export interface WebSocketMessage {
    /** Message type */
    type: WebSocketMessageType;
    /** Message data */
    data: string | ArrayBuffer | Blob | object;
    /** Message timestamp */
    timestamp: number;
    /** Message ID */
    id?: string;
}

/**
 * WebSocket Event
 */
export interface WebSocketEvent {
    /** Event type */
    type: 'open' | 'close' | 'error' | 'message';
    /** Event data */
    data?: any;
    /** Event timestamp */
    timestamp: number;
}

/**
 * WebSocket Statistics
 */
export interface WebSocketStats {
    /** Connection state */
    state: WebSocketState;
    /** Connection URL */
    url: string;
    /** Connected timestamp */
    connectedAt?: number;
    /** Last message timestamp */
    lastMessageAt?: number;
    /** Messages sent */
    messagesSent: number;
    /** Messages received */
    messagesReceived: number;
    /** Connection attempts */
    connectionAttempts: number;
    /** Reconnection attempts */
    reconnectionAttempts: number;
    /** Average latency */
    avgLatency: number;
}

/**
 * WebSocket Client Interface
 */
export interface IWebSocketClient {
    /**
     * Connects to WebSocket server
     * @param config - WebSocket configuration
     * @returns Promise resolving to connection result
     */
    connect(config?: WebSocketConfig): Promise<void>;

    /**
     * Disconnects from WebSocket server
     * @param code - Close code
     * @param reason - Close reason
     * @returns Promise resolving to disconnection result
     */
    disconnect(code?: number, reason?: string): Promise<void>;

    /**
     * Sends message to WebSocket server
     * @param message - Message to send
     * @param type - Message type
     * @returns Promise resolving to send result
     */
    send(message: any, type?: WebSocketMessageType): Promise<boolean>;

    /**
     * Gets connection state
     * @returns Current connection state
     */
    getState(): WebSocketState;

    /**
     * Gets connection statistics
     * @returns Connection statistics
     */
    getStats(): WebSocketStats;

    /**
     * Adds event listener
     * @param type - Event type
     * @param listener - Event listener
     */
    addEventListener(type: string, listener: (event: WebSocketEvent) => void): void;

    /**
     * Removes event listener
     * @param type - Event type
     * @param listener - Event listener
     */
    removeEventListener(type: string, listener: (event: WebSocketEvent) => void): void;

    /**
     * Checks if connection is ready
     * @returns Whether connection is ready
     */
    isReady(): boolean;
}

/**
 * Creates WebSocket client instance
 * @param config - WebSocket configuration
 * @returns WebSocket client instance
 */
export function createWebSocketClient(config?: WebSocketConfig): IWebSocketClient {
    return new WebSocketClient(config);
}

/**
 * WebSocket Client Implementation
 */
class WebSocketClient implements IWebSocketClient {
    private ws: WebSocket | null = null;
    private config: Required<WebSocketConfig>;
    private state: WebSocketState = WebSocketState.CLOSED;
    private stats: WebSocketStats;
    private eventListeners = new Map<string, Set<(event: WebSocketEvent) => void>>();
    private heartbeatTimer: NodeJS.Timeout | null = null;
    private reconnectTimer: NodeJS.Timeout | null = null;
    private messageQueue: WebSocketMessage[] = [];
    private connectionAttempts = 0;
    private reconnectionAttempts = 0;

    constructor(config?: WebSocketConfig) {
        this.config = {
            url: '',
            timeout: 10000,
            maxReconnectAttempts: 5,
            reconnectDelay: 3000,
            autoReconnect: true,
            heartbeatInterval: 30000,
            compression: false,
            protocols: [],
            headers: {},
            ...config
        };

        this.stats = {
            state: WebSocketState.CLOSED,
            url: this.config.url,
            messagesSent: 0,
            messagesReceived: 0,
            connectionAttempts: 0,
            reconnectionAttempts: 0,
            avgLatency: 0
        };
    }

    async connect(config?: WebSocketConfig): Promise<void> {
        if (config) {
            this.config = { ...this.config, ...config };
        }

        if (this.state === WebSocketState.OPEN) {
            return;
        }

        if (this.state === WebSocketState.CONNECTING) {
            throw new Error('Connection already in progress');
        }

        return new Promise((resolve, reject) => {
            try {
                this.connectionAttempts++;
                this.state = WebSocketState.CONNECTING;
                this.stats.state = WebSocketState.CONNECTING;
                this.stats.connectionAttempts = this.connectionAttempts;

                // Create WebSocket connection
                this.ws = new WebSocket(this.config.url, this.config.protocols);

                // Set up event handlers
                this.ws.onopen = (event) => {
                    this.state = WebSocketState.OPEN;
                    this.stats.state = WebSocketState.OPEN;
                    this.stats.connectedAt = Date.now();
                    this.reconnectionAttempts = 0;

                    // Start heartbeat
                    this.startHeartbeat();

                    // Send queued messages
                    this.flushMessageQueue();

                    // Emit open event
                    this.emitEvent('open', { event });

                    resolve();
                };

                this.ws.onclose = (event) => {
                    this.state = WebSocketState.CLOSED;
                    this.stats.state = WebSocketState.CLOSED;

                    // Stop heartbeat
                    this.stopHeartbeat();

                    // Emit close event
                    this.emitEvent('close', { event });

                    // Handle reconnection
                    if (this.config.autoReconnect && event.code !== 1000) {
                        this.scheduleReconnect();
                    }

                    resolve();
                };

                this.ws.onerror = (event) => {
                    // Emit error event
                    this.emitEvent('error', { event });

                    reject(new Error('WebSocket connection failed'));
                };

                this.ws.onmessage = (event) => {
                    this.stats.messagesReceived++;
                    this.stats.lastMessageAt = Date.now();

                    // Parse message
                    const message = this.parseMessage(event.data);
                    
                    // Emit message event
                    this.emitEvent('message', { message, event });

                    // Handle pong response
                    if (message.type === WebSocketMessageType.PONG) {
                        this.updateLatency(message.timestamp);
                    }
                };

                // Set connection timeout
                setTimeout(() => {
                    if (this.state === WebSocketState.CONNECTING) {
                        this.ws?.close();
                        reject(new Error('Connection timeout'));
                    }
                }, this.config.timeout);

            } catch (error) {
                this.state = WebSocketState.CLOSED;
                this.stats.state = WebSocketState.CLOSED;
                reject(error);
            }
        });
    }

    async disconnect(code?: number, reason?: string): Promise<void> {
        this.config.autoReconnect = false;
        this.stopHeartbeat();
        this.stopReconnect();

        if (this.ws) {
            this.ws.close(code || 1000, reason);
            this.ws = null;
        }

        this.state = WebSocketState.CLOSED;
        this.stats.state = WebSocketState.CLOSED;
    }

    async send(message: any, type: WebSocketMessageType = WebSocketMessageType.TEXT): Promise<boolean> {
        if (!this.isReady()) {
            // Queue message for later
            this.messageQueue.push({
                type,
                data: message,
                timestamp: Date.now(),
                id: this.generateMessageId()
            });
            return false;
        }

        try {
            const formattedMessage = this.formatMessage(message, type);
            this.ws!.send(formattedMessage);
            this.stats.messagesSent++;
            return true;
        } catch (error) {
            console.error('Failed to send WebSocket message:', error);
            return false;
        }
    }

    getState(): WebSocketState {
        return this.state;
    }

    getStats(): WebSocketStats {
        return { ...this.stats };
    }

    addEventListener(type: string, listener: (event: WebSocketEvent) => void): void {
        if (!this.eventListeners.has(type)) {
            this.eventListeners.set(type, new Set());
        }
        this.eventListeners.get(type)!.add(listener);
    }

    removeEventListener(type: string, listener: (event: WebSocketEvent) => void): void {
        const listeners = this.eventListeners.get(type);
        if (listeners) {
            listeners.delete(listener);
            if (listeners.size === 0) {
                this.eventListeners.delete(type);
            }
        }
    }

    isReady(): boolean {
        return this.state === WebSocketState.OPEN && this.ws?.readyState === WebSocket.OPEN;
    }

    private parseMessage(data: string | ArrayBuffer | Blob): WebSocketMessage {
        let type = WebSocketMessageType.TEXT;
        let parsedData: any = data;

        // Try to parse as JSON first
        if (typeof data === 'string') {
            try {
                const json = JSON.parse(data);
                if (json.type && Object.values(WebSocketMessageType).includes(json.type)) {
                    type = json.type;
                    parsedData = json.data;
                } else {
                    type = WebSocketMessageType.JSON;
                    parsedData = json;
                }
            } catch {
                // Not JSON, keep as text
                type = WebSocketMessageType.TEXT;
                parsedData = data;
            }
        } else if (data instanceof ArrayBuffer) {
            type = WebSocketMessageType.BINARY;
            parsedData = data;
        } else if (data instanceof Blob) {
            type = WebSocketMessageType.BINARY;
            parsedData = data;
        }

        return {
            type,
            data: parsedData,
            timestamp: Date.now()
        };
    }

    private formatMessage(message: any, type: WebSocketMessageType): string | ArrayBuffer | Blob {
        switch (type) {
            case WebSocketMessageType.JSON:
                return JSON.stringify({
                    type: WebSocketMessageType.JSON,
                    data: message,
                    timestamp: Date.now()
                });
            case WebSocketMessageType.PING:
                return JSON.stringify({
                    type: WebSocketMessageType.PING,
                    timestamp: Date.now()
                });
            case WebSocketMessageType.PONG:
                return JSON.stringify({
                    type: WebSocketMessageType.PONG,
                    timestamp: Date.now()
                });
            case WebSocketMessageType.TEXT:
                return typeof message === 'string' ? message : JSON.stringify(message);
            case WebSocketMessageType.BINARY:
                if (message instanceof ArrayBuffer || message instanceof Blob) {
                    return message;
                }
                // Convert to ArrayBuffer
                const encoder = new TextEncoder();
                return encoder.encode(JSON.stringify(message)).buffer;
            default:
                return JSON.stringify(message);
        }
    }

    private generateMessageId(): string {
        return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    private startHeartbeat(): void {
        if (this.heartbeatTimer) {
            clearInterval(this.heartbeatTimer);
        }

        this.heartbeatTimer = setInterval(() => {
            if (this.isReady()) {
                this.send({ type: WebSocketMessageType.PING }, WebSocketMessageType.PING);
            }
        }, this.config.heartbeatInterval);
    }

    private stopHeartbeat(): void {
        if (this.heartbeatTimer) {
            clearInterval(this.heartbeatTimer);
            this.heartbeatTimer = null;
        }
    }

    private scheduleReconnect(): void {
        if (this.reconnectionAttempts >= this.config.maxReconnectAttempts) {
            return;
        }

        this.stopReconnect();
        this.reconnectionAttempts++;

        this.reconnectTimer = setTimeout(async () => {
            try {
                await this.connect();
            } catch (error) {
                console.error('Reconnection failed:', error);
            }
        }, this.config.reconnectDelay);
    }

    private stopReconnect(): void {
        if (this.reconnectTimer) {
            clearTimeout(this.reconnectTimer);
            this.reconnectTimer = null;
        }
    }

    private flushMessageQueue(): void {
        while (this.messageQueue.length > 0 && this.isReady()) {
            const message = this.messageQueue.shift()!;
            this.send(message.data, message.type);
        }
    }

    private updateLatency(timestamp: number): void {
        const latency = Date.now() - timestamp;
        const totalLatency = this.stats.avgLatency * (this.stats.messagesReceived - 1) + latency;
        this.stats.avgLatency = totalLatency / this.stats.messagesReceived;
    }

    private emitEvent(type: string, data?: any): void {
        const event: WebSocketEvent = {
            type: type as any,
            data,
            timestamp: Date.now()
        };

        const listeners = this.eventListeners.get(type);
        if (listeners) {
            listeners.forEach(listener => {
                try {
                    listener(event);
                } catch (error) {
                    console.error('Event listener error:', error);
                }
            });
        }
    }
}

/**
 * Default WebSocket configuration
 */
export const DEFAULT_WEBSOCKET_CONFIG: WebSocketConfig = {
    url: '',
    timeout: 10000,
    maxReconnectAttempts: 5,
    reconnectDelay: 3000,
    autoReconnect: true,
    heartbeatInterval: 30000,
    compression: false,
    protocols: [],
    headers: {}
};

/**
 * Creates default WebSocket client
 * @param url - WebSocket URL
 * @returns WebSocket client with default configuration
 */
export function createDefaultWebSocketClient(url: string): IWebSocketClient {
    return createWebSocketClient({ ...DEFAULT_WEBSOCKET_CONFIG, url });
}

/**
 * WebSocket utility functions
 */
export const WebSocketUtils = {
    /**
     * Checks if WebSocket is supported
     * @returns Whether WebSocket is supported
     */
    isSupported: (): boolean => {
        return typeof WebSocket !== 'undefined';
    },

    /**
     * Creates WebSocket URL with protocol
     * @param host - Host address
     * @param path - Path
     * @param secure - Whether to use secure protocol
     * @returns WebSocket URL
     */
    createUrl: (host: string, path: string = '/', secure: boolean = true): string => {
        const protocol = secure ? 'wss' : 'ws';
        return `${protocol}://${host}${path}`;
    },

    /**
     * Creates WebSocket configuration
     * @param url - WebSocket URL
     * @param options - Configuration options
     * @returns WebSocket configuration
     */
    createConfig: (
        url: string,
        options: Partial<WebSocketConfig>
    ): WebSocketConfig => {
        return {
            ...DEFAULT_WEBSOCKET_CONFIG,
            url,
            ...options
        };
    },

    /**
     * Validates WebSocket URL
     * @param url - URL to validate
     * @returns Whether URL is valid
     */
    validateUrl: (url: string): boolean => {
        try {
            const urlObj = new URL(url);
            return urlObj.protocol === 'ws:' || urlObj.protocol === 'wss:';
        } catch {
            return false;
        }
    }
};

// Bundle information
export const WEBSOCKET_BUNDLE_VERSION = '1.0.0';
export const WEBSOCKET_BUNDLE_INFO = {
    name: 'WebSocket Bundle',
    version: '1.0.0',
    description: 'WebSocket client services with connection management',
    features: [
        'Connection management',
        'Automatic reconnection',
        'Heartbeat monitoring',
        'Message queuing',
        'Event handling',
        'Statistics tracking',
        'Message compression',
        'Protocol support'
    ]
};
