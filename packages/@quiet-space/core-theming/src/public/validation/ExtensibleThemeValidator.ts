/**
 * Extensible Theme Validator
 *
 * Plugin-based validation system with rule registry.
 * Enables adding validation rules without modifying core validator.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ThemeTokens } from '../public/tokens';
import type { ValidationResult } from '../public/validation/ThemeValidators';
import { ThemeErrorFactory } from '../public/errors/ThemeErrorFactory';

/**
 * Validation Rule Interface
 */
export interface IValidationRule {
    /**
     * Rule name for identification
     */
    name: string;

    /**
     * Rule description
     */
    description: string;

    /**
     * Rule priority (higher = executed first)
     */
    priority: number;

    /**
     * Rule category for organization
     */
    category: 'structure' | 'content' | 'accessibility' | 'performance' | 'custom';

    /**
     * Validate theme tokens
     */
    validate(tokens: ThemeTokens): ValidationResult;

    /**
     * Check if rule should run for given context
     */
    shouldRun(context: ValidationContext): boolean;

    /**
     * Configure rule with settings (optional)
     */
    configure?(settings: any): void;
}

/**
 * Validation Context Interface
 */
export interface ValidationContext {
    /**
     * Theme variant being validated
     */
    variant?: string;

    /**
     * Validation mode
     */
    mode: 'strict' | 'lenient' | 'performance';

    /**
     * Enabled categories
     */
    enabledCategories: string[];

    /**
     * Custom validation options
     */
    options: Record<string, any>;
}

/**
 * Validation Rule Registry Interface
 */
export interface IValidationRuleRegistry {
    /**
     * Register a validation rule
     */
    register(rule: IValidationRule): void;

    /**
     * Unregister a validation rule
     */
    unregister(name: string): boolean;

    /**
     * Get rule by name
     */
    getRule(name: string): IValidationRule | undefined;

    /**
     * Get all rules
     */
    getAllRules(): IValidationRule[];

    /**
     * Get rules by category
     */
    getRulesByCategory(category: string): IValidationRule[];

    /**
     * Get rules sorted by priority
     */
    getRulesSortedByPriority(): IValidationRule[];
}

/**
 * Validation Rule Registry Implementation
 */
export class ValidationRuleRegistry implements IValidationRuleRegistry {
    private rules: Map<string, IValidationRule> = new Map();

    public register(rule: IValidationRule): void {
        this.rules.set(rule.name, rule);
    }

    public unregister(name: string): boolean {
        return this.rules.delete(name);
    }

    public getRule(name: string): IValidationRule | undefined {
        return this.rules.get(name);
    }

    public getAllRules(): IValidationRule[] {
        return Array.from(this.rules.values());
    }

    public getRulesByCategory(category: string): IValidationRule[] {
        return this.getAllRules().filter(rule => rule.category === category);
    }

    public getRulesSortedByPriority(): IValidationRule[] {
        return this.getAllRules().sort((a, b) => b.priority - a.priority);
    }
}

/**
 * Base Validation Rule Implementation
 */
export abstract class BaseValidationRule implements IValidationRule {
    public abstract name: string;
    public abstract description: string;
    public abstract priority: number;
    public abstract category: 'structure' | 'content' | 'accessibility' | 'performance' | 'custom';

    public abstract validate(tokens: ThemeTokens): ValidationResult;

    public shouldRun(context: ValidationContext): boolean {
        return context.enabledCategories.includes(this.category);
    }

    protected createResult(isValid: boolean, errors: string[] = [], warnings: string[] = []): ValidationResult {
        return { isValid, errors, warnings };
    }
}

/**
 * Required Sections Validation Rule
 */
export class RequiredSectionsRule extends BaseValidationRule {
    public name = 'RequiredSectionsRule';
    public description = 'Validates that required theme sections are present';
    public priority = 100;
    public category = 'structure' as const;

    private requiredSections = ['colors', 'spacing', 'typography'];

    public validate(tokens: ThemeTokens): ValidationResult {
        const errors: string[] = [];
        const warnings: string[] = [];

        for (const section of this.requiredSections) {
            if (!tokens[section as keyof ThemeTokens]) {
                errors.push(`Missing required theme section: ${section}`);
            }
        }

        return this.createResult(errors.length === 0, errors, warnings);
    }
}

/**
 * Color Format Validation Rule
 */
export class ColorFormatRule extends BaseValidationRule {
    public name = 'ColorFormatRule';
    public description = 'Validates color format and values';
    public priority = 90;
    public category = 'content' as const;

    public validate(tokens: ThemeTokens): ValidationResult {
        const errors: string[] = [];
        const warnings: string[] = [];

        if (tokens.colors) {
            for (const [key, value] of Object.entries(tokens.colors)) {
                if (typeof value !== 'string') {
                    errors.push(`Color '${key}' must be a string`);
                    continue;
                }

                if (!this.isValidColor(value)) {
                    errors.push(`Color '${key}' has invalid format: ${value}`);
                }

                if (this.isContrastLow(value)) {
                    warnings.push(`Color '${key}' may have low contrast: ${value}`);
                }
            }
        }

        return this.createResult(errors.length === 0, errors, warnings);
    }

    private isValidColor(color: string): boolean {
        const hexRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
        const rgbRegex = /^rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)$/;
        const rgbaRegex = /^rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*[\d.]+\s*\)$/;

        return hexRegex.test(color) || rgbRegex.test(color) || rgbaRegex.test(color);
    }

    private isContrastLow(color: string): boolean {
        // Simple heuristic for low contrast colors
        return color === '#ffffff' || color === '#000000' || color === '#888888';
    }
}

