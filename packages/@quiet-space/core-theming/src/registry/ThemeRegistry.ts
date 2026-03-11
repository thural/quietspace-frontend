/**
 * Theme Registry
 *
 * Manages theme registration and retrieval.
 * Single responsibility: Theme registration only.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ThemeTokens } from '../tokens';
import type { ThemeConfig } from '../composer';

/**
 * Theme Registry Interface
 */
export interface IThemeRegistry {
    register(name: string, config: Partial<ThemeTokens>): void;
    get(name: string): Partial<ThemeTokens> | undefined;
    has(name: string): boolean;
    remove(name: string): boolean;
    list(): string[];
    clear(): void;
}

/**
 * Theme Registry Implementation
 * 
 * Manages theme registration and retrieval with single responsibility.
 */
export class ThemeRegistry implements IThemeRegistry {
    private readonly themes = new Map<string, Partial<ThemeTokens>>();

    /**
     * Register a theme variant
     */
    public register(name: string, config: Partial<ThemeTokens>): void {
        if (!name || typeof name !== 'string') {
            throw new Error('Theme name must be a non-empty string');
        }

        if (!config || typeof config !== 'object') {
            throw new Error('Theme config must be a valid object');
        }

        this.themes.set(name, { ...config });
    }

    /**
     * Get a registered theme
     */
    public get(name: string): Partial<ThemeTokens> | undefined {
        return this.themes.get(name);
    }

    /**
     * Check if theme is registered
     */
    public has(name: string): boolean {
        return this.themes.has(name);
    }

    /**
     * Remove a registered theme
     */
    public remove(name: string): boolean {
        return this.themes.delete(name);
    }

    /**
     * List all registered theme names
     */
    public list(): string[] {
        return Array.from(this.themes.keys());
    }

    /**
     * Clear all registered themes
     */
    public clear(): void {
        this.themes.clear();
    }

    /**
     * Get registry size
     */
    public size(): number {
        return this.themes.size;
    }

    /**
     * Check if registry is empty
     */
    public isEmpty(): boolean {
        return this.themes.size === 0;
    }
}

/**
 * Export singleton instance for convenience
 */
export const themeRegistry = new ThemeRegistry();
