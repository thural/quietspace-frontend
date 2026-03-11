/**
 * Token Service
 *
 * Provides centralized token management with validation and merging capabilities.
 * Follows dependency injection pattern for testability.
 * Now uses separated validation utilities for better SoC compliance.
 */

import { colors as appColors } from '../../appColors';
import { typography } from '../../appTypography';
import {
    baseSpacing,
    baseShadows,
    baseBreakpoints,
    baseRadius,
    baseBorder,
    baseSize,
    baseAnimation
} from '../../baseTokens';

import type { ThemeTokens } from '../../tokens';
import { TokenValidator } from '../../validation/ThemeValidators';
import { ThemeErrorFactory, ThemeError } from '../../errors/ThemeErrorFactory';

/**
 * Token Service Interface - Dependency Injection
 */
export interface ITokenService {
    getDefaultTokens(): ThemeTokens;
    validateTokens(tokens: Partial<ThemeTokens>): ValidationResult;
    mergeTokens(base: ThemeTokens, override: Partial<ThemeTokens>): ThemeTokens;
    cloneTokens(tokens: ThemeTokens): ThemeTokens;
}

/**
 * Validation Result Interface
 */
export interface ValidationResult {
    isValid: boolean;
    errors: string[];
    warnings: string[];
}

/**
 * Token Service Implementation
 * 
 * Provides centralized token management with validation and merging capabilities.
 * Now delegates validation logic to dedicated validator classes.
 */
export class TokenService implements ITokenService {
    /**
     * Get default theme tokens
     */
    public getDefaultTokens(): ThemeTokens {
        return {
            colors: appColors,
            typography,
            spacing: baseSpacing,
            shadows: baseShadows,
            breakpoints: baseBreakpoints,
            radius: baseRadius,
            border: baseBorder,
            size: baseSize,
            animation: baseAnimation
        };
    }

    /**
     * Validate theme tokens
     */
    public validateTokens(tokens: Partial<ThemeTokens>): ValidationResult {
        try {
            return TokenValidator.validateThemeTokens(tokens);
        } catch (error) {
            throw ThemeErrorFactory.fromUnknown(error, 'TokenService.validateTokens');
        }
    }

    /**
     * Merge theme tokens with validation
     */
    public mergeTokens(base: ThemeTokens, override: Partial<ThemeTokens>): ThemeTokens {
        try {
            // Validate override tokens first
            const validation = this.validateTokens(override);
            if (!validation.isValid) {
                throw ThemeErrorFactory.createValidationError(
                    'TokenService.mergeTokens',
                    'Invalid theme tokens provided for merge',
                    validation.errors
                );
            }

            // Deep merge tokens
            return this.deepMerge(base, override);
        } catch (error) {
            if (error instanceof ThemeError) {
                throw error;
            }
            throw ThemeErrorFactory.fromUnknown(error, 'TokenService.mergeTokens');
        }
    }

    /**
     * Clone theme tokens
     */
    public cloneTokens(tokens: ThemeTokens): ThemeTokens {
        try {
            return JSON.parse(JSON.stringify(tokens));
        } catch (error) {
            throw ThemeErrorFactory.createThemeError(
                'TokenService.cloneTokens',
                'Failed to clone theme tokens',
                'CLONE_ERROR',
                { originalError: error }
            );
        }
    }

    /**
     * Deep merge objects
     */
    private deepMerge<T extends Record<string, any>>(base: T, override: Partial<T>): T {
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
     * Check if value is an object
     */
    private isObject(value: any): value is Record<string, any> {
        return value !== null && typeof value === 'object' && !Array.isArray(value);
    }
}

/**
 * Export singleton instance for convenience
 */
export const tokenService = new TokenService();
