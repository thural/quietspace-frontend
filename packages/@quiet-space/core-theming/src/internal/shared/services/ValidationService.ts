/**
 * @internal
 * Internal use only - not part of public API
 */

//**
 * @internal
 * Internal use only - not part of public API
 */
/
/**
 * Validation Service Wrapper
 *
 * Provides centralized validation handling across the theme system.
 * Eliminates repeated validation patterns and ensures consistent validation logic.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ThemeTokens } from '../../public/tokens';
import type { ValidationResult } from '../../public/validation/ThemeValidators';
import type { IThemeValidator } from '../../public/validation/IThemeValidator';
import { IErrorHandler, errorHandler } from './ErrorHandler';

/**
 * Validation Service Interface
 */
export interface IValidationService {
    validateAndHandle(tokens: ThemeTokens, context: string): ValidationResult;
    validateWithFallback(tokens: ThemeTokens, fallback: ThemeTokens, context: string): ThemeTokens;
    isValid(tokens: ThemeTokens): boolean;
    getValidationErrors(tokens: ThemeTokens): string[];
}

/**
 * Validation Service Implementation
 */
export class ValidationService implements IValidationService {
    constructor(
        private readonly validator: IThemeValidator,
        private readonly errorhandler: IErrorHandler = errorHandler
    ) { }

    /**
     * Validate and handle errors consistently
     */
    public validateAndHandle(tokens: ThemeTokens, context: string): ValidationResult {
        const validation = this.validator.validateTheme(tokens);
        this.errorhandler.handleValidationError(context, 'Theme validation failed', validation.errors);
        return validation;
    }

    /**
     * Validate with fallback on failure
     */
    public validateWithFallback(tokens: ThemeTokens, fallback: ThemeTokens, context: string): ThemeTokens {
        try {
            const validation = this.validator.validateTheme(tokens);
            if (validation.isValid) {
                return tokens;
            }
            console.warn(`Validation failed in ${context}, using fallback:`, validation.errors);
            return fallback;
        } catch (error) {
            console.warn(`Validation error in ${context}, using fallback:`, error);
            return fallback;
        }
    }

    /**
     * Quick validation check
     */
    public isValid(tokens: ThemeTokens): boolean {
        try {
            const validation = this.validator.validateTheme(tokens);
            return validation.isValid;
        } catch {
            return false;
        }
    }

    /**
     * Get validation errors without throwing
     */
    public getValidationErrors(tokens: ThemeTokens): string[] {
        try {
            const validation = this.validator.validateTheme(tokens);
            return validation.errors || [];
        } catch (error) {
            return [error instanceof Error ? error.message : 'Unknown validation error'];
        }
    }

    /**
     * Validate partial tokens
     */
    public validatePartial(tokens: Partial<ThemeTokens>, context: string): ValidationResult {
        // Create a minimal valid theme for partial validation
        const minimalTheme: ThemeTokens = this.createMinimalTheme();
        const mergedTheme = { ...minimalTheme, ...tokens } as ThemeTokens;
        return this.validateAndHandle(mergedTheme, context);
    }

    /**
     * Create minimal valid theme for validation
     */
    private createMinimalTheme(): ThemeTokens {
        return {
            colors: {
                primary: '#000000',
                brand: { 50: '#f0f0f0', 100: '#e0e0e0', 200: '#d0d0d0', 300: '#c0c0c0', 400: '#b0b0b0', 500: '#a0a0a0', 600: '#909090', 700: '#808080', 800: '#707070', 900: '#606060', 950: '#505050' },
                semantic: { success: '#10b981', warning: '#f59e0b', error: '#ef4444', info: '#3b82f6' },
                neutral: { 50: '#f9fafb', 100: '#f3f4f6', 200: '#e5e7eb', 300: '#d1d5db', 400: '#9ca3af', 500: '#6b7280', 600: '#4b5563', 700: '#374151', 800: '#1f2937', 900: '#111827', 950: '#030712' },
                background: { primary: '#ffffff', secondary: '#f9fafb', tertiary: '#f3f4f6', overlay: 'rgba(0,0,0,0.5)', transparent: 'transparent' },
                text: { primary: '#111827', secondary: '#6b7280', tertiary: '#9ca3af', inverse: '#ffffff' },
                border: { light: '#e5e7eb', medium: '#d1d5db', dark: '#9ca3af' }
            },
            typography: {
                fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'], serif: ['Georgia', 'serif'], mono: ['JetBrains Mono', 'monospace'] },
                fontSize: { xs: '0.75rem', sm: '0.875rem', base: '1rem', lg: '1.125rem', xl: '1.25rem', '2xl': '1.5rem', '3xl': '1.875rem', '4xl': '2.25rem', '5xl': '3rem', '6xl': '3.75rem' },
                fontWeight: { thin: '100', extralight: '200', light: '300', normal: '400', medium: '500', semibold: '600', bold: '700', extrabold: '800', black: '900' },
                lineHeight: { tight: '1.25', snug: '1.375', normal: '1.5', relaxed: '1.625', loose: '2' },
                letterSpacing: { tighter: '-0.025em', tight: '-0.0125em', normal: '0', wide: '0.0125em', wider: '0.025em', widest: '0.05em' }
            },
            spacing: { xxs: '0.125rem', xs: '0.25rem', sm: '0.5rem', md: '1rem', lg: '1.5rem', xl: '2rem', xxl: '3rem', '3xl': '4rem', '4xl': '5rem', '5xl': '6rem', '6xl': '8rem' },
            shadows: {
                sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
                '2xl': '0 25px 50px -10px rgba(0, 0, 0, 0.1)',
                inner: 'inset 0 2px 4px rgba(0, 0, 0.05)'
            },
            breakpoints: { xs: '0', sm: '640px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1536px' },
            radius: { none: '0', sm: '0.125rem', md: '0.25rem', lg: '0.5rem', xl: '1rem', full: '9999px', round: '50%' },
            border: { none: 'none', hairline: '1px solid #e5e7eb', xs: '1px solid #e5e7eb', sm: '1px solid #d1d5db', md: '1px solid #9ca3af', lg: '2px solid #9ca3af', xl: '3px solid #6b7280', '2xl': '4px solid #4b5563' },
            size: {
                skeleton: { minWidth: '2.5rem', height: '1rem' },
                avatar: { xs: '1.5rem', sm: '2rem', md: '2.5rem', lg: '3rem' },
                messageCard: { maxWidth: '32rem' },
                modal: {
                    small: { maxWidth: '20rem', width: '100%' },
                    medium: { maxWidth: '32rem', width: '100%' },
                    large: { maxWidth: '48rem', width: '100%' },
                    fullscreen: { maxWidth: '100vw', width: '100vw', height: '100vh' }
                }
            },
            animation: {
                animationsEnabled: true,
                duration: { fast: '150ms', normal: '200ms', slow: '300ms' },
                easing: { ease: 'ease', easeIn: 'ease-in', easeOut: 'ease-out', easeInOut: 'ease-in-out' }
            }
        };
    }
}

/**
 * Factory function for creating validation service
 */
export function createValidationService(validator: IThemeValidator): IValidationService {
    return new ValidationService(validator);
}
