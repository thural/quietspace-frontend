/**
 * Validated Button Component
 * 
 * Revolutionary atomic component with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IValidatedButtonProps } from './interfaces/IButton.validated';

/**
 * Validated Button Component State
 */
interface IValidatedButtonState extends IBaseComponentState {
  /** Validation state */
  isValid?: boolean;
  
  /** Show validation message */
  showValidationMessage?: boolean;
  
  /** Validation message */
  validationMessage?: string;
  
  /** Is validating */
  isValidating?: boolean;
}

/**
 * Validated Button Component - Single Responsibility: Validated Interactive Display
 * Uses complete generalized interfaces for maximum code reuse
 */
export class ValidatedButton extends BaseClassComponent<IValidatedButtonProps, IValidatedButtonState> {
  static displayName = 'ValidatedButton';

  /**
   * Get initial state
   */
  protected getInitialState(): Partial<IValidatedButtonState> {
    return {
      isValid: true,
      showValidationMessage: false,
      validationMessage: '',
      isValidating: false
    };
  }

  /**
   * Validate button
   */
  private validateButton = async (): Promise<boolean> => {
    const { validator, required, onBeforeValidate, onValidationFailure, onValidationSuccess } = this.props;
    
    // Run before validation callback
    if (onBeforeValidate) {
      const canProceed = await onBeforeValidate();
      if (!canProceed) {
        return false;
      }
    }

    this.setState({ isValidating: true, showValidationMessage: false });

    try {
      let isValid = true;
      let message = '';

      // Required validation
      if (required) {
        isValid = false;
        message = 'This field is required';
      }

      // Custom validator
      if (isValid && validator) {
        const result = validator(this.props);
        if (typeof result === 'boolean') {
          isValid = result;
          message = isValid ? '' : 'Invalid input';
        } else {
          isValid = false;
          message = result;
        }
      }

      this.setState({
        isValid,
        showValidationMessage: !isValid && this.props.showValidationMessage !== false,
        validationMessage: message,
        isValidating: false
      });

      // Callbacks
      if (isValid && onValidationSuccess) {
        onValidationSuccess();
      } else if (!isValid && onValidationFailure) {
        onValidationFailure(message);
      }

      return isValid;
    } catch (error) {
      this.setState({
        isValid: false,
        showValidationMessage: true,
        validationMessage: 'Validation error occurred',
        isValidating: false
      });

      if (onValidationFailure) {
        onValidationFailure('Validation error occurred');
      }

      return false;
    }
  };

  /**
   * Handle click with validation
   */
  private handleClick = async (event: React.MouseEvent<HTMLButtonElement>) => {
    const { preventClickWhenInvalid, onClick } = this.props;
    const { isValid } = this.state;

    // Validate if needed
    if (this.props.validated !== false) {
      const isNowValid = await this.validateButton();
      
      // Prevent click if invalid and configured to do so
      if (!isNowValid && preventClickWhenInvalid) {
        event.preventDefault();
        return;
      }
    }

    // Call original onClick
    if (onClick) {
      onClick(event);
    }
  };

  /**
   * Render validation icon
   */
  private renderValidationIcon = (): ReactNode => {
    const { validationIcon } = this.props;
    const { isValid, showValidationMessage } = this.state;

    if (!showValidationMessage || !validationIcon) {
      return null;
    }

    return (
      <span className="button-validation-icon">
        {isValid ? validationIcon : '⚠️'}
      </span>
    );
  };

  /**
   * Render validation message
   */
  private renderValidationMessage = (): ReactNode => {
    const { showValidationMessage } = this.props;
    const { showValidationMessage: shouldShow, validationMessage } = this.state;

    if (!showValidationMessage || !shouldShow || !validationMessage) {
      return null;
    }

    return (
      <div className="button-validation-message">
        {validationMessage}
      </div>
    );
  };

  /**
   * Render content
   */
  protected renderContent(): ReactNode {
    const { 
      children, 
      buttonVariant = 'primary', 
      size = 'md', 
      fullWidth = false,
      rounded = false,
      outlined = false,
      gradient = false,
      type = 'button',
      disabled = false,
      className = '',
      testId = '',
      theme
    } = this.props;

    const { isValid, isValidating } = this.state;

    const buttonClasses = [
      'button',
      `button-${buttonVariant}`,
      `button-${size}`,
      fullWidth && 'button-full-width',
      rounded && 'button-rounded',
      outlined && 'button-outlined',
      gradient && 'button-gradient',
      !isValid && 'button-invalid',
      isValidating && 'button-validating',
      className
    ].filter(Boolean).join(' ');

    return (
      <div className="button-wrapper">
        <button
          className={buttonClasses}
          type={type}
          disabled={disabled || isValidating}
          onClick={this.handleClick}
          data-testid={testId || 'validated-button'}
          aria-invalid={!isValid}
        >
          {children}
          {this.renderValidationIcon()}
          {isValidating && <span className="button-validating-spinner">⟳</span>}
        </button>
        {this.renderValidationMessage()}
      </div>
    );
  }
}

export default ValidatedButton;
