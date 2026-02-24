import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import { ChangeEvent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';
import { ICheckBoxProps, ICheckBoxState } from './interfaces';
import { CheckBoxInput, CheckBoxWrapper } from './styles';

/**
 * Extended props interface for CheckBox component
 */
interface ICheckBoxExtendedProps extends ICheckBoxProps {
  /** Additional className for styling */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Theme object for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;
}

/**
 * Extended state interface for CheckBox component
 */
interface ICheckBoxExtendedState extends ICheckBoxState, IBaseComponentState {
  /** Additional state properties if needed */
}

/**
 * Enterprise CheckBox Component
 *
 * A reusable checkbox component that follows the enterprise architecture patterns.
 * Features proper decoupling, BaseClassComponent inheritance, and Emotion CSS styling.
 *
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export class CheckBox extends BaseClassComponent<ICheckBoxExtendedProps, ICheckBoxExtendedState> {
  static displayName = 'CheckBox';

  static defaultProps: Partial<ICheckBoxExtendedProps> = {
    size: 'md',
    disabled: false,
    error: false,
    checked: false
  };

  protected getInitialState(): Partial<ICheckBoxExtendedState> {
    return {
      checked: false,
      isFocused: false
    };
  }

  private handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const { onChange } = this.props;
    const checked = event.target.checked;

    // Update internal state
    this.safeSetState({ checked });

    // Call external onChange handler
    if (onChange) {
      onChange(event);
    }
  };

  private handleFocus = (): void => {
    this.safeSetState({ isFocused: true });
  };

  private handleBlur = (): void => {
    this.safeSetState({ isFocused: false });
  };

  protected renderContent(): ReactNode {
    const {
      value,
      size = 'md',
      disabled = false,
      error = false,
      theme,
      className,
      testId = 'checkbox',
      ...props
    } = this.props;

    const { checked, isFocused } = this.state;

    return (
      <div className={cx(CheckBoxWrapper(theme), className)} data-testid={testId} {...props}>
        <input
          className={CheckBoxInput(theme, size, error)}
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
      </div>
    );
  }
}

export default CheckBox;
