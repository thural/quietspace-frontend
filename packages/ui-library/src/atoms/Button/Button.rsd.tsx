/**
 * Button RSD Implementation
 *
 * RSD version of the Button component using React Strict DOM with css.create styling.
 * Maintains the same interface as the unified Button for compatibility.
 * Uses library-agnostic token system for consistent theming.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css, html } from 'react-strict-dom';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseButtonProps } from './interfaces/IButton.base';
import type { IInteractiveButtonProps } from './interfaces/IButton.interactive';
import { createRsdStyles, createRsdDynamicStyles } from './Button.rsd.styles';

/**
 * RSD Button Component Props - Same as unified for compatibility
 * Combines Base + Interactive features for RSD platform
 */
export interface IButtonProps extends
    IBaseButtonProps,
    IInteractiveButtonProps {
    // Inherits ALL display functionality from IBaseButtonProps
    // Inherits ALL interaction functionality from IInteractiveButtonProps
    // Additional RSD-specific props
    fullWidth?: boolean;
}

/**
 * RSD Button Component State
 */
export interface IButtonState extends IBaseComponentState {
    /** Whether button is currently hovered */
    isHovered?: boolean;

    /** Whether button is currently active (pressed) */
    isActive?: boolean;

    /** Whether button was recently clicked */
    isClicked?: boolean;

    /** Whether button is currently focused */
    isFocused?: boolean;
}

/**
 * RSD Button Component - Multiplatform Implementation
 * 
 * Uses React Strict DOM for universal component API across web, desktop, and mobile.
 * Maintains perfect compatibility with existing Button interface.
 */
export class Button extends BaseClassComponent<IButtonProps, IButtonState> {
    static displayName = 'Button';

    /**
     * Get initial state for the button component
     */
    protected getInitialState(): Partial<IButtonState> {
        return {
            isHovered: false,
            isActive: false,
            isClicked: false,
            isFocused: false,
        };
    }

    /**
     * Handle button press
     */
    private handlePress = (): void => {
        const { onClick, disabled } = this.props;
        const { isClicked } = this.state;

        if (onClick && !disabled && !isClicked) {
            this.safeSetState({ isClicked: true, isActive: true });
            
            // Call the original onClick handler
            onClick();

            // Reset active state after animation
            setTimeout(() => {
                this.safeSetState({ isClicked: false, isActive: false });
            }, 150);
        }
    };

    /**
     * Handle mouse enter
     */
    private handleMouseEnter = (): void => {
        this.safeSetState({ isHovered: true });
    };

    /**
     * Handle mouse leave
     */
    private handleMouseLeave = (): void => {
        this.safeSetState({ isHovered: false, isFocused: false });
    };

    /**
     * Handle focus
     */
    private handleFocus = (): void => {
        this.safeSetState({ isFocused: true });
    };

    /**
     * Handle blur
     */
    private handleBlur = (): void => {
        this.safeSetState({ isFocused: false });
    };

    /**
     * Get button styles based on props and state
     */
    private getButtonStyles = () => {
        const { variant = 'primary', size = 'md', disabled, fullWidth } = this.props;
        const { isHovered, isActive, isFocused } = this.state;

        const styles = createRsdStyles();

        return [
            styles.base,
            styles[variant],
            styles[size],
            disabled && styles.disabled,
            isActive && styles.active,
            isHovered && styles.hover,
            isFocused && styles.focused,
            fullWidth && styles.fullWidth,
        ];
    };

    /**
     * Get text styles based on variant
     */
    private getTextStyles = () => {
        const { variant = 'primary' } = this.props;
        const styles = createRsdStyles();

        return [
            styles.text,
            styles[`${variant}Text`],
        ];
    };

    /**
     * Render the button content using RSD html elements
     */
    protected renderContent(): React.ReactNode {
        const { children, disabled, type = 'button' } = this.props;

        return (
            <html.button
                style={this.getButtonStyles()}
                disabled={disabled}
                type={type}
                onClick={this.handlePress}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
                onFocus={this.handleFocus}
                onBlur={this.handleBlur}
                data-testid={this.testId}
                aria-label={this.props['aria-label']}
                role={this.props.role as any}
            >
                <html.span style={this.getTextStyles()}>
                    {children}
                </html.span>
            </html.button>
        );
    }
}

export default Button;
