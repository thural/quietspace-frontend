/**
 * WebSocket System Factory Functions
 *
 * Factory functions for creating WebSocket services following Black Box pattern.
 * Provides clean service creation with dependency injection support.
 */

import type { Container } from '@quiet-space/core-dependency-injection';
import type {
    IWebSocketService,
    WebSocketConfig,
    WebSocketMessage,
    WebSocketConnectionInfo
} from './types';
import { WebSocketStatus } from './types';


// Local WebSocket state enum
enum WebSocketState {
    DISCONNECTED = 'disconnected',
    CONNECTING = 'connecting',
    CONNECTED = 'connected',
    CLOSING = 'closing',
    RECONNECTING = 'reconnecting',
    ERROR = 'error'
}

/**
 * Creates a WebSocket service with default configuration
 *
 * @returns WebSocket service instance
 */
export function createDefaultWebSocketService(): IWebSocketService {
    const config: WebSocketConfig = {
        url: '',
        reconnectInterval: 3000,
        maxReconnectAttempts: 5,
        timeout: 10000
    };

    return createWebSocketService(config);
}

/**
 * Creates a WebSocket service with custom configuration
 *
 * @param config - WebSocket configuration
 * @returns WebSocket service instance
 */
export function createWebSocketService(config: WebSocketConfig): IWebSocketService {
    return new WebSocketServiceImplementation(config);
}

/**
 * Creates a WebSocket service with dependency injection
 *
 * @param container - DI container
 * @param config - WebSocket configuration
 * @returns WebSocket service instance
 */
export function createWebSocketServiceFromDI(_container: Container, config?: WebSocketConfig): IWebSocketService {
    const finalConfig = { ...getDefaultWebSocketConfig(), ...config };
    return new WebSocketServiceImplementation(finalConfig);
}

/**
 * Creates a mock WebSocket service for testing
 *
 * @param config - Optional mock configuration
 * @returns Mock WebSocket service instance
 */
export function createMockWebSocketService(config?: Partial<WebSocketConfig>): IWebSocketService {
    return new MockWebSocketService(config);
}

/**
 * Creates a WebSocket service for specific environment
 *
 * @param environment - Environment name
 * @returns WebSocket service instance
 */
export function createWebSocketServiceForEnvironment(environment: 'development' | 'production' | 'test'): IWebSocketService {
    const configs = {
        development: {
            url: 'ws://localhost:8080/ws',
            reconnectInterval: 1000,
            maxReconnectAttempts: 10,
            timeout: 5000
        },
        production: {
            url: 'wss://api.quietspace.com/ws',
            reconnectInterval: 3000,
            maxReconnectAttempts: 5,
            timeout: 10000
        },
        test: {
            url: 'ws://test.quietspace.com/ws',
            reconnectInterval: 500,
            maxReconnectAttempts: 3,
            timeout: 2000
        }
    };

    return createWebSocketService(configs[environment]);
}

/**
 * Creates an authenticated WebSocket service
 *
 * @param token - Authentication token
 * @param config - WebSocket configuration
 * @returns Authenticated WebSocket service instance
 */
export function createAuthenticatedWebSocketService(token: string, config?: WebSocketConfig): IWebSocketService {
    const finalConfig = { ...getDefaultWebSocketConfig(), ...config };
    return new AuthenticatedWebSocketService(token, finalConfig);
}

/**
 * Creates a WebSocket service with custom message handlers
 *
 * @param handlers - Custom message handlers
 * @param config - WebSocket configuration
 * @returns WebSocket service instance
 */
export function createWebSocketServiceWithHandlers(
    handlers: Record<string, (message: WebSocketMessage) => void>,
    config?: WebSocketConfig
): IWebSocketService {
    const service = createWebSocketService(config || getDefaultWebSocketConfig());

    // Register custom handlers
    Object.entries(handlers).forEach(([event, handler]) => {
        service.subscribe(event, handler);
    });

    return service;
}

/**
 * Gets default WebSocket configuration
 *
 * @returns Default WebSocket configuration
 */
