/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Internal Token Provider Interface
 *
 * Internal abstraction for token operations to reduce cross-layer dependencies.
 * Provides only the essential token operations needed by internal components.
 * 
 * @internal
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ThemeTokens } from '../public/../public/public/tokens';
import type { ValidationResult } from '../public/../public/public/validation/ThemeValidators';

/**
 * Internal Token Provider Interface
 * 
 * Minimal interface for internal token operations.
 * Reduces dependency on shared services.
 */
export interface IInternalTokenProvider {
    /**
     * Get default theme tokens
     */
    getDefaultTokens(): ThemeTokens;

    /**
     * Validate theme tokens
     */
    validateTokens(tokens: Partial<ThemeTokens>): ValidationResult;

    /**
     * Merge theme tokens
     */
    mergeTokens(base: ThemeTokens, override: Partial<ThemeTokens>): ThemeTokens;

    /**
     * Clone theme tokens
     */
    cloneTokens(tokens: ThemeTokens): ThemeTokens;
}

/**
 * Internal Enhancement Provider Interface
 * 
 * Minimal interface for theme enhancement operations.
 * Reduces dependency on shared services.
 */
export interface IInternalEnhancementProvider {
    /**
     * Enhance theme with additional features
     */
    enhance(theme: any): any;

    /**
     * Add utilities to theme
     */
    addUtilities(theme: any): any;

    /**
     * Add computed values to theme
     */
    addComputedValues(theme: any): any;
}

/**
 * Internal Error Provider Interface
 * 
 * Minimal interface for error operations.
 * Reduces dependency on shared services.
 */
export interface IInternalErrorProvider {
    /**
     * Create validation error
     */
    createValidationError(context: string, message: string, errors: any[]): never;

    /**
     * Create composition error
     */
    createCompositionError(message: string, context: string, details?: any): never;

    /**
     * Create generic error
     */
    createError(message: string, context: string, details?: any): never;
}
