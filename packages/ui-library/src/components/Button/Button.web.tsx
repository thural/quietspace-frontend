/**
 * Button Web Implementation
 *
 * Web-specific button using RSD with enhanced web features.
 * Direct RSD usage for web (no compat needed).
 * Uses css.create() for optimal web performance with pseudo-classes.
 */

import { css, html } from 'react-strict-dom';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import { webStyles } from './styles/Button.web.styles';

/**
 * Button component props interface (same as RSD version)
 */
export interface IButtonProps extends IBaseComponentProps {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    disabled?: boolean;
    onPress?: () => void;
    className?: string;
    testId?: string;
}

/**
 * Button component state interface (same as RSD version)
 */
export interface IButtonState extends IBaseComponentState {
    isPressed: boolean;
    isHovered: boolean;
    isFocused: boolean;
}

/**
 * Web Button Component
 *
 * Direct RSD usage for web with enhanced web-specific features.
 * Uses css.create() with pseudo-classes for optimal web performance.
 * Maintains the same props interface as other platform versions.
 */
export class Button extends BaseClassComponent<IButtonProps, IButtonState> {
    static displayName = 'Button';

    /**
     * Get initial state for the button component
     */
    protected getInitialState(): Partial<IButtonState> {
        return {
            isPressed: false,
            isHovered: false,
            isFocused: false,
        };
    }

