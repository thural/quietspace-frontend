/**
 * Base CheckBox Component - Display Only
 * 
 * Revolutionary atomic component with generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import React, { PureComponent, ChangeEvent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { BaseClassComponent } from '../../../shared/base/BaseClassComponent.types';
import type { IBaseCheckBoxProps } from './interfaces/ICheckBox.base';

/**
 * Base CheckBox Component - Single Responsibility: CheckBox Display Only
 * 
 * Renders checkbox UI with all display functionality
 * but no interaction or validation logic.
 */
export class BaseCheckBox extends PureComponent<IBaseCheckBoxProps> {

  static defaultProps: Partial<IBaseCheckBoxProps> = {
    checked: false,
    checkBoxSize: 'md',
    disabled: false,
    error: false,
    mounted: true,
    isFocused: false,
  };

  /**
   * Handle change
   */
  protected handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const { onChange } = this.props;

    if (onChange) {
      onChange(event);
    }
  };

  /**
   * Handle focus
   */
  protected handleFocus = (): void => {
    const { onFocus } = this.props;

    if (onFocus) {
      onFocus();
    }
  };

  /**
   * Handle blur
   */
  protected handleBlur = (): void => {
    const { onBlur } = this.props;

    if (onBlur) {
      onBlur();
    }
  };

  /**
   * Render checkbox input
   */
  protected renderInput = (): ReactNode => {
    const { theme, checked, disabled, error, checkBoxSize = 'md', value, testId } = this.props;

    if (!theme) {
      throw new Error('BaseCheckBox component requires a theme prop');
    }

    return (
      <input
        type="checkbox"
        className={this.getInputStyles()}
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
  protected renderLabel = (): ReactNode => {
    const { theme, label, checkBoxSize = 'md', disabled } = this.props;

    if (!theme) {
      throw new Error('BaseCheckBox component requires a theme prop');
    }

    if (!label) {
      return null;
    }

    return (
      <label className={this.getLabelStyles()}>
        {label}
      </label>
    );
  };

  /**
   * Get input styles
   */
  protected getInputStyles = (): string => {
    const { theme, checked, disabled, error, checkBoxSize = 'md', styleConfig } = this.props;

    const size = checkBoxSize || styleConfig?.size || 'md';
    const isDisabled = disabled || styleConfig?.disabled;
    const hasError = error || styleConfig?.error;
    const isChecked = checked || styleConfig?.checked;

    return cx(
      'checkbox-input',
      `checkbox-input--${size}`,
      {
        'checkbox-input--disabled': isDisabled,
        'checkbox-input--error': hasError,
        'checkbox-input--checked': isChecked,
      }
    );
  };

  /**
   * Get label styles
   */
  protected getLabelStyles = (): string => {
    const { theme, checkBoxSize = 'md', disabled, styleConfig } = this.props;

    const size = checkBoxSize || styleConfig?.size || 'md';
    const isDisabled = disabled || styleConfig?.disabled;

    return cx(
      'checkbox-label',
      `checkbox-label--${size}`,
      {
        'checkbox-label--disabled': isDisabled,
      }
    );
  };

  /**
   * Get wrapper styles
   */
  protected getWrapperStyles = (): string => {
    const { theme, checked, disabled, error, checkBoxSize = 'md', isFocused, styleConfig, className } = this.props;

    const size = checkBoxSize || styleConfig?.size || 'md';
    const isDisabled = disabled || styleConfig?.disabled;
    const hasError = error || styleConfig?.error;
    const isChecked = checked || styleConfig?.checked;
    const isFocusedState = isFocused || styleConfig?.focused;

    return cx(
      'checkbox-wrapper',
      `checkbox-wrapper--${size}`,
      {
        'checkbox-wrapper--disabled': isDisabled,
        'checkbox-wrapper--error': hasError,
        'checkbox-wrapper--checked': isChecked,
        'checkbox-wrapper--focused': isFocusedState,
      },
      className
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
      checkBoxSize = 'md',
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
      styleConfig,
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
      throw new Error('BaseCheckBox component requires a theme prop');
    }

    return (
      <div
        className={this.getWrapperStyles()}
        data-testid={testId}
        {...restProps}
      >
        <div className="checkbox-content">
          {this.renderInput()}
          {this.renderLabel()}
        </div>
      </div>
    );
  }
}

export default BaseCheckBox;
