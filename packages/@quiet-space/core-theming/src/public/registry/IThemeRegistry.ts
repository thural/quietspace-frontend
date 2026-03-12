/**
 * Theme Registry Interface
 *
 * Interface for theme registration and retrieval operations.
 * Provides centralized theme management functionality.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ThemeTokens } from '../public/tokens';

/**
 * Theme Registry Interface
 * 
 * Manages theme registration, storage, and retrieval operations.
 */
export interface IThemeRegistry {
    /**
     * Register a theme configuration
     */
    register(name: string, config: Partial<ThemeTokens>): void;
    
    /**
     * Get a registered theme configuration
     */
    get(name: string): Partial<ThemeTokens> | undefined;
    
    /**
     * Check if a theme is registered
     */
    has(name: string): boolean;
    
    /**
     * Remove a registered theme
     */
    remove(name: string): boolean;
    
    /**
     * List all registered theme names
     */
    list(): string[];
    
    /**
     * Clear all registered themes
     */
    clear(): void;
}
