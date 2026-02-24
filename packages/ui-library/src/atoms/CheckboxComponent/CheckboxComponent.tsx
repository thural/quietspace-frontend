import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import React, { ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';
import { ICheckboxProps, ICheckboxState } from './interfaces';
import { CheckboxWrapper, CheckboxInput, CheckboxLabel } from './styles';

/**
 * Extended state interface for CheckboxComponent
 */
interface ICheckboxExtendedState extends ICheckboxState, IBaseComponentState {
  /** Additional state properties if needed */
}

/**
 * Enterprise Checkbox Component
 * 
 * Consolidated checkbox component that handles both CheckboxComponent and CheckBox use cases.
 * Features enhanced theme integration, accessibility, and enterprise patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export class CheckboxComponent extends BaseClassComponent<ICheckboxProps, ICheckboxExtendedState> {
  static displayName = 'CheckboxComponent';

  static defaultProps: Partial<ICheckboxProps> = {
    checked: false,
    disabled: false,
    variant: 'default'
  };

  protected override getInitialState(): Partial<ICheckboxExtendedState> {
    return {
      isFocused: false
    };
  }

  private handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { onChange, onValueChange, value } = this.props;
    const checked = event.target.checked;

    // Call standard onChange
    if (onChange) {
      onChange(checked);
    }

    // Call enhanced onValueChange if value is provided
    if (onValueChange && value !== undefined) {
      onValueChange(value, checked);
    }
  };

  private handleFocus = (): void => {
    this.safeSetState({ isFocused: true });
  };

  private handleBlur = (): void => {
    this.safeSetState({ isFocused: false });
  };

  protected override renderContent(): ReactNode {
    const {
      checked = false,
      disabled = false,
      variant = 'default',
      label,
      className,
      theme,
      value,
      name,
      required,
      autoFocus,
      ariaLabel,
      ariaDescribedBy,
      testId,
      onChange,
      onValueChange,
      ...props
    } = this.props;

    return (
      <div
        className={cx(CheckboxWrapper(theme), className)}
        data-testid={testId || 'checkbox-component'}
        {...props}
      >
        <input
          className={CheckboxInput(theme, variant)}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={this.handleChange}
          onFocus={this.handleFocus}
          onBlur={this.handleBlur}
          value={value}
          name={name}
          required={required}
          autoFocus={autoFocus}
          aria-label={ariaLabel || label}
          aria-describedby={ariaDescribedBy}
        />
        {label && (
          <label className={CheckboxLabel(theme)}>
            {label}
          </label>
        )}
      </div>
    );
  }
}

export default CheckboxComponent;
