/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Generic Singleton Factory
 *
 * Provides centralized singleton pattern implementation across the theme system.
 * Eliminates repeated singleton patterns and ensures consistent singleton management.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

/**
 * Generic singleton factory interface
 */
export interface ISingletonFactory {
    create<T extends new (...args: any[]) => any>(constructor: T): () => InstanceType<T>;
    getInstance<T extends new (...args: any[]) => any>(constructor: T): InstanceType<T>;
    clear<T extends new (...args: any[]) => any>(constructor: T): void;
    clearAll(): void;
    has<T extends new (...args: any[]) => any>(constructor: T): boolean;
}

/**
 * Generic Singleton Factory Implementation
 */
export class SingletonFactory implements ISingletonFactory {
    private static instance: SingletonFactory;
    private instances = new Map<any, any>();

    private constructor() { }

    /**
     * Get singleton factory instance
     */
    public static getInstance(): SingletonFactory {
        if (!SingletonFactory.instance) {
            SingletonFactory.instance = new SingletonFactory();
        }
        return SingletonFactory.instance;
    }

    /**
     * Create singleton getter function
     */
    public create<T extends new (...args: any[]) => any>(constructor: T): () => InstanceType<T> {
        return (): InstanceType<T> => {
            if (!this.instances.has(constructor)) {
                this.instances.set(constructor, new constructor());
            }
            return this.instances.get(constructor);
        };
    }

    /**
     * Get singleton instance directly
     */
    public getInstance<T extends new (...args: any[]) => any>(constructor: T): InstanceType<T> {
        if (!this.instances.has(constructor)) {
            this.instances.set(constructor, new constructor());
        }
        return this.instances.get(constructor);
    }

    /**
     * Clear singleton instance
     */
    public clear<T extends new (...args: any[]) => any>(constructor: T): void {
        this.instances.delete(constructor);
    }

    /**
     * Clear all singleton instances
     */
    public clearAll(): void {
        this.instances.clear();
    }

    /**
     * Check if singleton instance exists
     */
    public has<T extends new (...args: any[]) => any>(constructor: T): boolean {
        return this.instances.has(constructor);
    }

    /**
     * Get all singleton instances (for debugging)
     */
    public getAllInstances(): Map<any, any> {
        return new Map(this.instances);
    }

    /**
     * Get singleton count
     */
    public getCount(): number {
        return this.instances.size;
    }
}

/**
 * Decorator for singleton classes
 */
export function Singleton<T extends new (...args: any[]) => any>(constructor: T) {
    return class extends constructor {
        private static _instance: InstanceType<T> | null = null;

        static getInstance(): InstanceType<T> {
            if (!this._instance) {
                this._instance = new constructor() as InstanceType<T>;
            }
            return this._instance!;
        }

        static clearInstance(): void {
            this._instance = null;
        }

        static hasInstance(): boolean {
            return this._instance !== null;
        }
    };
}

/**
 * Function decorator for singleton methods
 */
export function singletonMethod() {
    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;
        const instances = new Map<string, any>();

        descriptor.value = function (...args: any[]) {
            const key = `${target.constructor.name}.${propertyKey}`;

            if (!instances.has(key)) {
                instances.set(key, originalMethod.apply(this, args));
            }

            return instances.get(key);
        };

        return descriptor;
    };
}

/**
 * Memoization decorator for method results
 */
export function memoize() {
    return function (_target: any, _propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;
        const cache = new Map<string, any>();

        descriptor.value = function (...args: any[]) {
            const key = JSON.stringify(args);

            if (cache.has(key)) {
                return cache.get(key);
            }

            const result = originalMethod.apply(this, args);
            cache.set(key, result);
            return result;
        };

        return descriptor;
    };
}

/**
 * Lazy initialization decorator
 */
export function lazy<T extends new (...args: any[]) => any>() {
    return function (_target: any, _propertyKey: string, descriptor: PropertyDescriptor) {
        // TODO: Implement lazy initialization for properties
        let instance: T | null = null;

        const getter = function (this: any) {
            if (instance === null) {
                instance = new descriptor.value();
            }
            return instance;
        };

        return {
            get: getter,
            set: () => {
                // Prevent setting
            }
        };
    };
}

/**
 * Singleton Factory Utilities
 * 
 * Focused on basic singleton patterns for service management.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

/**
 * Export singleton factory instance
 */
export const singletonFactory = SingletonFactory.getInstance();

/**
 * Utility functions for common singleton patterns
 */
export const SingletonUtils = {
    /**
     * Create a simple singleton
     */
    createSimpleSingleton<T extends new (...args: any[]) => any>(constructor: T): () => InstanceType<T> {
        let instance: InstanceType<T> | null = null;

        return (): InstanceType<T> => {
            if (instance === null) {
                instance = new constructor() as InstanceType<T>;
            }
            return instance!;
        };
    },

    /**
     * Create a singleton with reset capability
     */
    createResettableSingleton<T extends new (...args: any[]) => any>(constructor: T): {
        getInstance: () => InstanceType<T>;
        reset: () => void;
        isSet: () => boolean;
    } {
        let instance: InstanceType<T> | null = null;

        return {
            getInstance: (): InstanceType<T> => {
                if (instance === null) {
                    instance = new constructor() as InstanceType<T>;
                }
                return instance!;
            },
            reset: (): void => {
                instance = null;
            },
            isSet: (): boolean => {
                return instance !== null;
            }
        };
    },

    /**
     * Create a singleton with initialization parameters
     */
    createParameterizedSingleton<T extends new (...args: any[]) => any>(constructor: T) {
        let instance: InstanceType<T> | null = null;
        let lastArgs: any[] | null = null;

        const argsEqual = (args1: any[] | null, args2: any[]): boolean => {
            if (args1 === null || args2 === null) return false;
            if (args1.length !== args2.length) return false;
            return args1.every((arg, index) => arg === args2[index]);
        };

        return {
            getInstance: (...args: any[]): any => {
                if (instance === null || !argsEqual(lastArgs, args)) {
                    instance = new constructor(...args);
                    lastArgs = args;
                }
                return instance;
            },
            reset: (): void => {
                instance = null;
                lastArgs = null;
            },
            argsEqual: (args1: any[] | null, args2: any[]): boolean => {
                if (args1 === null || args2 === null) return false;
                if (args1.length !== args2.length) return false;
                return args1.every((arg, index) => arg === args2[index]);
            }
        };
    }
};
