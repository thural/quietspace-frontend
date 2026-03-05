/**
 * Validated Input Component
 * 
 * Revolutionary atomic component with single responsibility for validated input display.
 * Uses BaseClassComponent for validation state management.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IValidatedInputProps } from './interfaces/IInput.validated';

/**
 * Validated Input Component State
 */
interface IValidatedInputState extends IBaseComponentState {
  /** Focus state for visual feedback */
  isFocused?: boolean;

  /** Hover state for visual feedback */
  isHovered?: boolean;

  /** Current value for validation */
  currentValue?: string;

  /** Character count */
  characterCount?: number;

  /** Validation state */
  isValid?: boolean;

  /** Show validation state */
  showValidation?: boolean;
}

/**
 * Validated Input Component - Single Responsibility: Validation Display
 * 
 * PERFECT: Uses BaseClassComponent for validation state functionality
 * - Has validation state (isValid, showValidation, currentValue, characterCount)
 * - Has side effects (validation logic, character counting)
 * - Follows proper base class component decision logic
 */
export class ValidatedInput extends BaseClassComponent<IValidatedInputProps, IValidatedInputState> {
  static displayName = 'ValidatedInput';

  /**
   * Initialize component state following base class patterns
   */
  protected getInitialState(): Partial<IValidatedInputState> {
    return {
      isFocused: false,
      isHovered: false,
      currentValue: '',
      characterCount: 0,
      isValid: true,
      showValidation: false,
    };
  }

  /**
   * Validate input value
   */
  private validateValue = (value: string): boolean => {
    const {
      required,
      minLength,
      maxLength,
      pattern,
      rules
    } = this.props;

    // Required validation
    if (required && !value.trim()) {
      return false;
    }

    // Min length validation
    if (minLength && value.length < minLength) {
      return false;
    }

    // Max length validation
    if (maxLength && value.length > maxLength) {
      return false;
    }

    // Pattern validation
    if (pattern && !new RegExp(pattern).test(value)) {
      return false;
    }

    // Custom validation rules
    if (rules) {
      return rules.every((rule: any) => rule.validator(value));
    }

    return true;
  };

