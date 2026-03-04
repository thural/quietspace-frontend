import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../base/BaseClassComponent';
import React, { ReactNode } from 'react';
import { ICheckboxProps, ICheckboxState } from './interfaces';
import { CheckboxWrapper, CheckboxInput, CheckboxLabel } from './styles';

/**
 * Enterprise Checkbox Component
 * 
 * Consolidated checkbox component that handles both CheckboxComponent and CheckBox use cases.
 * Features enhanced theme integration, accessibility, and enterprise patterns.
 */
class CheckboxComponent extends BaseClassComponent<ICheckboxProps, ICheckboxState> {
  static defaultProps: Partial<ICheckboxProps> = {
    checked: false,
    disabled: false,
    variant: 'default'
  };

  protected override getInitialState(): Partial<ICheckboxState> {
    return {
      isFocused: false
    };
  }

  protected renderContent(): ReactNode {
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
      testId
    } = this.props;

    return (
      <div className={`${CheckboxWrapper(theme)} ${className || ''}`}>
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
          data-testid={testId || 'checkbox-component'}
        />
        {label && <label className={CheckboxLabel(theme)}>{label}</label>}
      </div>
    );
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
    this.setState({ isFocused: true });
  };

  private handleBlur = (): void => {
    this.setState({ isFocused: false });
  };
}

export default CheckboxComponent;
