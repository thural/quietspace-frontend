/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Enhancement Interfaces
 *
 * Interfaces for theme enhancement system with pluggable computers.
 * Provides clean separation between enhancement logic and theme core.
 * 
 * @internal
 * Internal use only - not part of public API
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ThemeTokens } from '../public/tokens';
import type { EnhancedTheme } from '../public/types/ProviderTypes';

/**
 * Enhancement Computer Interface
 * 
 * Defines contract for theme enhancement computers.
 */
export interface IEnhancementComputer {
    /**
     * Computer name for identification
     */
    readonly name: string;

    /**
     * Computer description
     */
    readonly description: string;

    /**
     * Priority order for execution (lower = earlier)
     */
    readonly priority: number;

    /**
     * Check if computer can handle the theme
     */
    canHandle(theme: EnhancedTheme): boolean;

    /**
     * Compute enhanced values for theme
     */
    compute(theme: EnhancedTheme, context?: EnhancementContext): Partial<EnhancedTheme>;

    /**
     * Validate computed values
     */
    validate(values: Partial<EnhancedTheme>): boolean;
}

/**
 * Enhancement Context Interface
 * 
 * Provides context for enhancement operations.
 */
export interface EnhancementContext {
    /**
     * Theme variant being enhanced
     */
    variant: string;

    /**
     * Enhancement mode
     */
    mode: 'full' | 'partial' | 'computed';

    /**
     * Target platform
     */
    platform?: 'web' | 'mobile' | 'native';

    /**
     * Additional metadata
     */
    metadata?: Record<string, any>;
}

/**
 * Enhancement Computer Registry Interface
 * 
 * Manages registration and execution of enhancement computers.
 */
export interface IEnhancementComputerRegistry {
    /**
     * Register an enhancement computer
     */
    register(computer: IEnhancementComputer): void;

    /**
     * Unregister an enhancement computer
     */
    unregister(name: string): boolean;

    /**
     * Get registered computer by name
     */
    get(name: string): IEnhancementComputer | undefined;

    /**
     * Get all registered computers
     */
    getAll(): IEnhancementComputer[];

    /**
     * Get computers that can handle theme
     */
    getCompatible(theme: EnhancedTheme): IEnhancementComputer[];

    /**
     * Execute compatible computers on theme
     */
    execute(theme: EnhancedTheme, context?: EnhancementContext): EnhancedTheme;

    /**
     * Clear all registered computers
     */
    clear(): void;
}
