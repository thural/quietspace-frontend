/**
 * Interactive Input Component
 * 
 * Revolutionary atomic component with single responsibility for interactive input display.
 * Uses BaseClassComponent for state management and interaction handling.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IInteractiveInputProps } from './interfaces/IInput.interactive';

/**
 * Interactive Input Component State
 */
interface IInteractiveInputState extends IBaseComponentState {
  /** Focus state for visual feedback */
  isFocused?: boolean;

  /** Hover state for visual feedback */
  isHovered?: boolean;

  /** Current value for character counting */
  currentValue?: string;

  /** Character count */
  characterCount?: number;
}

/**
 * Interactive Input Component - Single Responsibility: Interactive Display
 * 
 * PERFECT: Uses BaseClassComponent for stateful interaction functionality
 * - Has interaction state (isFocused, isHovered, currentValue, characterCount)
 * - Has side effects (event handling, character counting)
 * - Follows proper base class component decision logic
 */
export class InteractiveInput extends BaseClassComponent<IInteractiveInputProps, IInteractiveInputState> {
  static displayName = 'InteractiveInput';

  /**
   * Initialize component state following base class patterns
   */
  protected getInitialState(): Partial<IInteractiveInputState> {
    return {
      isFocused: false,
      isHovered: false,
      currentValue: '',
      characterCount: 0,
    };
  }

  /**
   * Handle focus event
   */
  private handleFocus = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    this.safeSetState({ isFocused: true });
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
   * Handle mouse enter event
   */
  private handleMouseEnter = (event: React.MouseEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    this.safeSetState({ isHovered: true });
    this.props.onMouseEnter?.(event as React.MouseEvent<HTMLInputElement>);
  };

  /**
   * Handle mouse leave event
   */
  private handleMouseLeave = (event: React.MouseEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    this.safeSetState({ isHovered: false });
    this.props.onMouseLeave?.(event as React.MouseEvent<HTMLInputElement>);
  };

  /**
   * Handle change event
   */
  private handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = event.target.value;
    this.safeSetState({
      currentValue: value,
      characterCount: value.length
    });
    this.props.onChange?.(event);
  };

  /**
   * Handle input event
   */
  private handleInput = (event: React.FormEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const target = event.target as HTMLInputElement | HTMLTextAreaElement;
    const value = target.value;
    this.safeSetState({
      currentValue: value,
      characterCount: value.length
    });
    this.props.onInput?.(event);
  };

  /**
   * Handle key down event
   */
  private handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    this.props.onKeyDown?.(event);
  };

  /**
   * Handle key up event
   */
  private handleKeyUp = (event: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    this.props.onKeyUp?.(event);
  };

  /**
   * Render interactive input content following base class component patterns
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

    const { isFocused, isHovered, characterCount } = this.state;

    // Build input classes based on props and state
    const inputClasses = [
      'input',
      `input-${inputVariant}`,
      required && 'input-required',
      readOnly && 'input-readonly',
      multiline && 'input-multiline',
      isFocused && 'input-focused',
      isHovered && 'input-hovered',
      className
    ].filter(Boolean).join(' ');

    // Build container classes
    const containerClasses = [
      'input-container',
      `input-container-${inputVariant}`,
      showIcon && `input-with-icon-${iconPosition}`,
      (startAdornment || endAdornment) && 'input-with-adornment',
      isFocused && 'input-container-focused',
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
      'data-testid': testId || 'interactive-input',
      onFocus: this.handleFocus,
      onBlur: this.handleBlur,
      onMouseEnter: this.handleMouseEnter,
      onMouseLeave: this.handleMouseLeave,
      onChange: this.handleChange,
      onInput: this.handleInput,
      onKeyDown: this.handleKeyDown,
      onKeyUp: this.handleKeyUp,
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
      </div>
    );
  }
}

export default InteractiveInput;
