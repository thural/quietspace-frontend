/**
 * Interactive Validated Button Component
 * 
 * Revolutionary combined component with interactive + validation features
 * for specific use cases requiring both interaction and validation.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Enhanced Tree-Shakable Architecture
 */

import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseButtonProps } from './interfaces/IButton.base';
import type { IInteractiveButtonProps } from './interfaces/IButton.interactive';
import type { IValidatedButtonProps } from './interfaces/IButton.validated';

/**
 * Interactive Validated Button Component Props
 * Combines Base + Interactive + Validation features
 */
export interface IInteractiveValidatedButtonProps extends
    IBaseButtonProps,
    IInteractiveButtonProps,
    IValidatedButtonProps {
    // Inherits ALL functionality from base interfaces
}

/**
 * Interactive Validated Button Component State
 */
export interface IInteractiveValidatedButtonState extends IBaseComponentState {
    /** Whether button is currently hovered */
    isHovered?: boolean;

    /** Whether button is currently active (pressed) */
    isActive?: boolean;

    /** Whether button was recently clicked */
    isClicked?: boolean;

    /** Whether input is currently valid */
    isValid?: boolean;

    /** Whether to show validation message */
    showValidationMessage?: boolean;

    /** Current validation message */
    validationMessage?: string;

    /** Whether validation is in progress */
    isValidating?: boolean;

    /** Advanced hover state tracking */
    hoverDuration?: number;

    /** Touch interaction state */
    isTouched?: boolean;

    /** Long press state */
    isLongPressing?: boolean;
}

/**
 * Interactive Validated Button Component - Combined Features
 */
export class InteractiveValidatedButton extends BaseClassComponent<IInteractiveValidatedButtonProps, IInteractiveValidatedButtonState> {
    static displayName = 'InteractiveValidatedButton';

    /**
     * Get initial state
     */
    protected getInitialState(): Partial<IInteractiveValidatedButtonState> {
        return {
            isHovered: false,
            isActive: false,
            isClicked: false,
            isValid: true,
            showValidationMessage: false,
            validationMessage: '',
            isValidating: false,
            hoverDuration: 0,
            isTouched: false,
            isLongPressing: false
        };
    }

    /**
     * Handle mouse enter with duration tracking
     */
    private handleMouseEnter = (event: React.MouseEvent<HTMLButtonElement>): void => {
        this.setState({
            isHovered: true,
            hoverDuration: Date.now()
        });

        // Note: onMouseEnter is not available in combined interface
        // This would be available in specific interactive components
        console.log('Interactive validated button hovered');
    };

    /**
     * Handle mouse leave with duration calculation
     */
    private handleMouseLeave = (event: React.MouseEvent<HTMLButtonElement>): void => {
        const hoverDuration = Date.now() - (this.state.hoverDuration || 0);

        this.setState({
            isHovered: false,
            isActive: false
        });

        // Note: onMouseLeave and onHoverEnd are not available in combined interface
        // This would be available in specific interactive components
        console.log('Interactive validated button hover ended');
    };

    /**
     * Handle mouse down
     */
    private handleMouseDown = (event: React.MouseEvent<HTMLButtonElement>): void => {
        this.setState({ isActive: true });
    };

    /**
     * Handle mouse up
     */
    private handleMouseUp = (event: React.MouseEvent<HTMLButtonElement>): void => {
        this.setState({ isActive: false });
    };

    /**
     * Handle click with validation
     */
    private handleClick = (event: React.MouseEvent<HTMLButtonElement>): void => {
        const { onClick, disabled } = this.props;

        // Prevent clicks if disabled
        if (disabled) {
            return;
        }

        this.setState({ isClicked: true });

        // Reset clicked state after animation
        setTimeout(() => {
            this.setState({ isClicked: false });
        }, 200);

        // Validate on click if configured
        if (this.props.validateOnBlur) {
            this.validateInput();
        }

        // Call click handler
        if (onClick) {
            onClick(event);
        }
    };

    /**
     * Handle double click
     */
    private handleDoubleClick = (event: React.MouseEvent<HTMLButtonElement>): void => {
        const { onDoubleClick } = this.props;

        if (onDoubleClick) {
            onDoubleClick();
        }
    };

