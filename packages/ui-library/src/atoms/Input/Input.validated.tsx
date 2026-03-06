/**
 * Validated Input Component - Validation Extension
 * 
 * Following hybrid component architecture principles:
 * - Extends BaseInput for universal functionality
 * - Adds validation-specific state and behavior
 * - Uses generic inheritance with zero type casting
 * - Reuses base functionality through super calls
 * - Perfect type safety throughout
 * 
 * Validation Features Added:
 * - State: isValid, showValidation, validationMessage, isValidating
 * - Logic: Real-time validation, character counting, error handling
 * - UI: Validation messages, character counts, error states
 * - Events: Validation callbacks, async validation support
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Final Hybrid Architecture
 */

import React, { type ReactNode } from 'react';
import { BaseInput, type IBaseInputState } from './Input.base';
import type { IValidatedInputProps } from './interfaces/IInput.validated';

/**
 * Validated Input Component State - Extension
 * Following hybrid architecture: Extend base state with validation-specific features
 */
export interface IValidatedInputState extends IBaseInputState {
  /** Whether current input value is valid */
  isValid: boolean;

  /** Whether to show validation state */
  showValidation: boolean;

  /** Current validation message */
  validationMessage: string;

  /** Whether validation is in progress */
  isValidating: boolean;

  /** Current character count */
  characterCount: number;

  /** Whether async validation is in progress */
  isAsyncValidating: boolean;

  /** Validation attempt count */
  validationAttempts: number;
}

/**
 * Validated Input Component - Validation Extension (Generic)
 * Following hybrid architecture: Generic inheritance with zero type casting
 */
export class ValidatedInput extends BaseInput<IValidatedInputProps, IValidatedInputState> {
  static displayName = 'ValidatedInput';

  /**
   * Extended state initialization
   * Following hybrid architecture: Merge with super.getInitialState()
   */
  protected getInitialState(): Partial<IValidatedInputState> {
    return {
      ...super.getInitialState(), // ✅ Reuse base state
      isValid: true,
      showValidation: false,
      validationMessage: '',
      isValidating: false,
      characterCount: 0,
      isAsyncValidating: false,
      validationAttempts: 0
    };
  }

  /**
   * Validate input value with comprehensive validation logic
   * Following hybrid architecture: Validation-specific logic only
   */
  private validateValue = async (value: string): Promise<{ isValid: boolean; message: string }> => {
    const {
      required,
      minLength,
      maxLength,
      pattern,
      rules,
      validator,
      asyncValidation,
      asyncValidator,
      asyncValidationTimeout = 3000
    } = this.props; // ✅ Properly typed!

    // Update validation state
    this.setState({ isValidating: true, validationAttempts: this.state.validationAttempts + 1 }); // ✅ Automatically typed!

    try {
      // Required validation
      if (required && !value.trim()) {
        return { isValid: false, message: 'This field is required' };
      }

      // Min length validation
      if (minLength && value.length < minLength) {
        return { isValid: false, message: `Minimum ${minLength} characters required` };
      }

      // Max length validation
      if (maxLength && value.length > maxLength) {
        return { isValid: false, message: `Maximum ${maxLength} characters allowed` };
      }

      // Pattern validation
      if (pattern && !new RegExp(pattern).test(value)) {
        return { isValid: false, message: 'Invalid format' };
      }

      // Custom validation rules
      if (rules) {
        for (const rule of rules) {
          const result = rule.validator(value);
          if (!result) {
            return { isValid: false, message: rule.message || 'Validation failed' };
          }
        }
      }

      // Custom validator function
      if (validator) {
        const result = validator(value);
        if (typeof result === 'boolean') {
          if (!result) {
            return { isValid: false, message: 'Invalid input' };
          }
        } else if (typeof result === 'string') {
          return { isValid: false, message: result };
        }
      }

      // Async validation
      if (asyncValidation && asyncValidator) {
        this.setState({ isAsyncValidating: true }); // ✅ Automatically typed!

        const timeoutPromise = new Promise<never>((_, reject) => {
          setTimeout(() => reject(new Error('Validation timeout')), asyncValidationTimeout);
        });

        try {
          const asyncResult = await Promise.race([
            asyncValidator(value),
            timeoutPromise
          ]);

          this.setState({ isAsyncValidating: false }); // ✅ Automatically typed!

          if (typeof asyncResult === 'boolean') {
            if (!asyncResult) {
              return { isValid: false, message: 'Validation failed' };
            }
          } else if (typeof asyncResult === 'string') {
            return { isValid: false, message: asyncResult };
          }
        } catch (error) {
          this.setState({ isAsyncValidating: false }); // ✅ Automatically typed!
          return { isValid: false, message: 'Validation timeout or error' };
        }
      }

      return { isValid: true, message: '' };

    } finally {
      this.setState({ isValidating: false }); // ✅ Automatically typed!
    }
  };

