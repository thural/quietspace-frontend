/**
 * Validated Interactive Button Component
 * 
 * Example of manual composition following simplified compile-time architecture
 * - Direct interface extensions (no utility types)
 * - Single inheritance from BaseClassComponent
 * - Manual behavior composition (no runtime overhead)
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Simplified Compile-Time Architecture
 */

import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseButtonProps } from './interfaces/IButton.base';
import type { IInteractiveButtonProps } from './interfaces/IButton.interactive';
import type { IValidatedButtonProps } from './interfaces/IButton.validated';

/**
 * Direct interface extension - NO utility types
 * Following simplified compile-time architecture pattern
 */
export interface IValidatedInteractiveButtonProps extends 
    IBaseButtonProps,
    IInteractiveButtonProps,
    IValidatedButtonProps {
    // No additional props - everything inherited
}

/**
 * Consolidated state - hardcoded but consolidated
 * Following simplified compile-time architecture pattern
 */
export interface IValidatedInteractiveButtonState extends IBaseComponentState {
    /** Whether button is currently hovered */
    isHovered?: boolean;
    
    /** Whether button is currently active (pressed) */
    isActive?: boolean;
    
    /** Whether button was recently clicked */
    isClicked?: boolean;
    
    /** Current validation state */
    isValid?: boolean;
    
    /** Whether to show validation message */
    showValidationMessage?: boolean;
    
    /** Current validation message */
    validationMessage?: string;
    
    /** Whether validation is in progress */
    isValidating?: boolean;
}

/**
 * Manual behavior composition - NO abstractions
 * Following simplified compile-time architecture pattern
 */
export class ValidatedInteractiveButton extends BaseClassComponent<IValidatedInteractiveButtonProps, IValidatedInteractiveButtonState> {
    static displayName = 'ValidatedInteractiveButton';

    /**
     * Consolidated getInitialState - hardcoded but consolidated
     * Following simplified compile-time architecture pattern
     */
    protected getInitialState(): Partial<IValidatedInteractiveButtonState> {
        return {
            isHovered: false,
            isActive: false,
            isClicked: false,
            isValid: true,
            showValidationMessage: false,
            validationMessage: '',
            isValidating: false
        };
    }

    /**
     * Manual behavior implementation - NO abstractions
     * Combined logic implemented directly
     */
    private handleMouseEnter = (event: React.MouseEvent<HTMLButtonElement>): void => {
        this.setState({ isHovered: true });
        
        // Manual behavior composition - direct implementation
        if (this.props.onMouseEnter) {
            this.props.onMouseEnter(event);
        }
    };

    private handleMouseLeave = (event: React.MouseEvent<HTMLButtonElement>): void => {
        this.setState({ isHovered: false, isActive: false });
        
        // Manual behavior composition - direct implementation
        if (this.props.onMouseLeave) {
            this.props.onMouseLeave(event);
        }
    };

    private handleMouseDown = (event: React.MouseEvent<HTMLButtonElement>): void => {
        this.setState({ isActive: true });
    };

    private handleMouseUp = (event: React.MouseEvent<HTMLButtonElement>): void => {
        this.setState({ isActive: false });
    };

    private handleClick = (event: React.MouseEvent<HTMLButtonElement>): void => {
        const { onClick, disabled, validateOnClick } = this.props;

        // Manual behavior composition - combined validation + interaction
        if (disabled) {
            return;
        }

        this.setState({ isClicked: true });

        // Reset clicked state after animation
        setTimeout(() => {
            this.setState({ isClicked: false });
        }, 200);

        // Validate on click if configured
        if (validateOnClick) {
            this.validateInput();
        }

        // Call click handler
        if (onClick) {
            onClick(event);
        }
    };

    private handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>): void => {
        const { onKeyDown } = this.props;
        
        if (onKeyDown) {
            onKeyDown(event);
        }
        
        // Handle Ctrl+Enter
        if (this.props.onCtrlEnter && event.ctrlKey && event.key === 'Enter') {
            this.props.onCtrlEnter(event);
        }
    };

    /**
     * Manual validation logic - NO abstractions
     * Direct implementation in combined component
     */
    private validateInput = (): void => {
        const { validator, required, onValidationSuccess, onValidationFailure } = this.props;

        this.setState({ isValidating: true });

        try {
            // Manual validation logic - direct implementation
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
     * Manual CSS classes - NO abstractions
     * Direct implementation in combined component
     */
    private getButtonClasses(): string {
        const { 
            buttonVariant = 'primary',
            size = 'md',
            disabled = false,
            className = ''
        } = this.props;
        
        const { isHovered, isActive, isClicked, isValid, showValidationMessage } = this.state;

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
            className
        ].filter(Boolean).join(' ');

        return classes;
    };

    /**
     * Manual render content - NO abstractions
     * Direct implementation in combined component
     */
    protected renderContent(): ReactNode {
        const { 
            children,
            disabled = false,
            testId = 'validated-interactive-button',
            ariaLabel
        } = this.props;

        const { showValidationMessage, validationMessage, isValidating } = this.state;

        return (
            <div className="button-container" data-testid={testId}>
                <button
                    className={this.getButtonClasses()}
                    onMouseEnter={this.handleMouseEnter}
                    onMouseLeave={this.handleMouseLeave}
                    onMouseDown={this.handleMouseDown}
                    onMouseUp={this.handleMouseUp}
                    onClick={this.handleClick}
                    onKeyDown={this.handleKeyDown}
                    disabled={disabled}
                    aria-label={ariaLabel}
                    aria-busy={isValidating}
                    aria-invalid={!isValid}
                >
                    {children}
                    {isValidating && <span className="button-loading">...</span>}
                </button>
                
                {showValidationMessage && !isValid && validationMessage && (
                    <div className="button-validation-message">
                        {validationMessage}
                    </div>
                )}
            </div>
        );
    }
}

export default ValidatedInteractiveButton;
