/**
 * Validated Button Component - Hybrid Architecture Implementation
 * 
 * Following hybrid component architecture principles:
 * - Extends BaseButton with Validation capabilities
 * - Inherits all universal functionality from BaseButton
 * - Adds only validation-specific logic and UI
 * - Uses super calls to maximize code reuse
 * 
 * Inherited from BaseButton:
 * - State: isDisabled, isHovered, isActive, isClicked, isLoading
 * - Handlers: handleClick, handleMouseEnter, handleMouseLeave, handleKeyDown
 * - CSS: getBaseClasses(), getAriaProps()
 * - Render: renderContent() base implementation
 * 
 * Added by ValidatedButton:
 * - Validation state: isValid, showValidationMessage, validationMessage, isValidating
 * - Validation logic: validateInput(), validation callbacks
 * - Validation UI: validation messages, loading indicators
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Hybrid Component Architecture
 */

import React, { type ReactNode } from 'react';
import { BaseButton, IBaseButtonState } from './Button.base';
import type { IBaseButtonProps } from './interfaces/IButton.base';

/**
 * Validated Button Component Props - Extends Base
 * Following hybrid architecture: Extend IBaseButtonProps with validation features
 */
export interface IValidatedButtonProps extends IBaseButtonProps {
  /** Whether to validate on click */
  validateOnClick?: boolean;

  /** Whether field is required */
  required?: boolean;

  /** Custom validator function */
  validator?: (value: any) => boolean | string;

  /** Validation success callback */
  onValidationSuccess?: () => void;

  /** Validation failure callback */
  onValidationFailure?: (message: string) => void;

  /** Validation callback before click */
  onBeforeValidate?: () => Promise<boolean> | boolean;
}

/**
 * Validated Button Component State - Extends Base
 * Following hybrid architecture: Extend IBaseButtonState with validation state
 */
export interface IValidatedButtonState extends IBaseButtonState {
  /** Whether input is currently valid */
  isValid: boolean;

  /** Whether to show validation message */
  showValidationMessage: boolean;

  /** Current validation message */
  validationMessage: string;

  /** Whether validation is in progress */
  isValidating: boolean;
}

/**
 * Validated Button Component - Hybrid Architecture Implementation
 * Following hybrid architecture: Extend BaseButton, not BaseClassComponent
 */
export class ValidatedButton extends BaseButton {
  static displayName = 'ValidatedButton';

  /**
   * Extended state - inherits base + adds validation
   * Following hybrid architecture: Merge with super.getInitialState()
   */
  protected getInitialState(): Partial<IValidatedButtonState> {
    return {
      ...super.getInitialState(), // Reuse base state
      isValid: true,
      showValidationMessage: false,
      validationMessage: '',
      isValidating: false
    };
  }

  /**
   * Enhanced click handler - inherits base + adds validation
   * Following hybrid architecture: Use super to reuse base logic
   */
  protected handleClick = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { validateOnClick, onBeforeValidate } = this.props as IValidatedButtonProps;

    // Add before validation callback
    if (onBeforeValidate) {
      const canProceed = onBeforeValidate();
      if (typeof canProceed === 'boolean' && !canProceed) {
        return; // Stop if before validation fails
      }
    }

    // Add validation logic before base click
    if (validateOnClick) {
      this.validateInput();
    }

    // Reuse base click handling - implement base logic directly
    const { disabled, onClick } = this.props;
    const { isDisabled, isLoading } = this.state as IBaseButtonState;

    // Universal disabled check
    if (disabled || isDisabled || isLoading) return;

    // Universal clicked state
    this.setState({ isClicked: true } as any);
    setTimeout(() => this.setState({ isClicked: false } as any), 200);

    // Universal click handling
    if (onClick) {
      onClick(event);
    }
  };

  /**
   * Validation-specific logic
   * Following hybrid architecture: Add only validation-specific functionality
   */
  private validateInput = (): void => {
    const { validator, required, onValidationSuccess, onValidationFailure } = this.props as IValidatedButtonProps;

    this.setState({ isValidating: true } as any);

    try {
      // Check required validation
      if (required && !this.props.children) {
        this.setState({
          isValid: false,
          showValidationMessage: true,
          validationMessage: 'This field is required',
          isValidating: false
        } as any);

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
          } as any);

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
          } as any);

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
      } as any);

    } catch (error) {
      this.setState({
        isValid: false,
        showValidationMessage: true,
        validationMessage: 'Validation error',
        isValidating: false
      } as any);
    }
  };

  /**
   * Enhanced CSS classes - inherits base + adds validation
   * Following hybrid architecture: Override getBaseClasses to add validation classes
   */
  protected getBaseClasses(): string {
    const baseClasses = super.getBaseClasses(); // Reuse base classes
    const { isValid, showValidationMessage, isValidating } = this.state as IValidatedButtonState;

    const validationClasses = [
      !isValid && showValidationMessage && 'button-invalid',
      isValid && !showValidationMessage && 'button-valid',
      isValidating && 'button-validating'
    ].filter(Boolean).join(' ');

    return `${baseClasses} ${validationClasses}`.trim();
  }

  /**
   * Enhanced render - inherits base + adds validation UI
   * Following hybrid architecture: Override renderContent to add validation UI
   */
  protected renderContent(): ReactNode {
    const baseRender = super.renderContent(); // Reuse base render
    const { showValidationMessage, validationMessage, isValid, isValidating } = this.state as IValidatedButtonState;

    return (
      <div className="validated-button-wrapper">
        {baseRender}
        {isValidating && (
          <div className="validation-loading" aria-live="polite">
            Validating...
          </div>
        )}
        {showValidationMessage && !isValid && validationMessage && (
          <div className="validation-message" role="alert">
            {validationMessage}
          </div>
        )}
      </div>
    );
  }
}

export default ValidatedButton;
