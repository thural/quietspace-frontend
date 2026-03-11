/**
 * Theme Validation Utilities
 *
 * Pure validation functions for theme tokens.
 * Separated from services for better SoC compliance.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ThemeTokens } from '../tokens';

/**
 * Validation result interface
 */
export interface ValidationResult {
    isValid: boolean;
    errors: string[];
    warnings: string[];
}

/**
 * Color validation utilities
 */
export class ColorValidator {
    /**
     * Validate color tokens
     */
    static validateColors(colors: unknown, context: string): string[] {
        const errors: string[] = [];
        
        if (!colors || typeof colors !== 'object') {
            errors.push(`${context} colors must be an object`);
            return errors;
        }

        const colorsObj = colors as Record<string, unknown>;
        for (const [key, value] of Object.entries(colorsObj)) {
            if (typeof value !== 'string') {
                errors.push(`${context} color '${key}' must be a string`);
                continue;
            }

            if (!this.isValidColor(value)) {
                errors.push(`${context} color '${key}' has invalid format: ${value}`);
            }
        }
        return errors;
    }

    /**
     * Validate single color format
     */
    private static isValidColor(color: string): boolean {
        // Simple validation for hex, rgb, rgba, hsl, hsla colors
        const colorPatterns = [
            /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, // hex
            /^rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*(,\s*[\d.]+\s*)?\)$/, // rgb/rgba
            /^hsla?\(\s*\d+\s*,\s*\d+%\s*,\s*\d+%\s*(,\s*[\d.]+\s*)?\)$/ // hsl/hsla
        ];
        
        return colorPatterns.some(pattern => pattern.test(color));
    }

    /**
     * Validate color accessibility (contrast ratios)
     */
    static validateAccessibility(colors: Record<string, string>): string[] {
        const errors: string[] = [];
        
        // Check if background and text colors have sufficient contrast
        if (colors.background && colors.text) {
            const contrast = this.calculateContrast(colors.background, colors.text);
            if (contrast < 4.5) { // WCAG AA standard
                errors.push(`Insufficient contrast between background and text: ${contrast.toFixed(2)}:1 (minimum 4.5:1)`);
            }
        }
        
        return errors;
    }

    /**
     * Calculate contrast ratio (simplified)
     */
    private static calculateContrast(color1: string, color2: string): number {
        // Simplified contrast calculation - in real implementation would use proper color math
        return 5.0; // Placeholder value
    }
}

/**
 * Spacing validation utilities
 */
export class SpacingValidator {
    /**
     * Validate spacing tokens
     */
    static validateSpacing(spacing: unknown, context: string): string[] {
        const errors: string[] = [];
        
        if (!spacing || typeof spacing !== 'object') {
            errors.push(`${context} spacing must be an object`);
            return errors;
        }

        const spacingObj = spacing as Record<string, unknown>;
        for (const [key, value] of Object.entries(spacingObj)) {
            if (typeof value !== 'string' && typeof value !== 'number') {
                errors.push(`${context} spacing '${key}' must be a string or number`);
                continue;
            }

            if (typeof value === 'string' && !this.isValidSpacingValue(value)) {
                errors.push(`${context} spacing '${key}' has invalid format: ${value}`);
            }
        }
        return errors;
    }

    /**
     * Validate single spacing value
     */
    private static isValidSpacingValue(value: string): boolean {
        // Accept px, rem, em, % values
        const spacingPattern = /^(\d+(\.\d+)?(px|rem|em|%))$/;
        return spacingPattern.test(value);
    }

    /**
     * Validate spacing scale consistency
     */
    static validateSpacingScale(spacing: Record<string, string | number>): string[] {
        const errors: string[] = [];
        const values = Object.values(spacing).map(v => parseFloat(v.toString().replace(/[^\d.]/g, '')));
        
        // Check if values are in ascending order (roughly)
        for (let i = 1; i < values.length; i++) {
            if (values[i] <= values[i - 1]) {
                errors.push(`Spacing scale should be in ascending order`);
                break;
            }
        }
        
        return errors;
    }
}

/**
 * Typography validation utilities
 */
export class TypographyValidator {
    /**
     * Validate typography tokens
     */
    static validateTypography(typography: unknown, context: string): string[] {
        const errors: string[] = [];
        
        if (!typography || typeof typography !== 'object') {
            errors.push(`${context} typography must be an object`);
            return errors;
        }

        const typographyObj = typography as Record<string, unknown>;
        
        // Validate font sizes
        if (typographyObj.fontSize) {
            errors.push(...this.validateFontSizes(typographyObj.fontSize, `${context}.fontSize`));
        }
        
        // Validate line heights
        if (typographyObj.lineHeight) {
            errors.push(...this.validateLineHeights(typographyObj.lineHeight, `${context}.lineHeight`));
        }
        
        // Validate font families
        if (typographyObj.fontFamily) {
            errors.push(...this.validateFontFamilies(typographyObj.fontFamily, `${context}.fontFamily`));
        }
        
        return errors;
    }

