/**
 * Theme Validation Service Interface
 *
 * Interface for theme validation operations.
 * Provides comprehensive validation with configurable rules.
 * 
 * @author QuietSpace Core Theming
 * @version 2.0.0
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
 * Validation rule interface
 */
export interface ValidationRule {
    name: string;
    description: string;
    validate: (theme: ThemeTokens) => ValidationResult;
    category: keyof ThemeTokens | 'global';
}

/**
 * Theme Validation Service Interface
 * 
 * Provides comprehensive theme validation with customizable rules.
 */
export interface IThemeValidationService {
    /**
     * Validate a complete theme
     */
    validateTheme(theme: Partial<ThemeTokens>): Promise<boolean>;
    
    /**
     * Validate theme structure
     */
    validateStructure(theme: ThemeTokens): string[];
    
    /**
     * Get detailed validation result
     */
    getValidationResult(theme: ThemeTokens): ValidationResult;
    
    /**
     * Get validation rules
     */
    getValidationRules(): ValidationRule[];
    
    /**
     * Add validation rule
     */
    addValidationRule(rule: ValidationRule): void;
    
    /**
     * Remove validation rule
     */
    removeValidationRule(ruleName: string): boolean;
    
    /**
     * Validate specific token category
     */
    validateTokenCategory(category: keyof ThemeTokens, tokens: any): ValidationResult;
    
    /**
     * Enable/disable validation
     */
    enableValidation(enabled: boolean): void;
}
