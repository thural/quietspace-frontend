/**
 * Theme Validator
 *
 * Validates theme tokens and structure.
 * Single responsibility: Theme validation only.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ThemeTokens } from '../tokens';
import { TokenValidator, type ValidationResult } from '../validation/ThemeValidators';
import { ThemeErrorFactory } from '../errors/ThemeErrorFactory';

/**
 * Theme Validator Interface
 */
export interface IThemeValidator {
    validateTheme(theme: ThemeTokens): ValidationResult;
    validateStructure(theme: ThemeTokens): string[];
    validateCompleteness(theme: ThemeTokens): string[];
    isValid(theme: ThemeTokens): boolean;
}

/**
 * Theme Validator Implementation
 * 
 * Validates theme tokens with single responsibility.
 */
export class ThemeValidator implements IThemeValidator {
    /**
     * Validate complete theme
     */
    public validateTheme(theme: ThemeTokens): ValidationResult {
        try {
            return TokenValidator.validateThemeTokens(theme);
        } catch (error) {
            throw ThemeErrorFactory.fromUnknown(error, 'ThemeValidator.validateTheme');
        }
    }

    /**
     * Validate theme structure
     */
    public validateStructure(theme: ThemeTokens): string[] {
        const errors: string[] = [];

        if (!theme || typeof theme !== 'object') {
            errors.push('Theme must be a valid object');
            return errors;
        }

        // Validate required sections
        const requiredSections = ['colors', 'spacing', 'typography'];
        for (const section of requiredSections) {
            if (!theme[section as keyof ThemeTokens]) {
                errors.push(`Missing required theme section: ${section}`);
            }
        }

        // Validate section structures
        if (theme.colors) {
            errors.push(...this.validateColorsStructure(theme.colors));
        }

        if (theme.spacing) {
            errors.push(...this.validateSpacingStructure(theme.spacing));
        }

        if (theme.typography) {
            errors.push(...this.validateTypographyStructure(theme.typography));
        }

        return errors;
    }

    /**
     * Validate theme completeness
     */
    public validateCompleteness(theme: ThemeTokens): string[] {
        return TokenValidator.validateThemeCompleteness(theme);
    }

    /**
     * Quick validation check
     */
    public isValid(theme: ThemeTokens): boolean {
        const validation = this.validateTheme(theme);
        return validation.isValid;
    }

    /**
     * Validate colors structure
     */
    private validateColorsStructure(colors: ThemeTokens['colors']): string[] {
        const errors: string[] = [];

        if (!colors || typeof colors !== 'object') {
            errors.push('Colors must be a valid object');
            return errors;
        }

        // Check for essential color categories
        const requiredCategories = ['brand', 'semantic', 'neutral'];
        for (const category of requiredCategories) {
            if (!(category in colors)) {
                errors.push(`Missing required color category: ${category}`);
            }
        }

        return errors;
    }

    /**
     * Validate spacing structure
     */
    private validateSpacingStructure(spacing: ThemeTokens['spacing']): string[] {
        const errors: string[] = [];

        if (!spacing || typeof spacing !== 'object') {
            errors.push('Spacing must be a valid object');
            return errors;
        }

        // Check for essential spacing values
        const requiredValues = ['xs', 'sm', 'md', 'lg', 'xl'];
        for (const value of requiredValues) {
            if (!(value in spacing)) {
                errors.push(`Missing required spacing value: ${value}`);
            }
        }

        return errors;
    }

    /**
     * Validate typography structure
     */
    private validateTypographyStructure(typography: ThemeTokens['typography']): string[] {
        const errors: string[] = [];

        if (!typography || typeof typography !== 'object') {
            errors.push('Typography must be a valid object');
            return errors;
        }

        // Check for essential typography properties
        if (!typography.fontSize) {
            errors.push('Missing required typography property: fontSize');
        }

        if (!typography.fontFamily) {
            errors.push('Missing required typography property: fontFamily');
        }

        return errors;
    }

    /**
     * Validate theme for production readiness
     */
    public validateForProduction(theme: ThemeTokens): ValidationResult {
        const baseValidation = this.validateTheme(theme);
        const structureErrors = this.validateStructure(theme);

        const allErrors = [...baseValidation.errors, ...structureErrors];
        const allWarnings = [...baseValidation.warnings];

        // Add production-specific checks
        if (this.hasDefaultValues(theme)) {
            allWarnings.push('Theme contains default values, consider customizing for production');
        }

        if (!this.hasAccessibilityFeatures(theme)) {
            allWarnings.push('Theme lacks accessibility features, consider adding contrast ratios');
        }

        return {
            isValid: allErrors.length === 0,
            errors: allErrors,
            warnings: allWarnings
        };
    }

    /**
     * Check if theme has default values
     */
    private hasDefaultValues(theme: ThemeTokens): boolean {
        // Simple check for common default patterns
        const defaultPatterns = ['#000', '#fff', '16px', '1rem'];
        const themeString = JSON.stringify(theme);
        
        return defaultPatterns.some(pattern => themeString.includes(pattern));
    }

    /**
     * Check if theme has accessibility features
     */
    private hasAccessibilityFeatures(theme: ThemeTokens): boolean {
        // Check for accessibility-related properties
        return !!(theme.colors?.contrast || theme.accessibility);
    }

    /**
     * Get validation summary
     */
    public getValidationSummary(theme: ThemeTokens): {
        score: number;
        level: 'EXCELLENT' | 'GOOD' | 'FAIR' | 'POOR';
        issues: string[];
    } {
        const validation = this.validateTheme(theme);
        const structureErrors = this.validateStructure(theme);
        const totalIssues = validation.errors.length + structureErrors.length;

        const score = Math.max(0, 100 - (totalIssues * 10));
        
        let level: 'EXCELLENT' | 'GOOD' | 'FAIR' | 'POOR';
        if (score >= 90) level = 'EXCELLENT';
        else if (score >= 75) level = 'GOOD';
        else if (score >= 60) level = 'FAIR';
        else level = 'POOR';

        return {
            score,
            level,
            issues: [...validation.errors, ...structureErrors]
        };
    }
}

/**
 * Export singleton instance for convenience
 */
export const themeValidator = new ThemeValidator();
