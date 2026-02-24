
import { ThemeTokens } from '@quiet-space/core-theming';
import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import { IButtonProps } from '.';
import { createButtonStyles } from '.';

/**
 * Unified Button Component
 * 
 * Pure component implementation for buttons with:
 * - PureComponent inheritance for performance optimization
 * - Multiple variants (primary, secondary, success, warning, danger, info, light, dark)
 * - Size options (xs, sm, md, lg, xl)
 * - Style options (outlined, gradient, rounded)
 * - Full width support
 * - Loading states
 * - Event handling with disabled state
 * - Comprehensive theme integration
 * - CSS pseudo-classes for hover/focus/active states
 * 
 * @author QuietSpace UI Library
 * @version 3.0.0
 */
export class Button extends PureComponent<IButtonProps> {
    static displayName = 'Button';

    /**
     * Size mapping using theme tokens
     */
    private readonly sizeMap: Record<string, string> = {
        xs: '24px',
        sm: '32px',
        md: '40px',
        lg: '48px',
        xl: '56px'
    };

    /**
     * Get size in pixels from theme or fallback
     */
    private getSize = (size?: string | number): string => {
        if (typeof size === 'number') return `${size}px`;
        if (typeof size === 'string') {
            return this.sizeMap[size] || this.sizeMap.md;
        }
        return this.sizeMap.md;
    };

    /**
     * Main render method
     */
    render(): ReactNode {
        const {
            children,
            theme,
            className,
            testId,
            disabled = false,
            loading = false,
            type = 'button',
            variant = 'primary',
            size = 'md',
            fullWidth = false,
            rounded = false,
            outlined = false,
            gradient = false,
            onClick,
            onMouseEnter,
            onMouseLeave,
            ...buttonProps
        } = this.props;

        if (!theme) {
            throw new Error('Button component requires a theme prop');
        }

        const themeTyped = theme as ThemeTokens;
        const finalSize = this.getSize(size);

        const buttonStyles = createButtonStyles(
            themeTyped,
            variant,
            finalSize,
            {
                fullWidth,
                rounded,
                outlined,
                gradient,
                disabled: disabled || loading
            }
        );

        return (
            <button
                className={cx(buttonStyles, className)}
                data-testid={testId}
                type={type}
                disabled={disabled || loading}
                onClick={onClick}
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
                {...buttonProps}
            >
                {loading ? 'Loading...' : children}
            </button>
        );
    }
}

export default Button;