    /**
     * Handle key down
     */
    private handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>): void => {
        const { onKeyDown } = this.props;

        if (onKeyDown) {
            // For interactive validated button, we'll handle key events
            console.log('Key pressed:', event.key);
        }

        // Handle Ctrl+Enter
        if (event.ctrlKey && event.key === 'Enter') {
            if (this.props.validateOnBlur) {
                this.validateInput();
            }
        }
    };

    /**
     * Handle touch start
     */
    private handleTouchStart = (event: React.TouchEvent<HTMLButtonElement>): void => {
        this.setState({ isTouched: true });

        // Start long press timer
        setTimeout(() => {
            if (this.state.isTouched) {
                this.setState({ isLongPressing: true });
                if (this.props.onLongPress) {
                    this.props.onLongPress();
                }
            }
        }, 500);

        // Note: onTouchStart is not available in combined interface
        // This would be available in specific interactive components
        console.log('Touch started on interactive validated button');
    };

    /**
     * Handle touch end
     */
    private handleTouchEnd = (event: React.TouchEvent<HTMLButtonElement>): void => {
        this.setState({
            isTouched: false,
            isLongPressing: false
        });

        // Note: onTouchEnd is not available in combined interface
        // This would be available in specific interactive components
        console.log('Touch ended on interactive validated button');
    };

    /**
     * Validation logic
     */
    private validateInput = (): void => {
        const { validator, required, onValidationSuccess, onValidationFailure } = this.props;

        this.setState({ isValidating: true });

        try {
            // Check required validation
            if (required && !this.props.children) {
                this.setState({
                    isValid: false,
                    showValidationMessage: true,
                    validationMessage: 'This field is required',
                    isValidating: false
                });

                if (onValidationFailure) {
                    onValidationFailure('This field is required');
                }
                return;
            }

            // Check custom validator
            if (validator) {
                const result = validator(this.props.children);

                if (typeof result === 'boolean') {
                    this.setState({
                        isValid: result,
                        showValidationMessage: !result,
                        validationMessage: result ? '' : 'Invalid input',
                        isValidating: false
                    });

                    if (result && onValidationSuccess) {
                        onValidationSuccess();
                    }
                    if (!result && onValidationFailure) {
                        onValidationFailure('Invalid input');
                    }
                } else {
                    this.setState({
                        isValid: false,
                        showValidationMessage: true,
                        validationMessage: result,
                        isValidating: false
                    });

                    if (onValidationFailure) {
                        onValidationFailure(result);
                    }
                }
                return;
            }

            // Default to valid
            this.setState({
                isValid: true,
                showValidationMessage: false,
                validationMessage: '',
                isValidating: false
            });

        } catch (error) {
            this.setState({
                isValid: false,
                showValidationMessage: true,
                validationMessage: 'Validation error',
                isValidating: false
            });
        }
    };

    /**
     * Get button CSS classes
     */
    private getButtonClasses(): string {
        const {
            buttonVariant = 'primary',
            size = 'md',
            disabled = false,
            className = ''
        } = this.props;

        const {
            isHovered,
            isActive,
            isClicked,
            isValid,
            showValidationMessage,
            isTouched,
            isLongPressing
        } = this.state;

        const classes = [
            'button',
            `button-${buttonVariant}`,
            `button-${size}`,
            disabled && 'button-disabled',
            isHovered && 'button-hovered',
            isActive && 'button-active',
            isClicked && 'button-clicked',
            !isValid && showValidationMessage && 'button-invalid',
            isValid && !showValidationMessage && 'button-valid',
            isTouched && 'button-touched',
            isLongPressing && 'button-long-pressing',
            className
        ].filter(Boolean).join(' ');

        return classes;
    };

    /**
     * Render content
     */
    protected renderContent(): ReactNode {
        const {
            children,
            disabled = false,
            testId = 'interactive-validated-button',
            ariaLabel
        } = this.props;

        const {
            showValidationMessage,
            validationMessage,
            isValid,
            isValidating,
            isTouched,
            isLongPressing
        } = this.state;

        return (
            <div className="interactive-validated-button-container" data-testid={testId}>
                <button
                    className={this.getButtonClasses()}
                    onMouseEnter={this.handleMouseEnter}
                    onMouseLeave={this.handleMouseLeave}
                    onMouseDown={this.handleMouseDown}
                    onMouseUp={this.handleMouseUp}
                    onClick={this.handleClick}
                    onDoubleClick={this.handleDoubleClick}
                    onKeyDown={this.handleKeyDown}
                    onTouchStart={this.handleTouchStart}
                    onTouchEnd={this.handleTouchEnd}
                    disabled={disabled}
                    aria-label={ariaLabel}
                    aria-busy={isValidating}
                    aria-invalid={!isValid}
                >
                    {children}
                    {isValidating && <span className="button-validating-spinner">⟳</span>}
                </button>

                {showValidationMessage && !isValid && validationMessage && (
                    <div className="button-validation-message">
                        {validationMessage}
                    </div>
                )}

                {isTouched && <div className="touch-indicator" />}
                {isLongPressing && <div className="long-press-indicator" />}
            </div>
        );
    }
}

export default InteractiveValidatedButton;
