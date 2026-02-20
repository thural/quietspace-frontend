/** @jsxImportSource @emotion/react */
import { THEME_DEFAULTS, ThemeTokens } from '@quiet-space/core-theming';
import { ReactNode } from 'react';
import { createClickHandler, createFocusHandlers, createHoverHandlers } from '../../utils/EventHandlers';
import { BaseClassComponent, IBaseComponentState } from '../base/BaseClassComponent';
import { IButtonProps } from '.';
import { createButtonStyles } from '.';

/**
 * Unified Button Component State
 */
interface IButtonState extends IBaseComponentState {
    isPressed?: boolean;
    hasFocus?: boolean;
}

/**
 * Unified Button Component
 * 
 * Consolidates functionality from all button implementations:
 * - BaseClassComponent inheritance (enterprise features)
 * - Multiple variants (primary, secondary, success, warning, danger, info, light, dark)
 * - Size options (xs, sm, md, lg, xl)
 * - Style options (outlined, gradient, rounded)
 * - Full width support
 * - Loading states
 * - Event handling with disabled state
 * - Comprehensive theme integration
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class Button extends BaseClassComponent<IButtonProps, IButtonState> {
    static displayName = 'Button';

    /**
     * Get initial state for component
     */
    protected override getInitialState(): Partial<IButtonState> {
        return {
            isPressed: false,
            hasFocus: false
        };
    }

    /**
     * Handle button press start
     */
    private handleMouseDown = (): void => {
        this.safeSetState({ isPressed: true });
    };

    /**
     * Handle button press end
     */
    private handleMouseUp = (): void => {
        this.safeSetState({ isPressed: false });
    };

    /**
     * Handle focus
     */
    private handleFocus = (event: React.FocusEvent): void => {
        this.safeSetState({ hasFocus: true });
        if (this.props.onFocus) {
            this.props.onFocus(event);
        }
    };

    /**
     * Handle blur
     */
    private handleBlur = (event: React.FocusEvent): void => {
        this.safeSetState({ hasFocus: false });
        if (this.props.onBlur) {
            this.props.onBlur(event);
        }
    };

    /**
     * Main render method using BaseClassComponent pattern
     */
    protected override renderContent(): ReactNode {
        const {
            children,
            theme = THEME_DEFAULTS,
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

        const themeTyped = theme as ThemeTokens;

        // Create event handlers
        const clickHandler = createClickHandler({
            disabled: disabled || loading,
            onClick: onClick
        });

        const focusHandlers = createFocusHandlers({
            onFocus: this.handleFocus,
            onBlur: this.handleBlur
        });

        const hoverHandlers = createHoverHandlers({
            onMouseEnter,
            onMouseLeave,
            disabled: disabled || loading
        });

        const buttonStyles = createButtonStyles(
            themeTyped,
            variant,
            size,
            {
                fullWidth,
                rounded,
                outlined,
                gradient,
                disabled: disabled || loading,
                isPressed: this.state.isPressed,
                hasFocus: this.state.hasFocus
            }
        );

        return (
            <button
                css={buttonStyles}
                className={className}
                data-testid={testId}
                disabled={disabled || loading}
                type={type}
                onClick={clickHandler}
                onMouseDown={this.handleMouseDown}
                onMouseUp={this.handleMouseUp}
                {...focusHandlers}
                {...hoverHandlers}
                {...buttonProps}
            >
                {loading ? 'Loading...' : children}
            </button>
        );
    }
}

export default Button;
