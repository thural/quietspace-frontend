/**
 * CheckBox Component
 * 
 * A reusable checkbox component that follows enterprise architecture patterns.
 * Features proper decoupling, BaseClassComponent inheritance, and @emotion/css styling.
 * Uses prop injection pattern with className composition.
 * 
 * @author QuietSpace UI Library
 * @version 2.1.0
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import { BaseClassComponent } from '../../base/BaseClassComponent';
import { ChangeEvent, ReactNode } from 'react';
import { ICheckBoxProps, ICheckBoxState } from './interfaces';
import { createCheckBoxWrapperStyles, createCheckBoxInputStyles, createCheckBoxLabelStyles } from './styles';
import { cx } from '@emotion/css';

/**
 * Extended props interface for CheckBox component
 * Following enterprise prop injection pattern with required theme
 */
interface ICheckBoxExtendedProps extends ICheckBoxProps {
  /** Additional className for styling */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Theme object (required for enterprise consistency) */
  theme: import('@quiet-space/core-theming').ThemeTokens;
}

/**
 * Enterprise CheckBox Component
 */
export class CheckBox extends BaseClassComponent<ICheckBoxExtendedProps, ICheckBoxState> {
  static defaultProps: Partial<ICheckBoxExtendedProps> = {
    size: 'md',
    disabled: false,
    error: false,
    checked: false
  };

  protected override getInitialState(): Partial<ICheckBoxState> {
    return {
      checked: false,
      isFocused: false
    };
  }

  private handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const { onChange } = this.props;
    const checked = event.target.checked;

    // Update internal state
    this.setState({ checked });

    // Call external onChange handler
    if (onChange) {
      onChange(event);
    }
  };

  private handleFocus = (): void => {
    this.setState({ isFocused: true });
  };

  private handleBlur = (): void => {
    this.setState({ isFocused: false });
  };

  protected override renderContent(): ReactNode {
    const {
      value,
      size = 'md',
      disabled = false,
      error = false,
      theme,
      className,
      testId = 'checkbox',
      label
    } = this.props;

    const { checked, isFocused } = this.state;

    const wrapperStyles = createCheckBoxWrapperStyles(theme, { size, disabled, error });
    const inputStyles = createCheckBoxInputStyles(theme, { checked, size, error, focused: isFocused });
    const labelStyles = createCheckBoxLabelStyles(theme, { size });

    return (
      <div className={cx(wrapperStyles, className)} data-testid={testId}>
        <input
          className={inputStyles}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={this.handleChange}
          onFocus={this.handleFocus}
          onBlur={this.handleBlur}
          value={value}
          aria-checked={checked}
          aria-disabled={disabled}
        />
        {label && (
          <span className={labelStyles}>
            {label}
          </span>
        )}
      </div>
    );
  }
}

export default CheckBox;
