/**
 * Theme Merger
 *
 * Handles theme token merging and deep merging operations.
 * Single responsibility: Theme merging only.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ThemeTokens } from '../tokens';

/**
 * Theme Merger Interface
 */
export interface IThemeMerger {
    merge(base: ThemeTokens, override: Partial<ThemeTokens>): ThemeTokens;
    deepMerge<T extends Record<string, any>>(base: T, override: Partial<T>): T;
    clone<T>(obj: T): T;
}

/**
 * Theme Merger Implementation
 * 
 * Handles theme token merging with single responsibility.
 */
export class ThemeMerger implements IThemeMerger {
    /**
     * Merge theme tokens with override
     */
    public merge(base: ThemeTokens, override: Partial<ThemeTokens>): ThemeTokens {
        return this.deepMerge(base as Record<string, any>, override as Record<string, any>) as ThemeTokens;
    }

    /**
     * Deep merge objects recursively
     */
    public deepMerge<T extends Record<string, any>>(base: T, override: Partial<T>): T {
        const result = { ...base };

        for (const key in override) {
            if (override[key] !== undefined) {
                if (this.isObject(override[key]) && this.isObject(result[key])) {
                    result[key] = this.deepMerge(result[key], override[key] as any);
                } else {
                    result[key] = override[key] as any;
                }
            }
        }

        return result;
    }

    /**
     * Clone an object deeply
     */
    public clone<T>(obj: T): T {
        if (obj === null || typeof obj !== 'object') {
            return obj;
        }

        if (obj instanceof Date) {
            return new Date(obj.getTime()) as unknown as T;
        }

        if (Array.isArray(obj)) {
            return obj.map(item => this.clone(item)) as unknown as T;
        }

        return this.deepMerge({} as Record<string, any>, obj as Record<string, any>) as T;
    }

    /**
     * Check if value is an object
     */
    private isObject(value: any): value is Record<string, any> {
        return value !== null && typeof value === 'object' && !Array.isArray(value);
    }

    /**
     * Merge multiple theme tokens
     */
    public mergeMultiple(base: ThemeTokens, ...overrides: Partial<ThemeTokens>[]): ThemeTokens {
        return overrides.reduce((result, override) =>
            this.merge(result as Record<string, any>, override as Record<string, any>) as ThemeTokens
            , base);
    }

    /**
     * Merge with conflict resolution strategy
     */
    public mergeWithStrategy(
        base: ThemeTokens,
        override: Partial<ThemeTokens>,
        strategy: 'override' | 'preserve' | 'merge' = 'override'
    ): ThemeTokens {
        switch (strategy) {
            case 'preserve':
                return base; // Keep base as-is
            case 'merge':
                return this.deepMerge(base, override);
            case 'override':
            default:
                return { ...base, ...override } as ThemeTokens;
        }
    }
}

/**
 * Export singleton instance for convenience
 */
export const themeMerger = new ThemeMerger();