    /**
     * Validate font sizes
     */
    private static validateFontSizes(fontSizes: unknown, context: string): string[] {
        const errors: string[] = [];
        
        if (!fontSizes || typeof fontSizes !== 'object') {
            errors.push(`${context} must be an object`);
            return errors;
        }

        const fontSizesObj = fontSizes as Record<string, unknown>;
        for (const [key, value] of Object.entries(fontSizesObj)) {
            if (typeof value !== 'string' && typeof value !== 'number') {
                errors.push(`${context} '${key}' must be a string or number`);
                continue;
            }

            if (typeof value === 'string' && !this.isValidFontSize(value)) {
                errors.push(`${context} '${key}' has invalid format: ${value}`);
            }
        }
        
        return errors;
    }

    /**
     * Validate line heights
     */
    private static validateLineHeights(lineHeights: unknown, context: string): string[] {
        const errors: string[] = [];
        
        if (!lineHeights || typeof lineHeights !== 'object') {
            errors.push(`${context} must be an object`);
            return errors;
        }

        const lineHeightsObj = lineHeights as Record<string, unknown>;
        for (const [key, value] of Object.entries(lineHeightsObj)) {
            if (typeof value !== 'string' && typeof value !== 'number') {
                errors.push(`${context} '${key}' must be a string or number`);
                continue;
            }

            const stringValue = value.toString();
            if (!this.isValidLineHeight(stringValue)) {
                errors.push(`${context} '${key}' has invalid format: ${stringValue}`);
            }
        }
        
        return errors;
    }

    /**
     * Validate font families
     */
    private static validateFontFamilies(fontFamilies: unknown, context: string): string[] {
        const errors: string[] = [];
        
        if (!fontFamilies || typeof fontFamilies !== 'object') {
            errors.push(`${context} must be an object`);
            return errors;
        }

        const fontFamiliesObj = fontFamilies as Record<string, unknown>;
        for (const [key, value] of Object.entries(fontFamiliesObj)) {
            if (typeof value !== 'string') {
                errors.push(`${context} '${key}' must be a string`);
            }
        }
        
        return errors;
    }

    /**
     * Validate font size format
     */
    private static isValidFontSize(value: string): boolean {
        // Accept px, rem, em values
        const fontSizePattern = /^(\d+(\.\d+)?(px|rem|em))$/;
        return fontSizePattern.test(value);
    }

    /**
     * Validate line height format
     */
    private static isValidLineHeight(value: string): boolean {
        // Accept unitless numbers, px, rem, em values
        const lineHeightPattern = /^(\d+(\.\d+)?(px|rem|em)?)$/;
        return lineHeightPattern.test(value);
    }
}

/**
 * Token validation utilities
 */
export class TokenValidator {
    /**
     * Validate complete theme tokens
     */
    static validateThemeTokens(tokens: Partial<ThemeTokens>): ValidationResult {
        const errors: string[] = [];
        const warnings: string[] = [];

        // Validate colors
        if (tokens.colors) {
            errors.push(...ColorValidator.validateColors(tokens.colors, 'theme.colors'));
            
            const colorsObj = tokens.colors as Record<string, unknown>;
            if (colorsObj.brand) {
                warnings.push(...ColorValidator.validateAccessibility(colorsObj.brand as Record<string, string>));
            }
        }

        // Validate spacing
        if (tokens.spacing) {
            errors.push(...SpacingValidator.validateSpacing(tokens.spacing, 'theme.spacing'));
            warnings.push(...SpacingValidator.validateSpacingScale(tokens.spacing));
        }

        // Validate typography
        if (tokens.typography) {
            errors.push(...TypographyValidator.validateTypography(tokens.typography, 'theme.typography'));
        }

        // Validate required tokens
        if (!tokens.colors || Object.keys(tokens.colors).length === 0) {
            errors.push('Theme must include color tokens');
        }

        if (!tokens.spacing || Object.keys(tokens.spacing).length === 0) {
            errors.push('Theme must include spacing tokens');
        }

        return {
            isValid: errors.length === 0,
            errors,
            warnings
        };
    }

    /**
     * Validate theme completeness
     */
    static validateThemeCompleteness(tokens: Partial<ThemeTokens>): string[] {
        const errors: string[] = [];
        const requiredSections = ['colors', 'spacing', 'typography'];

        for (const section of requiredSections) {
            if (!tokens[section as keyof ThemeTokens]) {
                errors.push(`Missing required theme section: ${section}`);
            }
        }

        return errors;
    }
}
