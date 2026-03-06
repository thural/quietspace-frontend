/**
 * Validated Button Component - Layer 3 Specialized Component
 * 
 * Combines Base + Animation + Interactive + Validation features
 * Perfect for complex forms and data-heavy applications
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Refined Balanced Architecture
 */

import React, { type ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseButtonProps } from './interfaces/IButton.base';
import type { IInteractiveButtonProps } from './interfaces/IButton.interactive';
import type { IAnimatedButtonProps } from './interfaces/IButton.animated';

/**
 * Validated Button Component Props
 * Combines Base + Animation + Interactive + Validation features
 */
export interface IValidatedButtonProps extends
  IBaseButtonProps,
  IInteractiveButtonProps,
  IAnimatedButtonProps {
  /** Disable animation features (default: false) */
  disableAnimation?: boolean;

  /** Disable interactive features (default: false) */
  disableInteractive?: boolean;

  /** Validate on click (default: false) */
  validateOnClick?: boolean;

  /** Whether button validation is active */
  validated?: boolean;

  /** Validation state override */
  validationState?: 'valid' | 'invalid' | 'pending' | 'warning';

  /** Validation message override */
  validationMessage?: string;

  /** Whether to show validation message */
  showValidationMessage?: boolean;

  /** Validation debounce in milliseconds */
  validationDebounce?: number;

  /** Validation trigger */
  validateOn?: 'change' | 'blur' | 'submit' | 'manual' | 'click';

  /** Custom validation icon */
  validationIcon?: React.ReactNode;

  /** Whether to prevent click when invalid */
  preventClickWhenInvalid?: boolean;

  /** Validation callback before click */
  onBeforeValidate?: () => Promise<boolean> | boolean;

  /** Validation failure callback */
  onValidationFailure?: (error: string) => void;

  /** Validation success callback */
  onValidationSuccess?: () => void;

  /** Custom validator function */
  validator?: (value: any) => boolean | string;

  /** Whether field is required */
  required?: boolean;
}

/**
 * Validated Button Component State
 */
export interface IValidatedButtonState extends IBaseComponentState {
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

  /** Whether button is currently animating */
  isAnimating?: boolean;

  /** Current animation type */
  animationType?: string;

  /** Advanced hover state tracking */
  hoverDuration?: number;

  /** Touch interaction state */
  isTouched?: boolean;

  /** Long press state */
  isLongPressing?: boolean;
}

/**
 * Validated Button Component - Base + Animation + Interactive + Validation
 */
export class ValidatedButton extends BaseClassComponent<IValidatedButtonProps, IValidatedButtonState> {
  static displayName = 'ValidatedButton';

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<IValidatedButtonState> {
    return {
      isHovered: false,
      isActive: false,
      isClicked: false,
      isValid: true,
      showValidationMessage: false,
      validationMessage: '',
      isValidating: false,
      isAnimating: false,
      animationType: undefined,
      hoverDuration: 0,
      isTouched: false,
      isLongPressing: false
    };
  }

  /**
   * Handle mouse enter with duration tracking
   */
  private handleMouseEnter = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { disableInteractive } = this.props;

    if (disableInteractive) return;

    this.setState({
      isHovered: true,
      hoverDuration: Date.now()
    });