  /**
   * Handle focus event
   */
  private handleFocus = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    this.safeSetState({ isFocused: true, showValidation: true });
    this.props.onFocus?.(event);
  };

  /**
   * Handle blur event
   */
  private handleBlur = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    this.safeSetState({ isFocused: false });
    this.props.onBlur?.(event);
  };

  /**
   * Handle change event
   */
  private handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = event.target.value;
    const isValid = this.validateValue(value);

    this.safeSetState({
      currentValue: value,
      characterCount: value.length,
      isValid,
      showValidation: true
    });

    this.props.onChange?.(event);
  };

  /**
   * Handle input event
   */
  private handleInput = (event: React.FormEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const target = event.target as HTMLInputElement | HTMLTextAreaElement;
    const value = target.value;
    const isValid = this.validateValue(value);

    this.safeSetState({
      currentValue: value,
      characterCount: value.length,
      isValid,
      showValidation: true
    });

    this.props.onInput?.(event);
  };

  /**
   * Render validation message
   */
  private renderValidationMessage = (): ReactNode => {
    const { error, errorText, helperText } = this.props;
    const { isValid, showValidation } = this.state;

    if (!showValidation) return null;

    if (error || !isValid) {
      return (
        <div className="input-validation-message input-error">
          {errorText || 'This field has an error'}
        </div>
      );
    }

    if (helperText) {
      return (
        <div className="input-validation-message input-helper">
          {helperText}
        </div>
      );
    }

    return null;
  };

  /**
   * Render character count
   */
  private renderCharacterCount = (): ReactNode => {
    const { showCharacterCount, maxCharacterCount, maxLength } = this.props;
    const { characterCount = 0 } = this.state;

    if (!showCharacterCount) return null;

    const maxCount = maxCharacterCount || maxLength;
    const isOverLimit = maxCount && characterCount > maxCount;

    return (
      <div className={`input-character-count ${isOverLimit ? 'input-character-count-over' : ''}`}>
        {characterCount}{maxCount ? `/${maxCount}` : ''}
      </div>
    );
  };

  /**
   * Render validated input content following base class component patterns
   */
  protected renderContent(): ReactNode {
    const {
      inputVariant = 'outlined',
      inputType = 'text',
      placeholder,
      value,
      defaultValue,
      name,
      required = false,
      readOnly = false,
      maxLength,
      minLength,
      pattern,
      autoComplete,
      autoFocus = false,
      multiline = false,
      rows = 3,
      minHeight,
      inputLabel,
      icon,
      iconPosition = 'left',
      iconSize,
      iconColor,
      showIcon = false,
      iconSpacing,
      onIconClick,
      startAdornment,
      endAdornment,
      className,
      testId
    } = this.props;

    const { isFocused, isHovered, isValid, showValidation } = this.state;

    // Build input classes based on props and state
    const inputClasses = [
      'input',
      `input-${inputVariant}`,
      required && 'input-required',
      readOnly && 'input-readonly',
      multiline && 'input-multiline',
      isFocused && 'input-focused',
      isHovered && 'input-hovered',
      showValidation && !isValid && 'input-error',
      showValidation && isValid && 'input-success',
      className
    ].filter(Boolean).join(' ');

    // Build container classes
    const containerClasses = [
      'input-container',
      `input-container-${inputVariant}`,
      showIcon && `input-with-icon-${iconPosition}`,
      (startAdornment || endAdornment) && 'input-with-adornment',
      isFocused && 'input-container-focused',
      showValidation && !isValid && 'input-container-error',
      showValidation && isValid && 'input-container-success',
      className
    ].filter(Boolean).join(' ');

    // Render icon if provided
    const renderIcon = () => {
      if (!showIcon || !icon) return null;

      const iconClasses = [
        'input-icon',
        `input-icon-${iconPosition}`,
        onIconClick && 'input-icon-clickable'
      ].filter(Boolean).join(' ');

      const iconStyle: React.CSSProperties = {
        color: iconColor,
        fontSize: iconSize ? `var(--font-size-${iconSize})` : undefined
      };

      return (
        <span
          className={iconClasses}
          style={iconStyle}
          onClick={onIconClick}
        >
          {typeof icon === 'string' ? <span>{icon}</span> : icon}
        </span>
      );
    };

    // Render adornments
    const renderAdornment = (adornment: ReactNode, position: 'start' | 'end') => {
      if (!adornment) return null;

      return (
        <span className={`input-adornment input-adornment-${position}`}>
          {adornment}
        </span>
      );
    };

    // Render label if provided
    const renderLabel = () => {
      if (!inputLabel) return null;

      return (
        <label className="input-label" htmlFor={this.props.id}>
          {inputLabel}
          {required && <span className="input-required-indicator">*</span>}
        </label>
      );
    };

    // Input element props
    const inputProps = {
      type: inputType,
      placeholder,
      value,
      defaultValue,
      name,
      required,
      readOnly,
      maxLength,
      minLength,
      pattern,
      autoComplete,
      autoFocus,
      className: inputClasses,
      style: minHeight ? { minHeight } : undefined,
      'data-testid': testId || 'validated-input',
      onFocus: this.handleFocus,
      onBlur: this.handleBlur,
      onChange: this.handleChange,
      onInput: this.handleInput,
      ...this.getAriaProps()
    };

    // Render input element
    const renderInputElement = () => {
      if (multiline) {
        return (
          <textarea
            {...inputProps}
            rows={rows}
          />
        );
      }

      return <input {...inputProps} />;
    };

    return (
      <div className={containerClasses}>
        {renderLabel()}

        <div className="input-wrapper">
          {iconPosition === 'left' && renderIcon()}
          {renderAdornment(startAdornment, 'start')}

          {renderInputElement()}

          {renderAdornment(endAdornment, 'end')}
          {iconPosition === 'right' && renderIcon()}
        </div>

        {this.renderValidationMessage()}
        {this.renderCharacterCount()}
      </div>
    );
  }
}

export default ValidatedInput;