export function getDefaultWebSocketConfig(): WebSocketConfig {
    return {
        url: '',
        reconnectInterval: 3000,
        maxReconnectAttempts: 5,
        timeout: 10000,
        protocols: ['websocket']
    };
}

// Implementation classes
class WebSocketServiceImplementation implements IWebSocketService {
    private readonly config: WebSocketConfig;
    private ws: WebSocket | null = null;
    private state: WebSocketState = WebSocketState.DISCONNECTED;
    private readonly subscribers: Map<string, Set<(message: WebSocketMessage) => void>> = new Map();
    private reconnectAttempts = 0;
    // Timer for reconnection attempts (reserved for future use)
    // private _reconnectTimer: NodeJS.Timeout | null = null;

    constructor(config: WebSocketConfig) {
        this.config = { ...getDefaultWebSocketConfig(), ...config };
    }

    async connect(): Promise<void> {
        if (this.state === WebSocketState.CONNECTED || this.state === WebSocketState.CONNECTING) {
            return;
        }

        this.state = WebSocketState.CONNECTING;

        try {
            this.ws = new WebSocket(this.config.url, this.config.protocols);

            this.ws.onopen = () => {
                this.state = WebSocketState.CONNECTED;
                this.reconnectAttempts = 0;
                this.emit({ type: 'connected', data: {}, timestamp: Date.now() });
            };

            this.ws.onmessage = (event) => {
                try {
                    const message: WebSocketMessage = JSON.parse(event.data);
                    this.emit(message);
                } catch (error) {
                    console.error('Failed to parse WebSocket message:', error);
                }
            };

            this.ws.onclose = () => {
                this.state = WebSocketState.DISCONNECTED;
                this.emit({ type: 'disconnected', data: {}, timestamp: Date.now() });

                // Attempt reconnection if not manual disconnect
                if (this.reconnectAttempts < (this.config.maxReconnectAttempts ?? 5)) {
                    this.handleReconnect();
                }
            };

            this.ws.onerror = (_error) => {
                this.state = WebSocketState.ERROR;
                this.emit({ type: 'error', data: {}, timestamp: Date.now() });
            };
        } catch (error) {
            this.state = WebSocketState.ERROR;
            throw error;
        }
    }

    async disconnect(): Promise<void> {
        if (this.ws) {
            this.ws.close();
            this.ws = null;
        }
        this.state = WebSocketState.DISCONNECTED;
    }

    async send(message: WebSocketMessage): Promise<void> {
        if (!this.ws || this.state !== WebSocketState.CONNECTED) {
            throw new Error('WebSocket not connected');
        }

        this.ws.send(JSON.stringify(message));
    }

    subscribe(feature: string, listener: (message: WebSocketMessage) => void): () => void {
        if (!this.subscribers.has(feature)) {
            this.subscribers.set(feature, new Set());
        }

        this.subscribers.get(feature)!.add(listener);

        return () => {
            const subscribers = this.subscribers.get(feature);
            if (subscribers) {
                subscribers.delete(listener);
            }
        };
    }

    unsubscribe(feature: string): void {
        this.subscribers.delete(feature);
    }

    isConnected(): boolean {
        return this.state === WebSocketState.CONNECTED;
    }

    getState(): WebSocketState {
        return this.state;
    }

    getConnectionInfo(): WebSocketConnectionInfo {
        return {
            state: this.state,
            url: this.config.url,
            status: this.state === WebSocketState.CONNECTED ? 1 : 0,
            reconnectCount: this.reconnectAttempts
        };
    }

    ping(): Promise<number> {
        const startTime = Date.now();
        return this.send({ type: 'ping', data: { timestamp: startTime }, timestamp: startTime }).then(() => Date.now() - startTime);
    }

    private emit(message: WebSocketMessage): void {
        this.subscribers.forEach((listeners, feature) => {
            if (message.feature === feature) {
                listeners.forEach(listener => listener(message));
            }
        });
    }

