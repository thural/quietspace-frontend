/**
 * Authentication Configuration Loader
 *
 * Loads and merges authentication configuration from multiple sources:
 * 1. Base configuration file
 * 2. Environment-specific configuration file
 * 3. Environment variables (highest priority)
 * 4. Runtime overrides
 */

import { AUTH_ENV_VARS } from './EnvironmentAuthConfig';

/**
 * Configuration file structure
 */
export interface AuthConfigFile {
    provider?: string;
    defaultProvider?: string;
    allowedProviders?: string[];

    featureFlags?: {
        mfaRequired?: boolean;
        encryptionEnabled?: boolean;
        auditEnabled?: boolean;
        rateLimitingEnabled?: boolean;
    };

    token?: {
        refreshInterval?: number;
        expiration?: number;
        maxRetries?: number;
    };

    session?: {
        timeout?: number;
        maxConcurrentSessions?: number;
    };

    security?: {
        maxLoginAttempts?: number;
        lockoutDuration?: number;
        rateLimitWindow?: number;
        rateLimitMaxAttempts?: number;
    };

    environment?: {
        name?: string;
        apiBaseUrl?: string;
        debugMode?: boolean;
    };
}

/**
 * Configuration loader options
 */
export interface ConfigLoaderOptions {
    /** Configuration directory path */
    configDir?: string;

    /** Custom environment variables */
    customEnv?: Record<string, string | undefined>;

    /** Enable environment variable overrides */
    enableEnvOverrides?: boolean;

    /** Environment name */
    environment?: string;
}

/**
 * Configuration loader interface
 */
export interface IAuthConfigLoader {
    loadConfiguration(): Promise<Map<string, any>>;
    getConfiguration(key?: string): any;
    setConfiguration(key: string, value: any): void;
    clearCache(): void;
}

/**
 * Authentication Configuration Loader
 * 
 * Loads and merges configuration from multiple sources with proper caching
 * and environment detection.
 */
export class AuthConfigLoader implements IAuthConfigLoader {
    private configCache: Map<string, any> | null = null;
    private environment: string;

    constructor(options?: ConfigLoaderOptions) {
        this.environment = options?.environment || this.detectEnvironment();
    }

    /**
     * Load configuration from all sources
     */
    async loadConfiguration(): Promise<Map<string, any>> {
        if (this.configCache) {
            return this.configCache;
        }

        const config = new Map<string, any>();

        try {
            // Load base configuration
            const baseConfig = await this.loadBaseConfiguration();
            this.mergeConfig(config, baseConfig);

            // Load environment-specific configuration
            const envConfig = await this.loadEnvironmentConfiguration();
            this.mergeConfig(config, envConfig);

            // Load environment variables
            const envVars = this.loadEnvironmentVariables();
            this.mergeConfig(config, envVars);

            this.configCache = config;
            return config;
        } catch (error) {
            console.error('Failed to load authentication configuration:', error);
            throw error;
        }
    }

    /**
     * Get configuration value
     */
    getConfiguration(key?: string): any {
        if (!this.configCache) {
            throw new Error('Configuration not loaded. Call loadConfiguration() first.');
        }

        if (key) {
            return this.configCache.get(key);
        }

        // Convert Map to object for full config
        const result: any = {};
        this.configCache.forEach((value, k) => {
            result[k] = value;
        });
        return result;
    }

    /**
     * Set configuration value
     */
    setConfiguration(key: string, value: any): void {
        if (!this.configCache) {
            this.configCache = new Map();
        }
        this.configCache.set(key, value);
    }

    /**
     * Clear configuration cache
     */
    clearCache(): void {
        this.configCache = null;
    }

    /**
     * Detect current environment
     */
    private detectEnvironment(): string {
        // Type assertion to bypass TypeScript restriction
        const meta = (globalThis as any).import?.meta;
        if (meta?.env) {
            return meta.env.NODE_ENV || 'development';
        }
        return 'development';
    }

    /**
     * Load base configuration file
     */
    private async loadBaseConfiguration(): Promise<any> {
        try {
            const defaultConfig = {
                provider: 'jwt',
                defaultProvider: 'jwt',
                allowedProviders: ['jwt', 'oauth', 'saml', 'ldap', 'session']
            };
            return defaultConfig;
        } catch (error) {
            console.warn('Failed to load base configuration:', error);
            return {};
        }
    }

    /**
     * Load environment-specific configuration
     */
    private async loadEnvironmentConfiguration(): Promise<any> {
        try {
            const envConfig = {
                name: this.environment,
                debugMode: this.environment === 'development'
            };
            return envConfig;
        } catch (error) {
            console.warn(`Failed to load ${this.environment} configuration:`, error);
            return {};
        }
    }

    /**
     * Load configuration from environment variables
     */
    private loadEnvironmentVariables(): any {
        const config: any = {};

        // Map environment variables to config keys
        Object.entries(AUTH_ENV_VARS).forEach(([key, envVar]) => {
            const value = process.env[envVar];
            if (value !== undefined) {
                config[key] = this.parseValue(value);
            }
        });

        return config;
    }

    /**
     * Merge configuration objects
     */
    private mergeConfig(target: Map<string, any>, source: any): void {
        Object.entries(source).forEach(([key, value]) => {
            if (value !== undefined) {
                target.set(key, value);
            }
        });
    }

    /**
     * Parse environment variable value
     */
    private parseValue(value: string): any {
        // Try to parse as JSON first
        try {
            return JSON.parse(value);
        } catch {
            // If not JSON, try boolean
            if (value.toLowerCase() === 'true') return true;
            if (value.toLowerCase() === 'false') return false;

            // Try number
            const num = parseFloat(value);
            if (!isNaN(num)) return num;

            // Return as string
            return value;
        }
    }
}

/**
 * Factory function to create auth configuration loader
 */
export function createAuthConfigLoader(options?: ConfigLoaderOptions): AuthConfigLoader {
    return new AuthConfigLoader(options);
}

/**
 * Legacy function for backward compatibility
 */
export async function loadAuthConfiguration(options?: ConfigLoaderOptions): Promise<Map<string, any>> {
    const loader = createAuthConfigLoader(options);
    return await loader.loadConfiguration();
}

/**
 * File-based configuration loader for specific use cases
 */
export class FileBasedAuthConfig implements IAuthConfigLoader {
    private filePath: string;
    private cache: Map<string, any> | null = null;

    constructor(filePath: string) {
        this.filePath = filePath;
    }

    async loadConfiguration(): Promise<Map<string, any>> {
        if (this.cache) {
            return this.cache;
        }

        try {
            // In a real implementation, this would read from file system
            // For now, return default configuration
            const config = new Map<string, any>();
            config.set('provider', 'jwt');
            config.set('defaultProvider', 'jwt');
            config.set('allowedProviders', ['jwt', 'oauth', 'saml', 'ldap', 'session']);

            this.cache = config;
            return config;
        } catch (error) {
            console.error(`Failed to load configuration from ${this.filePath}:`, error);
            throw error;
        }
    }

    getConfiguration(key?: string): any {
        if (!this.cache) {
            throw new Error('Configuration not loaded');
        }
        return key ? this.cache.get(key) : this.cache;
    }

    setConfiguration(key: string, value: any): void {
        if (!this.cache) {
            this.cache = new Map();
        }
        this.cache.set(key, value);
    }

    clearCache(): void {
        this.cache = null;
    }
}