    /**
     * Handle button press
     */
    private handlePress = (): void => {
        const { onPress, disabled } = this.props;
        const { isPressed } = this.state;

        if (onPress && !disabled && !isPressed) {
            this.safeSetState({ isPressed: true });
            onPress();

            // Reset pressed state after animation
            setTimeout(() => {
                this.safeSetState({ isPressed: false });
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
        const { variant = 'primary', size = 'md', disabled } = this.props;
        const { isPressed, isHovered, isFocused } = this.state;

        return [
            webStyles.base,
            webStyles[variant],
            webStyles[size],
            disabled && webStyles.disabled,
            isPressed && webStyles.pressed,
            isFocused && webStyles.focused,
        ];
    };

    /**
     * Get button classes for CSS class-based styling
     */
    private getButtonClasses = (): string => {
        const { variant = 'primary', size = 'md', disabled } = this.props;
        const { isPressed, isHovered, isFocused } = this.state;

        const classes = [
            'button',
            `button--${variant}`,
            `button--${size}`,
            disabled && 'button--disabled',
            isPressed && 'button--pressed',
            isHovered && 'button--hovered',
            isFocused && 'button--focused',
        ].filter(Boolean);

        return classes.join(' ');
    };

    /**
     * Render the button content with web optimizations
     */
    protected renderContent(): React.ReactNode {
        const { children, disabled, onPress, className } = this.props;

        return (
            <html.button
                style={this.getButtonStyles()}
                className={`${this.getButtonClasses()} ${className || ''}`.trim()}
                disabled={disabled}
                onClick={this.handlePress}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
                onFocus={this.handleFocus}
                onBlur={this.handleBlur}
                data-variant={this.props.variant}
                data-size={this.props.size}
                data-testid={this.testId}
                {...this.getAriaProps()}
            >
                {children}
            </html.button>
        );
    }
}

// 🎯 WEB-SPECIFIC INTERFACE
export interface IWebButtonProps extends IBaseButtonProps {
    // Web-specific props
    type?: 'button' | 'submit' | 'reset';
    href?: string;
    target?: '_blank' | '_self' | '_parent' | '_top';
    rel?: string;
    download?: string;

    // Web-specific features
    onWebClick?: (event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
    onNavigate?: (url: string) => void;

    // Web-specific accessibility
    ariaLabel?: string;
    ariaDescribedBy?: string;
    ariaExpanded?: boolean;
    ariaPressed?: boolean;

    // Form integration
    form?: string;
    formAction?: string;
    formMethod?: 'get' | 'post';
    formEncType?: string;
    formNoValidate?: boolean;

    // Analytics (auto-detected feature)
    onAnalytics?: (action: string, data: any) => void;

    // Public API (auto-detected feature)
    publicAPI?: any;
}

export class WebButton extends BaseButton {
    private elementRef: HTMLButtonElement | HTMLAnchorElement | null = null;

    // 🚨 WEB-SPECIFIC FEATURES (compile-time elimination)
    // TODO: Re-enable decorator after Babel configuration
    // @featureGuard('webSpecific')
    private handleWebClick(event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) {
        // Web-specific click handling
        if (this.props.onWebClick) {
            this.props.onWebClick(event);
        }

        // Web navigation handling
        if (this.props.href && this.props.onNavigate) {
            event.preventDefault();
            this.props.onNavigate(this.props.href);
        }

        // Analytics tracking
        if (this.props.onAnalytics) {
            this.props.onAnalytics('click', {
                timestamp: new Date(),
                action: 'click',
                componentType: 'button',
                platform: 'web',
                buttonVariant: this.props.variant,
                buttonSize: this.props.size,
                href: this.props.href,
                target: this.props.target
            });
        }
    }

    @featureGuard('webNavigation')
    private handleNavigation() {
        // Web-specific navigation logic
        if (this.props.href && !this.props.onNavigate) {
            // Default navigation behavior
            if (this.props.target === '_blank') {
                window.open(this.props.href, '_blank');
            } else {
                window.location.href = this.props.href;
            }
        }
    }

    @featureGuard('publicAPI')
    private createWebPublicAPI() {
        return {
            focus: () => this.elementRef?.focus(),
            blur: () => this.elementRef?.blur(),
            click: () => this.elementRef?.click(),
            getElement: () => this.elementRef,
            setLoading: (loading: boolean) => this.setLoading(loading),
            getState: () => this.state,
            getProps: () => this.props,
            setDisabled: (disabled: boolean) => {
                // Update disabled state
                if (this.elementRef) {
                    (this.elementRef as HTMLButtonElement).disabled = disabled;
                }
            }
        };
    }

    // 🎯 PLATFORM-SPECIFIC IMPLEMENTATION
    protected renderPlatformButton(): React.ReactNode {
        const {
            children,
            disabled,
            testId,
            id,
            className,
            type = 'button',
            href,
            target,
            rel,
            download,
            ariaLabel,
            ariaDescribedBy,
            ariaExpanded,
            ariaPressed,
            form,
            formAction,
            formMethod,
            formEncType,
            formNoValidate,
            accessible,
            accessibilityLabel,
            accessibilityHint,
            accessibilityRole
        } = this.props as IWebButtonProps;

        const buttonClasses = this.getButtonClasses();
        const buttonStyles = this.getButtonStyles();

        // Web accessibility props
        const accessibilityProps = {
            'aria-label': ariaLabel || accessibilityLabel,
            'aria-describedby': ariaDescribedBy,
            'aria-expanded': ariaExpanded,
            'aria-pressed': ariaPressed,
            'aria-disabled': disabled,
            'aria-busy': this.state.isLoading,
            role: accessibilityRole || 'button'
        };

        // Render as link if href is provided
        if (href) {
            return (
                <a
                    ref={(ref) => { this.elementRef = ref; this.setElementRef(ref); }}
                    href={disabled ? undefined : href}
                    target={target}
                    rel={rel}
                    download={download}
                    className={`${buttonClasses} ${className || ''}`}
                    style={buttonStyles}
                    onClick={this.handleWebClick}
                    data-testid={testId}
                    id={id}
                    {...accessibilityProps}
                >
                    {this.renderContent()}
                </a>
            );
        }

        // Render as button
        return (
            <button
                ref={(ref) => { this.elementRef = ref; this.setElementRef(ref); }}
                type={type}
                disabled={disabled || this.state.isLoading}
                className={`${buttonClasses} ${className || ''}`}
                style={buttonStyles}
                onClick={this.handleWebClick}
                onFocus={this.handleFocusIn}
                onBlur={this.handleFocusOut}
                onMouseEnter={this.handleHoverIn}
                onMouseLeave={this.handleHoverOut}
                data-testid={testId}
                id={id}
                form={form}
                formAction={formAction}
                formMethod={formMethod}
                formEncType={formEncType}
                formNoValidate={formNoValidate}
                {...accessibilityProps}
            >
                {this.renderContent()}
            </button>
        );
    }
}

export default WebButton;