    // Note: onMouseEnter is not available in unified interface
    // This would be available in specific interactive components
    console.log('Validated button hovered');
  };

  /**
   * Handle mouse leave with duration calculation
   */
  private handleMouseLeave = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { disableInteractive } = this.props;

    if (disableInteractive) return;

    const hoverDuration = Date.now() - (this.state.hoverDuration || 0);

    this.setState({
      isHovered: false,
      isActive: false
    });

    console.log('Validated button hover ended');
  };

  /**
   * Handle mouse down
   */
  private handleMouseDown = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { disableInteractive } = this.props;

    if (disableInteractive) return;

    this.setState({ isActive: true });
  };

  /**
   * Handle mouse up
   */
  private handleMouseUp = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { disableInteractive } = this.props;

    if (disableInteractive) return;

    this.setState({ isActive: false });
  };

  /**
   * Handle click with validation
   */
  private handleClick = async (event: React.MouseEvent<HTMLButtonElement>): Promise<void> => {
    const { onClick, disabled, validateOnClick, disableAnimation, disableInteractive } = this.props;

    // Prevent clicks if disabled
    if (disabled) {
      return;
    }

    // Interactive feature
    if (!disableInteractive) {
      this.setState({ isClicked: true });

      // Reset clicked state after animation
      setTimeout(() => {
        this.setState({ isClicked: false });
      }, 200);
    }

    // Animation feature
    if (!disableAnimation) {
      this.triggerAnimation('click');
    }

    // Call click handler
    if (onClick) {
      onClick(event);
    }

    // Validation on click if configured
    if (validateOnClick) {
      const isValid = await this.validateInput();
      if (!isValid) {
        return; // Stop if validation fails
      }
    }
  };

  /**
   * Handle double click
   */
  private handleDoubleClick = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { onDoubleClick, disableInteractive } = this.props;

    if (disableInteractive) return;

    if (onDoubleClick) {
      onDoubleClick();
    }
  };

  /**
   * Handle key down
   */
  private handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>): void => {
    const { onKeyDown, validateOnClick } = this.props;

    if (onKeyDown) {
      // For validated button, we'll handle key events
      console.log('Key pressed:', event.key);
    }

    // Handle Ctrl+Enter
    if (event.ctrlKey && event.key === 'Enter') {
      if (validateOnClick) {
        this.validateInput();
      }
    }
  };

  /**
   * Handle touch start
   */
  private handleTouchStart = (event: React.TouchEvent<HTMLButtonElement>): void => {
    const { disableInteractive } = this.props;

    if (disableInteractive) return;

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

    console.log('Touch started on validated button');
  };

  /**
   * Handle touch end
   */
  private handleTouchEnd = (event: React.TouchEvent<HTMLButtonElement>): void => {
    const { disableInteractive } = this.props;

    if (disableInteractive) return;

    this.setState({
      isTouched: false,
      isLongPressing: false
    });

    console.log('Touch ended on validated button');
  };

  /**
   * Animation trigger (only if not disabled)
   */
  private triggerAnimation = (type: string): void => {
    const { disableAnimation, animationDuration = 300, onAnimationComplete } = this.props;

    if (disableAnimation) return;

    this.setState({
      isAnimating: true,
      animationType: type
    });

    setTimeout(() => {
      this.setState({
        isAnimating: false,
        animationType: undefined
      });

      if (onAnimationComplete) {
        onAnimationComplete();
      }
    }, animationDuration);
  };

  /**
   * Validation logic
   */
  private validateInput = async (): Promise<boolean> => {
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
        return false;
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
          return result;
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
          return false;
        }
      }

      // Default to valid
      this.setState({
        isValid: true,
        showValidationMessage: false,
        validationMessage: '',
        isValidating: false
      });

      return true;

    } catch (error) {
      this.setState({
        isValid: false,
        showValidationMessage: true,
        validationMessage: 'Validation error',
        isValidating: false
      });
      return false;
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
      className = '',
      disableAnimation,
      disableInteractive
    } = this.props;

    const {
      isHovered,
      isActive,
      isClicked,
      isValid,
      showValidationMessage,
      isAnimating,
      isTouched,
      isLongPressing
    } = this.state;

    const classes = [
      'button',
      `button-${buttonVariant}`,
      `button-${size}`,
      disabled && 'button-disabled',
      !disableInteractive && isHovered && 'button-hovered',
      !disableInteractive && isActive && 'button-active',
      !disableInteractive && isClicked && 'button-clicked',
      !isValid && showValidationMessage && 'button-invalid',
      isValid && !showValidationMessage && 'button-valid',
      !disableAnimation && isAnimating && 'button-animating',
      !disableInteractive && isTouched && 'button-touched',
      !disableInteractive && isLongPressing && 'button-long-pressing',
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
      testId = 'validated-button',
      ariaLabel,
      disableAnimation,
      disableInteractive
    } = this.props;

    const {
      showValidationMessage,
      validationMessage,
      isValid,
      isValidating,
      isAnimating,
      isTouched,
      isLongPressing
    } = this.state;

    return (
      <div className="validated-button-container" data-testid={testId}>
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
          {!disableAnimation && isValidating && <span className="button-validating-spinner">⟳</span>}
          {!disableAnimation && isAnimating && <span className="button-animation-indicator">✨</span>}
        </button>

        {showValidationMessage && !isValid && validationMessage && (
          <div className="button-validation-message">
            {validationMessage}
          </div>
        )}

        {!disableInteractive && isTouched && <div className="touch-indicator" />}
        {!disableInteractive && isLongPressing && <div className="long-press-indicator" />}
      </div>
    );
  }
}

export default ValidatedButton;