  /**
   * Handle focus event with validation
   * Following hybrid architecture: Add validation logic before base focus
   */
  protected handleFocus = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { validateOnFocus, onValidationStart } = this.props; // ✅ Properly typed!

    // Add validation logic before base focus
    if (validateOnFocus) {
      if (onValidationStart) {
        onValidationStart();
      }
      this.performValidation(event.target.value);
    }

    // Reuse base focus handling - call public base method
    this.baseHandleFocus(event); // ✅ Works with generic inheritance!
  };

  /**
   * Handle blur event with validation
   * Following hybrid architecture: Add validation logic before base blur
   */
  protected handleBlur = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { validateOnBlur, onValidationStart } = this.props; // ✅ Properly typed!

    // Add validation logic before base blur
    if (validateOnBlur) {
      if (onValidationStart) {
        onValidationStart();
      }
      this.performValidation(event.target.value);
    }

    // Reuse base blur handling - call public base method
    this.baseHandleBlur(event); // ✅ Works with generic inheritance!
  };

  /**
   * Handle change event with validation
   * Following hybrid architecture: Add validation logic before base change
   */
  protected handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const value = event.target.value;
    const {
      validateOnChange,
      validateOnInput,
      showCharacterCount,
      onValidationStart,
      onCharacterCountChange
    } = this.props; // ✅ Properly typed!

    // Update character count
    const newCharacterCount = value.length;
    this.setState({ characterCount: newCharacterCount }); // ✅ Automatically typed!

    // Call character count change callback
    if (showCharacterCount && onCharacterCountChange) {
      onCharacterCountChange(newCharacterCount);
    }

    // Add validation logic before base change
    if (validateOnChange || validateOnInput) {
      if (onValidationStart) {
        onValidationStart();
      }
      this.performValidation(value);
    }

    // Reuse base change handling - call public base method
    this.baseHandleChange(event); // ✅ Works with generic inheritance!
  };

  /**
   * Handle input event with real-time validation
   * Following hybrid architecture: Real-time validation support
   */
  protected handleInput = (event: React.FormEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const target = event.target as HTMLInputElement | HTMLTextAreaElement;
    const value = target.value;
    const {
      validateOnInput,
      showCharacterCount,
      onValidationStart,
      onCharacterCountChange,
      onInput
    } = this.props; // ✅ Properly typed!

    // Update character count
    const newCharacterCount = value.length;
    this.setState({ characterCount: newCharacterCount }); // ✅ Automatically typed!

    // Call character count change callback
    if (showCharacterCount && onCharacterCountChange) {
      onCharacterCountChange(newCharacterCount);
    }

    // Real-time validation
    if (validateOnInput) {
      if (onValidationStart) {
        onValidationStart();
      }
      this.performValidation(value);
    }

    // Call input callback
    if (onInput) {
      onInput(event);
    }
  };

  /**
   * Perform validation with debouncing and callbacks
   * Following hybrid architecture: Comprehensive validation logic
   */
  private performValidation = async (value: string): Promise<void> => {
    const {
      validationDebounce = 300,
      onValidationSuccess,
      onValidationError,
      onValidationComplete,
      formatValidationMessage
    } = this.props; // ✅ Properly typed!

    // Clear existing timeout
    if (this.validationTimeout) {
      clearTimeout(this.validationTimeout);
    }

    // Debounce validation
    this.validationTimeout = setTimeout(async () => {
      try {
        const result = await this.validateValue(value);

        // Update validation state
        this.setState({
          isValid: result.isValid,
          showValidation: true,
          validationMessage: formatValidationMessage
            ? formatValidationMessage(result.message, value)
            : result.message
        }); // Automatically typed!

        // Call validation callbacks
        if (result.isValid && onValidationSuccess) {
          onValidationSuccess();
        }

        if (!result.isValid && onValidationError) {
          onValidationError(result.message);
        }

        if (onValidationComplete) {
          onValidationComplete(result.isValid, result.message, value);
        }

      } catch (error) {
        // Handle validation errors
        const errorMessage = error instanceof Error ? error.message : 'Validation error';

        this.setState({
          isValid: false,
          showValidation: true,
          validationMessage: errorMessage
        }); // Automatically typed!

        if (onValidationError) {
          onValidationError(errorMessage);
        }
      }
    }, validationDebounce);
  };

  private validationTimeout: NodeJS.Timeout | null = null;

  /**
   * Component will unmount cleanup
   * Following hybrid architecture: Proper cleanup
   */
  public componentWillUnmount(): void {
    if (this.validationTimeout) {
      clearTimeout(this.validationTimeout);
      this.validationTimeout = null;
    }
    super.componentWillUnmount?.();
  }

  /**
   * Render validation message
   * Following hybrid architecture: Validation-specific UI
   */
  private renderValidationMessage = (): ReactNode => {
    const {
      showErrorText = true,
      errorText,
      helperText,
      showHelperText = true,
      showValidationIcon,
      validIcon,
      invalidIcon
    } = this.props; // ✅ Properly typed!

    const { isValid, showValidation, validationMessage } = this.state; // ✅ Properly typed!

    if (!showValidation) return null;

    if (!isValid && showErrorText) {
      return (
        <div className="input-validation-message input-error">
          {showValidationIcon && invalidIcon && (
            <span className="input-validation-icon">{invalidIcon}</span>
          )}
          {validationMessage || errorText || 'This field has an error'}
        </div>
      );
    }

    if (isValid && showHelperText && helperText) {
      return (
        <div className="input-validation-message input-helper">
          {showValidationIcon && validIcon && (
            <span className="input-validation-icon">{validIcon}</span>
          )}
          {helperText}
        </div>
      );
    }

    return null;
  };

  /**
   * Render character count
   * Following hybrid architecture: Character count UI
   */
  private renderCharacterCount = (): ReactNode => {
    const {
      showCharacterCount = false,
      maxCharacters,
      maxLength
    } = this.props; // ✅ Properly typed!

    const { characterCount } = this.state; // ✅ Properly typed!

    if (!showCharacterCount) return null;

    const maxCount = maxCharacters || maxLength;
    const isOverLimit = maxCount && characterCount > maxCount;

    return (
      <div className={`input-character-count ${isOverLimit ? 'input-character-count-over' : ''}`}>
        {characterCount}{maxCount ? `/${maxCount}` : ''}
      </div>
    );
  };

  /**
   * Render async validation indicator
   * Following hybrid architecture: Async validation UI
   */
  private renderAsyncValidationIndicator = (): ReactNode => {
    const {
      showAsyncValidationLoading = false,
      asyncValidationIndicator
    } = this.props; // ✅ Properly typed!

    const { isAsyncValidating } = this.state; // ✅ Properly typed!

    if (!showAsyncValidationLoading || !isAsyncValidating) return null;

    return (
      <div className="input-async-validation-loading">
        {asyncValidationIndicator || 'Validating...'}
      </div>
    );
  };

  /**
   * Get base classes with validation styling
   * Following hybrid architecture: Extend base classes with validation
   */
  protected getBaseClasses(): string {
    const baseClasses = super.getBaseClasses(); // ✅ Reuse base classes
    const { isValid, showValidation, isValidating } = this.state; // ✅ Properly typed!

    const validationClasses = [
      showValidation && !isValid && 'input-invalid',
      showValidation && isValid && 'input-valid',
      isValidating && 'input-validating'
    ].filter(Boolean).join(' ');

    return `${baseClasses} ${validationClasses}`.trim();
  }

  /**
   * Render validated input content
   * Following hybrid architecture: Reuse base render with validation additions
   */
  protected renderContent(): ReactNode {
    const baseRender = super.renderContent(); // ✅ Reuse base render
    const { showValidationBorder, showValidationBackground } = this.props; // ✅ Properly typed!
    const { isValid, showValidation } = this.state; // ✅ Properly typed!

    // Build container classes with validation styling
    const containerClasses = [
      'input-validated-container',
      showValidationBorder && showValidation && !isValid && 'input-validation-border-error',
      showValidationBorder && showValidation && isValid && 'input-validation-border-success',
      showValidationBackground && showValidation && !isValid && 'input-validation-background-error',
      showValidationBackground && showValidation && isValid && 'input-validation-background-success'
    ].filter(Boolean).join(' ');

    return (
      <div className={containerClasses}>
        {baseRender}

        {this.renderValidationMessage()}
        {this.renderCharacterCount()}
        {this.renderAsyncValidationIndicator()}
      </div>
    );
  }
}

export default ValidatedInput;
