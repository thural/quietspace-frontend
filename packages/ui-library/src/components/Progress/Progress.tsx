
import { cx, keyframes } from '@emotion/css';
import { ThemeTokens } from '@quiet-space/core-theming';
import { PureComponent, ReactNode } from 'react';
import { IProgressProps } from './interfaces';
import { createProgressBarStyles, createProgressContainerStyles } from './styles/index';

/**
 * Unified Progress Component
 * 
 * Pure component implementation for progress indicators with:
 * - PureComponent inheritance for performance optimization
 * - Multiple variants (default, striped, animated)
 * - Comprehensive theme integration
 * - Size customization
 * - Value validation
 * - Accessibility support
 * 
 * @author QuietSpace UI Library
 * @version 3.0.0
 */
export class Progress extends PureComponent<IProgressProps> {
    static displayName = 'Progress';

    /**
     * Progress animation keyframes
     */
    private readonly progressKeyframes = keyframes`
        0% { background-position: 0 0; }
        100% { background-position: 40px 0; }
    `;

    /**
     * Size mapping using theme tokens
     */
    private readonly sizeMap: Record<string, string> = {
        xs: '4px',
        sm: '6px',
        md: '8px',
        lg: '12px',
        xl: '16px'
    };

    /**
     * Get size in pixels from theme or fallback
     */
    private getSize = (theme: ThemeTokens, size?: string | number): string => {
        if (typeof size === 'number') return `${size}px`;
        if (typeof size === 'string') {
            return this.sizeMap[size] || this.sizeMap.md;
        }
        return this.sizeMap.md;
    };

    /**
     * Calculate percentage for progress bar
     */
    private getPercentage = (value: number, max: number): number => {
        if (max <= 0) return 0;
        return Math.min(100, Math.max(0, (value / max) * 100));
    };

    /**
     * Main render method
     */
    render(): ReactNode {
        const {
            value = 0,
            max = 100,
            size = 'md',
            striped = false,
            animated = false,
            className,
            testId,
            theme,
            ...props
        } = this.props;

        if (!theme) {
            throw new Error('Progress component requires a theme prop');
        }

        const themeTyped = theme as ThemeTokens;
        const finalSize = this.getSize(themeTyped, size);
        const percentage = this.getPercentage(value, max);

        const containerStyles = createProgressContainerStyles(themeTyped, finalSize);
        const barStyles = createProgressBarStyles(
            themeTyped,
            finalSize,
            percentage,
            striped,
            animated
        );

        return (
            <div
                className={cx(containerStyles, className)}
                data-testid={testId}
                role="progressbar"
                aria-valuenow={value}
                aria-valuemin={0}
                aria-valuemax={max}
                aria-label={`Progress: ${percentage.toFixed(1)}%`}
                {...props}
            >
                <div className={barStyles} />
            </div>
        );
    }
}

export default Progress;
