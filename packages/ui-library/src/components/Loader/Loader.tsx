
import { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { css, keyframes } from '@emotion/css';
import { ILoaderProps } from './interfaces';
import { createLoaderContainerStyles, createSpinnerStyles } from './styles';

/**
 * Unified Loader Component State
 */
interface ILoaderState extends IBaseComponentState {
    hasError?: boolean;
    error?: Error | null;
    errorInfo?: any;
}

/**
 * Loading animation keyframes
 */
const spinKeyframes = keyframes`
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
`;

/**
 * Unified Loader Component
 * 
 * Consolidates functionality from all three loader implementations:
 * - BaseClassComponent inheritance (enterprise features)
 * - Multiple variants (spinner, dots, bars, skeleton)
 * - Comprehensive theme integration
 * - Size and color customization
 * - Border width options
 * - Animation support
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class Loader extends BaseClassComponent<ILoaderProps, ILoaderState> {
    static displayName = 'Loader';

    /**
     * Get initial state for component
     */
    protected override getInitialState(): Partial<ILoaderState> {
        return {};
    }

    /**
     * Size mapping using theme tokens
     */
    private readonly sizeMap: Record<string, string> = {
        xs: '16px',
        sm: '24px',
        md: '30px',
        lg: '40px',
        xl: '48px'
    };

    /**
     * Border width mapping using theme tokens
     */
    private readonly borderWidthMap: Record<string, string> = {
        thin: '1px',
        normal: '3px',
        thick: '4px'
    };

    /**
     * Color mapping for semantic colors
     */
    private readonly colorMap: Record<string, string> = {
        primary: 'brand.500',
        secondary: 'text.secondary',
        success: 'semantic.success',
        error: 'semantic.error',
        warning: 'semantic.warning',
        info: 'brand.300'
    };

    /**
     * Get size in pixels from theme or direct value
     */
    private getSize = (theme: ThemeTokens, size?: string | number): string => {
        if (typeof size === 'number') return `${size}px`;
        if (typeof size === 'string') {
            return this.sizeMap[size] || this.sizeMap.md;
        }
        return theme.spacing.md;
    };

    /**
     * Get border width from theme or fallback
     */
    private getBorderWidth = (theme: ThemeTokens, borderWidth?: string): string => {
        if (borderWidth && this.borderWidthMap[borderWidth]) {
            return this.borderWidthMap[borderWidth];
        }
        return this.borderWidthMap.normal;
    };

    /**
     * Get color from theme or fallback
     */
    private getColor = (theme: ThemeTokens, color?: string): string => {
        if (color && this.colorMap[color]) {
            return this.colorMap[color];
        }
        if (color) {
            return color;
        }
        return this.colorMap.primary;
    };

    /**
     * Render spinner variant
     */
    private renderSpinner = (theme: ThemeTokens, size: string, color: string, borderWidth: string): ReactNode => {
        const spinnerStyles = css`
            width: ${size};
            height: ${size};
            border: ${borderWidth} solid ${theme.colors.background.secondary};
            border-top: ${borderWidth} solid ${color};
            border-radius: 50%;
            animation: ${spinKeyframes} 1s linear infinite;
            transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
        `;

        return <div css={spinnerStyles} />;
    };

    /**
     * Render dots variant
     */
    private renderDots = (theme: ThemeTokens, size: string, color: string): ReactNode => {
        const dotSize = `calc(${size} / 3)`;
        const dotsStyles = css`
            display: flex;
            gap: calc(${size} / 6);
            align-items: center;
        `;

        const dotStyles = css`
            width: ${dotSize};
            height: ${dotSize};
            background-color: ${color};
            border-radius: 50%;
            animation: ${spinKeyframes} 1.4s ease-in-out infinite both;
            
            &:nth-of-type(1) { animation-delay: -0.32s; }
            &:nth-of-type(2) { animation-delay: -0.16s; }
            &:nth-of-type(3) { animation-delay: 0s; }
        `;

        return (
            <div css={dotsStyles}>
                <div css={dotStyles} />
                <div css={dotStyles} />
                <div css={dotStyles} />
            </div>
        );
    };

    /**
     * Render bars variant
     */
    private renderBars = (theme: ThemeTokens, size: string, color: string): ReactNode => {
        const barWidth = `calc(${size} / 8)`;
        const barHeight = size;
        const barsStyles = css`
            display: flex;
            gap: calc(${size} / 10);
            align-items: center;
        `;

        const barStyles = css`
            width: ${barWidth};
            height: ${barHeight};
            background-color: ${color};
            border-radius: calc(${barWidth} / 2);
            animation: ${spinKeyframes} 1.2s ease-in-out infinite both;
            
            &:nth-of-type(1) { animation-delay: -1.1s; }
            &:nth-of-type(2) { animation-delay: -1.0s; }
            &:nth-of-type(3) { animation-delay: -0.9s; }
            &:nth-of-type(4) { animation-delay: -0.8s; }
            &:nth-of-type(5) { animation-delay: -0.7s; }
        `;

        return (
            <div css={barsStyles}>
                <div css={barStyles} />
                <div css={barStyles} />
                <div css={barStyles} />
                <div css={barStyles} />
                <div css={barStyles} />
            </div>
        );
    };

    /**
     * Main render method using BaseClassComponent pattern
     */
    protected override renderContent(): ReactNode {
        const {
            size,
            color,
            variant = 'md',
            borderWidth = 'normal',
            type = 'spinner',
            className,
            testId,
            theme,
            ...props
        } = this.props;

        if (!theme) {
            throw new Error('Loader component requires a theme prop');
        }

        const themeTyped = theme as ThemeTokens;
        const finalSize = this.getSize(themeTyped, size);
        const finalColor = this.getColor(themeTyped, color);
        const finalBorderWidth = this.getBorderWidth(themeTyped, borderWidth);

        const containerStyles = createLoaderContainerStyles();

        return (
            <div
                css={containerStyles}
                className={className}
                data-testid={testId}
                {...props}
            >
                {type === 'spinner' && this.renderSpinner(themeTyped, finalSize, finalColor, finalBorderWidth)}
                {type === 'dots' && this.renderDots(themeTyped, finalSize, finalColor)}
                {type === 'bars' && this.renderBars(themeTyped, finalSize, finalColor)}
            </div>
        );
    }
}

export default Loader;
