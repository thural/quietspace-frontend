/**
 * Theme Validator Interface
 *
 * Interface for theme validation operations.
 * Provides comprehensive theme structure and token validation.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ThemeTokens } from '../public/tokens';

/**
 * Validation result interface
 */
export interface ValidationResult {
    isValid: boolean;
    errors: string[];
    warnings: string[];
}

/**
 * Theme Validator Interface
 * 
 * Validates theme tokens and structure with comprehensive checks.
 */
export interface IThemeValidator {
    /**
     * Validate a complete theme
     */
    validateTheme(theme: ThemeTokens): ValidationResult;
    
    /**
     * Validate theme structure
     */
    validateStructure(theme: ThemeTokens): string[];
    
    /**
     * Validate theme completeness
     */
    validateCompleteness(theme: ThemeTokens): string[];
    
    /**
     * Quick validation check
     */
    isValid(theme: ThemeTokens): boolean;
    
    /**
     * Validate specific token type
     */
    validateTokenCategory(category: keyof ThemeTokens, tokens: any): string[];
    
    /**
     * Get validation rules
     */
    getValidationRules(): any[];
    
    /**
     * Add custom validation rule
     */
    addValidationRule(rule: any): void;
    
    /**
     * Remove validation rule
     */
    removeValidationRule(ruleName: string): boolean;
}