/**
 * Spacing Format Validation Rule
 */
export class SpacingFormatRule extends BaseValidationRule {
    public name = 'SpacingFormatRule';
    public description = 'Validates spacing format and consistency';
    public priority = 85;
    public category = 'content' as const;

    public validate(tokens: ThemeTokens): ValidationResult {
        const errors: string[] = [];
        const warnings: string[] = [];

        if (tokens.spacing) {
            for (const [key, value] of Object.entries(tokens.spacing)) {
                if (typeof value !== 'string' && typeof value !== 'number') {
                    errors.push(`Spacing '${key}' must be a string or number`);
                    continue;
                }

                if (typeof value === 'string' && !this.isValidSpacingValue(value)) {
                    errors.push(`Spacing '${key}' has invalid format: ${value}`);
                }
            }
        }

        return this.createResult(errors.length === 0, errors, warnings);
    }

    private isValidSpacingValue(value: string): boolean {
        const pxRegex = /^\d+px$/;
        const remRegex = /^\d+(\.\d+)?rem$/;
        const emRegex = /^\d+(\.\d+)?em$/;

        return pxRegex.test(value) || remRegex.test(value) || emRegex.test(value);
    }
}

/**
 * Typography Format Validation Rule
 */
export class TypographyFormatRule extends BaseValidationRule {
    public name = 'TypographyFormatRule';
    public description = 'Validates typography format and consistency';
    public priority = 80;
    public category = 'content' as const;

    public validate(tokens: ThemeTokens): ValidationResult {
        const errors: string[] = [];
        const warnings: string[] = [];

        if (tokens.typography) {
            // Validate font sizes
            if (tokens.typography.fontSize) {
                for (const [key, value] of Object.entries(tokens.typography.fontSize)) {
                    if (typeof value !== 'string' && typeof value !== 'number') {
                        errors.push(`Font size '${key}' must be a string or number`);
                        continue;
                    }

                    if (typeof value === 'string' && !this.isValidFontSize(value)) {
                        errors.push(`Font size '${key}' has invalid format: ${value}`);
                    }
                }
            }

            // Validate line heights
            if (tokens.typography.lineHeight) {
                for (const [key, value] of Object.entries(tokens.typography.lineHeight)) {
                    if (typeof value !== 'string' && typeof value !== 'number') {
                        errors.push(`Line height '${key}' must be a string or number`);
                        continue;
                    }

                    if (typeof value === 'number' && (value < 1 || value > 3)) {
                        warnings.push(`Line height '${key}' may be unusual: ${value}`);
                    }
                }
            }
        }

        return this.createResult(errors.length === 0, errors, warnings);
    }

    private isValidFontSize(value: string): boolean {
        const pxRegex = /^\d+px$/;
        const remRegex = /^\d+(\.\d+)?rem$/;
        const emRegex = /^\d+(\.\d+)?em$/;

        return pxRegex.test(value) || remRegex.test(value) || emRegex.test(value);
    }
}

/**
 * Extensible Theme Validator Implementation
 */
export class ExtensibleThemeValidator {
    private ruleRegistry: IValidationRuleRegistry;

    constructor(ruleRegistry?: IValidationRuleRegistry) {
        this.ruleRegistry = ruleRegistry || new ValidationRuleRegistry();
        this.registerDefaultRules();
    }

    /**
     * Validate theme with extensible rules
     */
    public validateTheme(tokens: ThemeTokens, context?: Partial<ValidationContext>): ValidationResult {
        const validationContext: ValidationContext = {
            variant: undefined,
            mode: 'strict',
            enabledCategories: ['structure', 'content', 'accessibility', 'performance', 'custom'],
            options: {},
            ...context
        };

        try {
            const allErrors: string[] = [];
            const allWarnings: string[] = [];

            // Get rules sorted by priority
            const rules = this.ruleRegistry.getRulesSortedByPriority();

            // Execute rules
            for (const rule of rules) {
                if (rule.shouldRun(validationContext)) {
                    const result = rule.validate(tokens);

                    if (!result.isValid) {
                        allErrors.push(...result.errors);
                    }

                    allWarnings.push(...result.warnings);
                }
            }

            return {
                isValid: allErrors.length === 0,
                errors: allErrors,
                warnings: allWarnings
            };

        } catch (error) {
            throw ThemeErrorFactory.fromUnknown(error, 'ExtensibleThemeValidator.validateTheme');
        }
    }

    /**
     * Validate theme structure only
     */
    public validateStructure(tokens: ThemeTokens): string[] {
        const context: ValidationContext = {
            mode: 'strict',
            enabledCategories: ['structure'],
            options: {}
        };

        const result = this.validateTheme(tokens, context);
        return result.errors;
    }

    /**
     * Add validation rule
     */
    public addRule(rule: IValidationRule): void {
        this.ruleRegistry.register(rule);
    }

    /**
     * Remove validation rule
     */
    public removeRule(name: string): boolean {
        return this.ruleRegistry.unregister(name);
    }

    /**
     * Get rule registry
     */
    public getRuleRegistry(): IValidationRuleRegistry {
        return this.ruleRegistry;
    }

    /**
     * Register default validation rules
     */
    private registerDefaultRules(): void {
        this.ruleRegistry.register(new RequiredSectionsRule());
        this.ruleRegistry.register(new ColorFormatRule());
        this.ruleRegistry.register(new SpacingFormatRule());
        this.ruleRegistry.register(new TypographyFormatRule());
    }
}

/**
 * Export default validator instance
 */
export const extensibleThemeValidator = new ExtensibleThemeValidator();
