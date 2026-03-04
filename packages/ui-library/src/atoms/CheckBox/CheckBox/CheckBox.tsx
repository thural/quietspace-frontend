/**
 * CheckBox Component - Pure UI Component
 * 
 * Pure checkbox component that renders UI without internal state management.
 * All business logic is handled by CheckBoxContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ChangeEvent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { createCheckBoxWrapperStyles, createCheckBoxInputStyles, createCheckBoxLabelStyles } from './styles';

/**
 * CheckBox size type
 */
export type CheckBoxSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * CheckBox component props interface
 */
export interface ICheckBoxProps {
  /** Whether the checkbox is checked */
  checked?: boolean;
  /** Change handler */
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  /** Checkbox label */
  label?: string;
  /** Checkbox size */
  size?: CheckBoxSize;
  /** Disabled state */
  disabled?: boolean;
  /** Error state */
  error?: boolean;
  /** Checkbox value */
  value?: string;
  /** Additional className for styling */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Theme tokens object */
  theme?: ThemeTokens;
  
  // Container-managed props
  /** Component mounted state from container */
  mounted?: boolean;
  /** Focus state from container */
  isFocused?: boolean;
  /** Focus handler from container */
  onFocus?: () => void;
  /** Blur handler from container */
  onBlur?: () => void;
}

/**
 * Pure CheckBox Component
 * 
 * Renders checkbox UI without internal state management.
 * All business logic is handled by CheckBoxContainer.
 */
class CheckBox extends PureComponent<ICheckBoxProps> {

  static defaultProps: Partial<ICheckBoxProps> = {
    checked: false,
    size: 'md',
    disabled: false,
    error: false,
    mounted: false,
    isFocused: false,
  };

  /**
   * Handle change
   */
  private handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const { onChange } = this.props;
    
    if (onChange) {
      onChange(event);
    }
  };

  /**
   * Handle focus
   */
  private handleFocus = (): void => {
    const { onFocus } = this.props;
    
    if (onFocus) {
      onFocus();
    }
  };

  /**
   * Handle blur
   */
  private handleBlur = (): void => {
    const { onBlur } = this.props;
    
    if (onBlur) {
      onBlur();
    }
  };

  /**
   * Render checkbox input
   */
  private renderInput = (): ReactNode => {
    const { theme, checked, disabled, error, size = 'md', value, testId } = this.props;

    if (!theme) {
      throw new Error('CheckBox component requires a theme prop');
    }

    return (
      <input
        type="checkbox"
        className={createCheckBoxInputStyles(theme, { checked, disabled, error, size })}
        checked={checked}
        disabled={disabled}
        value={value}
        onChange={this.handleChange}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        data-testid={testId}
        aria-checked={checked}
        aria-disabled={disabled}
        aria-invalid={error}
      />
    );
  };

  /**
   * Render checkbox label
   */
  private renderLabel = (): ReactNode => {
    const { theme, label, size = 'md', disabled } = this.props;

    if (!theme) {
      throw new Error('CheckBox component requires a theme prop');
    }

    if (!label) {
      return null;
    }

    return (
      <label className={createCheckBoxLabelStyles(theme, { size, disabled })}>
        {label}
      </label>
    );
  };

  /**
   * Render component
   */
  override render(): ReactNode {
    const {
      checked = false,
      onChange,
      label,
      size = 'md',
      disabled = false,
      error = false,
      value,
      className,
      testId,
      theme,
      mounted,
      isFocused,
      onFocus,
      onBlur,
      ...restProps
    } = this.props;

    if (!mounted) {
      return (
        <div className={cx('checkbox-loading', className)} data-testid={testId}>
          <div className="loading-placeholder">...</div>
        </div>
      );
    }

    if (!theme) {
      throw new Error('CheckBox component requires a theme prop');
    }

    return (
      <div
        className={cx(
          'checkbox',
          `checkbox--${size}`,
          {
            'checkbox--checked': checked,
            'checkbox--disabled': disabled,
            'checkbox--error': error,
            'checkbox--focused': isFocused
          },
          className
        )}
        data-testid={testId}
        {...restProps}
      >
        <div className={createCheckBoxWrapperStyles(theme, { checked, disabled, error, size, focused: isFocused })}>
          {this.renderInput()}
          {this.renderLabel()}
        </div>
      </div>
    );
  }
}

export default CheckBox;
