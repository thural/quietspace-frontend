/**
 * Token Service
 *
 * Provides centralized token management with validation and merging capabilities.
 * Follows dependency injection pattern for testability.
 * Now uses separated validation utilities and token provider for better SoC and DIP compliance.
 * Enhanced with DRY services for consistent error handling and validation.
 */

import type { ThemeTokens } from '../../tokens';
import type { ValidationResult } from '../../validation/ThemeValidators';
import { TokenValidator } from '../../validation/ThemeValidators';
// import { ThemeErrorFactory } from '../../errors/ThemeErrorFactory';
import { ITokenProvider, tokenProviderFactory } from '../../providers/TokenProvider';
import { IErrorHandler, ErrorHandler } from './ErrorHandler';
import { IValidationService, ValidationService } from './ValidationService';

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
// Removed ValidationResult interface to avoid conflict

/**
 * Token Service Implementation
 * 
 * Handles token operations with dependency injection support.
 * Uses DRY services for consistent error handling and validation.
 */
export class TokenService implements ITokenService {
    private readonly validator: TokenValidator;
    private readonly tokenProvider: ITokenProvider;
    private readonly errorHandler: IErrorHandler;
    private readonly validationService: IValidationService;

    constructor(
        tokenProvider?: ITokenProvider,
        errorHandler?: IErrorHandler,
        validationService?: IValidationService
    ) {
        this.tokenProvider = tokenProvider || tokenProviderFactory.createDefaultProvider();
        this.errorHandler = errorHandler || ErrorHandler.getInstance();
        this.validator = new ThemeValidator();
        this.validationService = validationService || new ValidationService(this.validator, this.errorHandler);
    }

    /**
     * Get default theme tokens
     */
    public getDefaultTokens(): ThemeTokens {
        return this.tokenProvider.getDefaultTokens();
    }

    /**
     * Validate theme tokens using centralized validation service
     */
    public validateTokens(tokens: Partial<ThemeTokens>): ValidationResult {
        return this.validationService.validatePartial(tokens, 'TokenService.validateTokens');
    }

    /**
     * Merge theme tokens with validation using centralized error handling
     */
    public mergeTokens(base: ThemeTokens, override: Partial<ThemeTokens>): ThemeTokens {
        return this.errorHandler.wrapWithErrorHandling(
            'TokenService.mergeTokens',
            () => {
                // Validate override tokens first
                const validation = this.validateTokens(override);
                // Deep merge tokens
                return this.deepMerge(base, override);
            }
        )();
    }

    /**
     * Clone theme tokens
     */
    public cloneTokens(tokens: ThemeTokens): ThemeTokens {
        return this.deepMerge(tokens, {});
    }

    /**
     * Deep merge objects with proper type safety
     */
    private deepMerge<T extends Record<string, any>>(base: T, override: Partial<T>): T {
        const result = { ...base };

        for (const key in override) {
            if (override.hasOwnProperty(key)) {
                const overrideValue = override[key];
                const baseValue = result[key];

                if (this.isObject(overrideValue) && this.isObject(baseValue)) {
                    result[key] = this.deepMerge(baseValue, overrideValue);
                } else {
                    result[key] = overrideValue;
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

    /**
     * Get token provider (for testing)
     */
    public getTokenProvider(): ITokenProvider {
        return this.tokenProvider;
    }

    /**
     * Update token provider (for testing)
     */
    public setTokenProvider(tokenProvider: ITokenProvider): void {
        this.tokenProvider = tokenProvider;
    }
}

/**
 * Export singleton instance for convenience
 */
export const tokenService = new TokenService();
