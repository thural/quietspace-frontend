/** @jsxImportSource @emotion/react */
import { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../base/BaseClassComponent';
import { ThemeTokens, THEME_DEFAULTS } from '@quiet-space/core-theming';
import { css, keyframes } from '@emotion/react';
import { IProgressProps } from './interfaces';
import { createProgressContainerStyles, createProgressBarStyles } from './styles';

/**
 * Unified Progress Component State
 */
interface IProgressState extends IBaseComponentState {
    hasError?: boolean;
    error?: Error | null;
    errorInfo?: any;
}

/**
 * Progress animation keyframes
 */
const progressKeyframes = keyframes`
    0% { background-position: 0 0; }
    100% { background-position: 40px 0; }
`;

/**
 * Unified Progress Component
 * 
 * Consolidates functionality from both Progress implementations:
 * - BaseClassComponent inheritance (enterprise features)
 * - Multiple variants (default, striped, animated)
 * - Comprehensive theme integration
 * - Size customization
 * - Value validation
 * - Accessibility support
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class Progress extends BaseClassComponent<IProgressProps, IProgressState> {
    static displayName = 'Progress';

    /**
     * Get initial state for component
     */
    protected override getInitialState(): Partial<IProgressState> {
        return {};
    }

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
    private getSize = (theme: ThemeTokens, size?: string): string => {
        if (typeof size === 'number') return `${size}px`;
        if (typeof size === 'string') {
            return this.sizeMap[size] || this.sizeMap.md;
        }
        return theme.spacing.sm;
    };

    /**
     * Calculate percentage for progress bar
     */
    private getPercentage = (value: number, max: number): number => {
        if (max <= 0) return 0;
        return Math.min(100, Math.max(0, (value / max) * 100));
    };

    /**
     * Main render method using BaseClassComponent pattern
     */
    protected override renderContent(): ReactNode {
        const {
            value = 0,
            max = 100,
            size = 'md',
            striped = false,
            animated = false,
            className,
            testId,
            theme = THEME_DEFAULTS,
            ...props
        } = this.props;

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
                css={containerStyles}
                className={className}
                data-testid={testId}
                role="progressbar"
                aria-valuenow={value}
                aria-valuemin={0}
                aria-valuemax={max}
                aria-label={`Progress: ${percentage.toFixed(1)}%`}
                {...props}
            >
                <div css={barStyles} />
            </div>
        );
    }
}

export default Progress;
