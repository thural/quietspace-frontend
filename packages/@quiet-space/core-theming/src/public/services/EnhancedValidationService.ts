/**
 * Enhanced Validation Service Implementation
 *
 * Handles theme validation with fully configurable rules.
 * Single responsibility: Validation management only.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ThemeTokens } from '../public/tokens';
import type { IValidationRule, ValidationContext } from '../public/validation/ExtensibleThemeValidator';
import { ExtensibleThemeValidator } from '../public/validation/ExtensibleThemeValidator';
import type { IThemeValidationService } from './ThemeServiceInterfaces';

/**
 * Validation Configuration Interface
 */
export interface ValidationConfiguration {
    enabledRules: string[];
    ruleSettings: Record<string, any>;
    strictMode: boolean;
    customRules: IValidationRule[];
    performance: {
        enableMetrics: boolean;
        maxValidationTime: number; // milliseconds
    };
}

/**
 * Enhanced Validation Service Implementation
 * 
 * Single responsibility: Validation management only.
 */
export class EnhancedValidationService implements IThemeValidationService {
    private validator: ExtensibleThemeValidator;
    private configuration: ValidationConfiguration;

    constructor(configuration?: Partial<ValidationConfiguration>) {
        this.validator = new ExtensibleThemeValidator();
        this.configuration = this.mergeWithDefaults(configuration);
        this.applyConfiguration();
    }

    /**
     * Validate theme with current configuration
     */
    public async validateTheme(theme: Partial<ThemeTokens>): Promise<boolean> {
        const startTime = performance.now();

        try {
            const context: ValidationContext = {
                variant: 'unknown',
                mode: this.configuration.strictMode ? 'strict' : 'lenient',
                enabledCategories: this.getEnabledCategories(),
                options: this.configuration.ruleSettings
            };

            const result = this.validator.validateTheme(theme as ThemeTokens, context);

            if (this.configuration.performance.enableMetrics) {
                const duration = performance.now() - startTime;
                if (duration > this.configuration.performance.maxValidationTime) {
                    console.warn(`Slow validation detected: ${duration}ms for theme validation`);
                }
            }

            return result.isValid;

        } catch (error) {
            console.error('Validation service error:', error);
            return false;
        }
    }

    /**
     * Validate theme structure
     */
    public validateStructure(theme: ThemeTokens): string[] {
        const context: ValidationContext = {
            variant: 'structure',
            mode: this.configuration.strictMode ? 'strict' : 'lenient',
            enabledCategories: ['structure'],
            options: this.configuration.ruleSettings
        };

        const result = this.validator.validateTheme(theme, context);
        return result.errors;
    }

    /**
     * Validate theme tokens
     */
    public validateTokens(theme: ThemeTokens): any {
        const context: ValidationContext = {
            variant: 'tokens',
            mode: this.configuration.strictMode ? 'strict' : 'lenient',
            enabledCategories: this.getEnabledCategories(),
            options: this.configuration.ruleSettings
        };

        return this.validator.validateTheme(theme, context);
    }

    /**
     * Get all validation rules
     */
    public getValidationRules(): any[] {
        const registry = this.validator.getRuleRegistry();
        return registry.getAllRules();
    }

    /**
     * Add a validation rule
     */
    public addValidationRule(rule: IValidationRule): void {
        this.validator.addRule(rule);

        // Add to configuration if custom
        if (!this.configuration.enabledRules.includes(rule.name)) {
            this.configuration.enabledRules.push(rule.name);
        }
    }

    /**
     * Remove a validation rule
     */
    public removeValidationRule(ruleName: string): boolean {
        const removed = this.validator.removeRule(ruleName);

        if (removed) {
            const index = this.configuration.enabledRules.indexOf(ruleName);
            if (index > -1) {
                this.configuration.enabledRules.splice(index, 1);
            }
        }

        return removed;
    }

    /**
     * Update validation configuration
     */
    public updateConfiguration(newConfiguration: Partial<ValidationConfiguration>): void {
        this.configuration = this.mergeWithDefaults(newConfiguration);
        this.applyConfiguration();
    }

    /**
     * Get current validation configuration
     */
    public getConfiguration(): ValidationConfiguration {
        return { ...this.configuration };
    }

    /**
     * Enable/disable specific validation rules
     */
    public enableRule(ruleName: string, enabled: boolean): void {
        const index = this.configuration.enabledRules.indexOf(ruleName);
        if (enabled && index === -1) {
            this.configuration.enabledRules.push(ruleName);
        } else if (!enabled && index > -1) {
            this.configuration.enabledRules.splice(index, 1);
        }
    }

    /**
     * Get validation metrics
     */
    public getValidationMetrics(): {
        totalValidations: number;
        averageValidationTime: number;
        ruleExecutions: Record<string, number>;
        errorCounts: Record<string, number>;
    } {
        // This would be implemented with actual metrics collection
        return {
            totalValidations: 0,
            averageValidationTime: 0,
            ruleExecutions: {},
            errorCounts: {}
        };
    }

    /**
     * Merge configuration with defaults
     */
    private mergeWithDefaults(config?: Partial<ValidationConfiguration>): ValidationConfiguration {
        const defaults: ValidationConfiguration = {
            enabledRules: [
                'RequiredSectionsRule',
                'ColorFormatRule',
                'SpacingFormatRule',
                'TypographyFormatRule'
            ],
            ruleSettings: {},
            strictMode: false,
            customRules: [],
            performance: {
                enableMetrics: true,
                maxValidationTime: 100 // 100ms
            }
        };

        return {
            ...defaults,
            ...config,
            enabledRules: config?.enabledRules || defaults.enabledRules,
            ruleSettings: { ...defaults.ruleSettings, ...config?.ruleSettings },
            customRules: [...defaults.customRules, ...(config?.customRules || [])],
            performance: { ...defaults.performance, ...config?.performance }
        };
    }

    /**
     * Apply configuration to validator
     */
    private applyConfiguration(): void {
        // Clear existing rules
        const registry = this.validator.getRuleRegistry();
        const allRules = registry.getAllRules();

        // Remove default rules that are not enabled
        for (const rule of allRules) {
            if (!this.configuration.enabledRules.includes(rule.name)) {
                registry.unregister(rule.name);
            }
        }

        // Add custom rules
        for (const rule of this.configuration.customRules) {
            this.validator.addRule(rule);
        }

        // Apply rule settings
        for (const [ruleName, settings] of Object.entries(this.configuration.ruleSettings)) {
            this.applyRuleSettings(ruleName, settings);
        }
    }

    /**
     * Apply settings to a specific rule
     */
    private applyRuleSettings(ruleName: string, settings: any): void {
        const registry = this.validator.getRuleRegistry();
        const rule = registry.getRule(ruleName);

        if (rule && typeof rule.configure === 'function') {
            rule.configure(settings);
        }
    }

    /**
     * Get enabled categories based on enabled rules
     */
    private getEnabledCategories(): string[] {
        const categories = new Set<string>();

        for (const ruleName of this.configuration.enabledRules) {
            const registry = this.validator.getRuleRegistry();
            const rule = registry.getRule(ruleName);
            if (rule) {
                categories.add(rule.category);
            }
        }

        return Array.from(categories);
    }
}