    private handleReconnect(): void {
        if (this.state === WebSocketState.RECONNECTING) {
            return;
        }

        this.state = WebSocketState.RECONNECTING;
        this.reconnectAttempts++;

        // Reconnection timer would be set up here
        // this._reconnectTimer = setTimeout(() => {
        //     this.connect();
        // }, this.config.reconnectInterval);
    }
}

class MockWebSocketService implements IWebSocketService {
    private readonly config: Partial<WebSocketConfig>;
    private state: WebSocketState = WebSocketState.DISCONNECTED;
    private readonly subscribers: Map<string, Set<(message: WebSocketMessage) => void>> = new Map();
    private connected = false;

    constructor(config?: Partial<WebSocketConfig>) {
        this.config = config || {};
    }

    async connect(): Promise<void> {
        this.state = WebSocketState.CONNECTING;

        // Simulate connection delay
        await new Promise(resolve => setTimeout(resolve, 100));

        this.connected = true;
        this.state = WebSocketState.CONNECTED;
        this.emit({ type: 'connected', data: {}, timestamp: Date.now() });
    }

    async disconnect(): Promise<void> {
        this.connected = false;
        this.state = WebSocketState.DISCONNECTED;
        this.emit({ type: 'disconnected', data: {}, timestamp: Date.now() });
    }

    async send(message: WebSocketMessage): Promise<void> {
        if (!this.connected) {
            throw new Error('Mock WebSocket is not connected');
        }

        // Simulate message sending
        console.log('Mock WebSocket sending:', message);
    }

    subscribe(feature: string, listener: (message: WebSocketMessage) => void): () => void {
        if (!this.subscribers.has(feature)) {
            this.subscribers.set(feature, new Set());
        }

        this.subscribers.get(feature)!.add(listener);

        return () => {
            const subscribers = this.subscribers.get(feature);
            if (subscribers) {
                subscribers.delete(listener);
            }
        };
    }

    unsubscribe(feature: string): void {
        this.subscribers.delete(feature);
    }

    isConnected(): boolean {
        return this.connected;
    }

    getState(): WebSocketState {
        return this.state;
    }

    getConnectionInfo(): WebSocketConnectionInfo {
        // Map WebSocketState to WebSocketStatus
        let status: WebSocketStatus;
        switch (this.state) {
            case WebSocketState.CONNECTING:
                status = WebSocketStatus.CONNECTING;
                break;
            case WebSocketState.CONNECTED:
                status = WebSocketStatus.OPEN;
                break;
            case WebSocketState.CLOSING:
                status = WebSocketStatus.CLOSING;
                break;
            case WebSocketState.DISCONNECTED:
            case WebSocketState.ERROR:
            case WebSocketState.RECONNECTING:
            default:
                status = WebSocketStatus.CLOSED;
                break;
        }

        return {
            state: this.state,
            status,
            url: this.config.url || ''
        };
    }

    ping(): Promise<number> {
        const startTime = Date.now();
        this.emit({ type: 'ping', data: { timestamp: startTime }, timestamp: startTime });
        return Promise.resolve(Date.now() - startTime);
    }

    private emit(message: WebSocketMessage): void {
        this.subscribers.forEach((listeners, feature) => {
            if (message.data === feature) {
                listeners.forEach(listener => listener(message));
            }
        });
    }
}

class AuthenticatedWebSocketService extends WebSocketServiceImplementation {
    private readonly token: string;
    // Authentication configuration (reserved for future use)
    // private readonly authConfig: WebSocketConfig;

    constructor(token: string, config: WebSocketConfig) {
        super(config);
        this.token = token;
        // this.authConfig = { ...config };
    }

    async connect(): Promise<void> {
        // Add authentication to URL or headers
        // Note: Configuration with authentication token would be implemented here
        // const finalConfig = {
        //     ...this.authConfig,
        //     url: `${this.authConfig.url}?token=${this.token}`
        // };

        // Would implement actual authentication logic here
        await super.connect();
    }

    async send(message: WebSocketMessage): Promise<void> {
        // Add authentication token to message
        const authenticatedMessage = {
            ...message,
            token: this.token
        };

        await super.send(authenticatedMessage);
    }
}
