/**
 * Theme Event Bus
 *
 * Provides event-driven communication between layers to reduce direct coupling.
 * Implements publish-subscribe pattern for loose coupling.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

/**
 * Theme event types
 */
export enum ThemeEventType {
    THEME_CREATED = 'theme:created',
    THEME_UPDATED = 'theme:updated',
    THEME_VALIDATED = 'theme:validated',
    THEME_ENHANCED = 'theme:enhanced',
    THEME_CACHED = 'theme:cached',
    PERFORMANCE_METRIC = 'performance:metric',
    ERROR_OCCURRED = 'error:occurred',
    PLUGIN_LOADED = 'plugin:loaded',
    PLUGIN_ERROR = 'plugin:error'
}

/**
 * Theme event interface
 */
export interface IThemeEvent {
    type: ThemeEventType;
    payload: any;
    timestamp: Date;
    source: string;
    correlationId?: string;
}

/**
 * Event handler interface
 */
export interface IEventHandler<T = any> {
    (event: IThemeEvent & { payload: T }): void | Promise<void>;
}

/**
 * Event bus interface
 */
export interface IThemeEventBus {
    subscribe<T = any>(eventType: ThemeEventType, handler: IEventHandler<T>): () => void;
    unsubscribe<T = any>(eventType: ThemeEventType, handler: IEventHandler<T>): void;
    publish<T = any>(eventType: ThemeEventType, payload: T, source: string, correlationId?: string): void;
    publishAsync<T = any>(eventType: ThemeEventType, payload: T, source: string, correlationId?: string): Promise<void>;
    clear(): void;
    getHandlerCount(eventType: ThemeEventType): number;
}

/**
 * Theme Event Bus Implementation
 * 
 * Provides event-driven communication between layers.
 * Reduces direct coupling and improves SoC.
 */
export class ThemeEventBus implements IThemeEventBus {
    private static instance: ThemeEventBus;
    private handlers = new Map<ThemeEventType, Set<IEventHandler>>();
    private eventHistory: IThemeEvent[] = [];
    private maxHistorySize: number = 100;

    private constructor() {}

    /**
     * Get singleton instance
     */
    public static getInstance(): ThemeEventBus {
        if (!ThemeEventBus.instance) {
            ThemeEventBus.instance = new ThemeEventBus();
        }
        return ThemeEventBus.instance;
    }

    /**
     * Subscribe to event type
     */
    public subscribe<T = any>(eventType: ThemeEventType, handler: IEventHandler<T>): () => void {
        if (!this.handlers.has(eventType)) {
            this.handlers.set(eventType, new Set());
        }
        
        this.handlers.get(eventType)!.add(handler);
        
        // Return unsubscribe function
        return () => this.unsubscribe(eventType, handler);
    }

    /**
     * Unsubscribe from event type
     */
    public unsubscribe<T = any>(eventType: ThemeEventType, handler: IEventHandler<T>): void {
        const handlers = this.handlers.get(eventType);
        if (handlers) {
            handlers.delete(handler);
            if (handlers.size === 0) {
                this.handlers.delete(eventType);
            }
        }
    }

    /**
     * Publish event synchronously
     */
    public publish<T = any>(eventType: ThemeEventType, payload: T, source: string, correlationId?: string): void {
        const event: IThemeEvent = {
            type: eventType,
            payload,
            timestamp: new Date(),
            source,
            correlationId
        };

        this.addToHistory(event);
        this.notifyHandlers(event);
    }

    /**
     * Publish event asynchronously
     */
    public async publishAsync<T = any>(eventType: ThemeEventType, payload: T, source: string, correlationId?: string): Promise<void> {
        const event: IThemeEvent = {
            type: eventType,
            payload,
            timestamp: new Date(),
            source,
            correlationId
        };

        this.addToHistory(event);
        await this.notifyHandlersAsync(event);
    }

    /**
     * Clear all handlers
     */
    public clear(): void {
        this.handlers.clear();
        this.eventHistory = [];
    }

    /**
     * Get handler count for event type
     */
    public getHandlerCount(eventType: ThemeEventType): number {
        return this.handlers.get(eventType)?.size || 0;
    }

    /**
     * Get event history
     */
    public getEventHistory(): IThemeEvent[] {
        return [...this.eventHistory];
    }

    /**
     * Get recent events by type
     */
    public getRecentEvents(eventType: ThemeEventType, count: number = 10): IThemeEvent[] {
        return this.eventHistory
            .filter(event => event.type === eventType)
            .slice(-count);
    }

    /**
     * Notify handlers synchronously
     */
    private notifyHandlers(event: IThemeEvent): void {
        const handlers = this.handlers.get(event.type);
        if (handlers) {
            for (const handler of handlers) {
                try {
                    handler(event);
                } catch (error) {
                    console.error(`Error in event handler for ${event.type}:`, error);
                }
            }
        }
    }

    /**
     * Notify handlers asynchronously
     */
    private async notifyHandlersAsync(event: IThemeEvent): Promise<void> {
        const handlers = this.handlers.get(event.type);
        if (handlers) {
            const promises = Array.from(handlers).map(async (handler) => {
                try {
                    await handler(event);
                } catch (error) {
                    console.error(`Error in async event handler for ${event.type}:`, error);
                }
            });
            
            await Promise.allSettled(promises);
        }
    }

    /**
     * Add event to history
     */
    private addToHistory(event: IThemeEvent): void {
        this.eventHistory.push(event);
        
        // Limit history size
        if (this.eventHistory.length > this.maxHistorySize) {
            this.eventHistory.shift();
        }
    }
}

/**
 * Event decorator for automatic event publishing
 */
export function EventPublisher(eventType: ThemeEventType, source?: string) {
    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;
        const eventSource = source || `${target.constructor.name}.${propertyKey}`;

        descriptor.value = function (...args: any[]) {
            const result = originalMethod.apply(this, args);
            
            // Publish event after method execution
            const eventBus = ThemeEventBus.getInstance();
            eventBus.publish(eventType, result, eventSource);
            
            return result;
        };

        return descriptor;
    };
}

/**
 * Event subscriber decorator for automatic event handling
 */
export function EventSubscriber(eventType: ThemeEventType) {
    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;
        
        // Subscribe to events when class is instantiated
        const originalConstructor = target.constructor;
        target.constructor = function (...args: any[]) {
            const instance = new originalConstructor(...args);
            
            const eventBus = ThemeEventBus.getInstance();
            eventBus.subscribe(eventType, (event) => {
                originalMethod.call(instance, event);
            });
            
            return instance;
        };

        return descriptor;
    };
}

/**
 * Export singleton instance
 */
export const themeEventBus = ThemeEventBus.getInstance();

/**
 * Utility functions for event handling
 */
export const EventUtils = {
    /**
     * Create correlation ID
     */
    createCorrelationId(): string {
        return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    },

    /**
     * Wait for event
     */
    waitForEvent(eventType: ThemeEventType, timeout: number = 5000): Promise<IThemeEvent> {
        return new Promise((resolve, reject) => {
            const unsubscribe = themeEventBus.subscribe(eventType, (event) => {
                unsubscribe();
                resolve(event);
            });

            setTimeout(() => {
                unsubscribe();
                reject(new Error(`Timeout waiting for event ${eventType}`));
            }, timeout);
        });
    },

    /**
     * Create event filter
     */
    createFilter<T>(predicate: (event: IThemeEvent & { payload: T }) => boolean): IEventHandler<T> {
        return (event) => {
            if (predicate(event)) {
                // Handle filtered event
                console.log('Filtered event:', event);
            }
        };
    }
};
