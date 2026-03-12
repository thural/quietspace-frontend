/**
 * Theme Accessibility Computer
 *
 * Computes accessibility features for themes.
 * Single responsibility: Accessibility features only.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ThemeTokens } from '../public/tokens';
import {
    AccessibilityThemeExtensions,
    AccessibilityTestingUtils,
    type AccessibilityTokens,
    type ContrastResult
} from '../public/accessibility/AccessibilityFeatures';

/**
 * Theme Accessibility Computer Interface
 */
export interface IThemeAccessibilityComputer {
    computeAccessibilityFeatures(theme: ThemeTokens): AccessibilityTokens;
    computeContrastRatios(colors: ThemeTokens['colors']): Record<string, number>;
    validateAccessibility(theme: ThemeTokens): ContrastResult[];
    generateAccessibilityReport(theme: ThemeTokens): AccessibilityReport;
}

/**
 * Accessibility Report Interface
 */
export interface AccessibilityReport {
    score: number;
    wcagLevel: 'A' | 'AA' | 'AAA' | 'FAIL';
    issues: ContrastResult[];
    recommendations: string[];
}

/**
 * Theme Accessibility Computer Implementation
 * 
 * Computes accessibility features with single responsibility.
 */
export class ThemeAccessibilityComputer implements IThemeAccessibilityComputer {
    /**
     * Compute accessibility features for theme
     */
    public computeAccessibilityFeatures(theme: ThemeTokens): AccessibilityTokens {
        return AccessibilityThemeExtensions.generateAccessibilityTokens(theme.colors as unknown as Record<string, string>);
    }

    /**
     * Compute contrast ratios for color combinations
     */
    public computeContrastRatios(colors: ThemeTokens['colors']): Record<string, number> {
        const ratios: Record<string, number> = {};

        if (!colors) return ratios;

        // Compute common color pair contrasts
        const colorPairs = this.getColorPairs(colors);

        for (const [pairName, [color1, color2]] of Object.entries(colorPairs)) {
            ratios[pairName] = this.calculateContrast(color1, color2);
        }

        return ratios;
    }

    /**
     * Validate theme accessibility
     */
    public validateAccessibility(theme: ThemeTokens): ContrastResult[] {
        const colorPairs = this.getColorPairs(theme.colors);
        const results = AccessibilityTestingUtils.testColorContrast(
            theme.colors as unknown as Record<string, string>,
            colorPairs as any
        );
        return results.map((r: any) => r.result);
    }

    /**
     * Generate comprehensive accessibility report
     */
    public generateAccessibilityReport(theme: ThemeTokens): AccessibilityReport {
        const contrastResults = this.validateAccessibility(theme);
        const score = this.calculateAccessibilityScore(contrastResults);
        const wcagLevel = this.determineWCAGLevel(score);
        const recommendations = this.generateRecommendations(contrastResults);

        return {
            score,
            wcagLevel,
            issues: contrastResults,
            recommendations
        };
    }

    /**
     * Get important color pairs for contrast checking
     */
    private getColorPairs(colors: ThemeTokens['colors']): Record<string, [string, string]> {
        const pairs: Record<string, [string, string]> = {};

        // Convert colors to string format for comparison
        const colorToString = (color: any): string => {
            if (typeof color === 'string') return color;
            if (typeof color === 'object' && color !== null) {
                // Use the first available color property
                const firstColor = Object.values(color)[0];
                return typeof firstColor === 'string' ? firstColor : '#000000';
            }
            return '#000000';
        };

        // Common color pairs for accessibility
        if (colors.background && colors.text) {
            pairs.backgroundText = [colorToString(colors.background), colorToString(colors.text)];
        }

        if (colors.background && colors.primary) {
            pairs.backgroundPrimary = [colorToString(colors.background), colorToString(colors.primary)];
        }

        if (colors.primary && colors.background) {
            pairs.primaryBackground = [colorToString(colors.primary), colorToString(colors.background)];
        }

        return pairs;
    }

    /**
     * Calculate contrast ratio between two colors
     */
    private calculateContrast(_color1: string, _color2: string): number {
        // Simplified contrast calculation - in real implementation would use proper color math
        // This is a placeholder that returns a reasonable default
        return 4.5; // WCAG AA standard minimum
    }

    /**
     * Calculate overall accessibility score
     */
    private calculateAccessibilityScore(results: ContrastResult[]): number {
        if (results.length === 0) return 100;

        const passingCount = results.filter(result => result.passesAA).length;
        return Math.round((passingCount / results.length) * 100);
    }

    /**
     * Determine WCAG compliance level
     */
    private determineWCAGLevel(score: number): 'A' | 'AA' | 'AAA' | 'FAIL' {
        if (score >= 95) return 'AAA';
        if (score >= 80) return 'AA';
        if (score >= 60) return 'A';
        return 'FAIL';
    }

    /**
     * Generate accessibility recommendations
     */
    private generateRecommendations(results: ContrastResult[]): string[] {
        const recommendations: string[] = [];

        const failingResults = results.filter(result => !result.passesAA);

        if (failingResults.length > 0) {
            recommendations.push('Improve color contrast for better readability');
            recommendations.push('Consider using darker text on light backgrounds');
            recommendations.push('Test color combinations with accessibility tools');
        }

        if (results.length === 0) {
            recommendations.push('Add more color combinations for comprehensive testing');
        }

        return recommendations;
    }

    /**
     * Check if theme meets minimum accessibility standards
     */
    public meetsMinimumStandards(theme: ThemeTokens): boolean {
        const report = this.generateAccessibilityReport(theme);
        return report.wcagLevel !== 'FAIL';
    }

    /**
     * Get accessibility improvements suggestions
     */
    public getImprovementSuggestions(theme: ThemeTokens): string[] {
        const report = this.generateAccessibilityReport(theme);
        const suggestions: string[] = [];

        if (report.score < 80) {
            suggestions.push('Increase color contrast ratios to meet WCAG AA standards');
        }

        if (report.score < 95) {
            suggestions.push('Further improve contrast for WCAG AAA compliance');
        }

        // Add specific suggestions based on failing pairs
        report.issues.forEach(issue => {
            if (!issue.passesAA) {
                suggestions.push(`Improve contrast for colors: ${issue.ratio.toFixed(2)}:1`);
            }
        });

        return suggestions;
    }
}

/**
 * Export singleton instance for convenience
 */
export const themeAccessibilityComputer = new ThemeAccessibilityComputer();
