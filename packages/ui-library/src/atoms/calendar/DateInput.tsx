/**
 * DateInput Atom - Date input field with picker trigger
 *
 * Provides a date input field with optional calendar picker trigger,
 * supporting various date formats and validation states.
 *
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, ReactNode, ChangeEvent, FocusEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';

/**
 * Date input variant types
 */
export type DateInputVariant = 'default' | 'outlined' | 'filled';

/**
 * Date input props interface
 */
export interface IDateInputProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Input value */
  value?: string;

  /** Default value */
  defaultValue?: string;

  /** Placeholder text */
  placeholder?: string;

  /** Input variant */
  variant?: DateInputVariant;

  /** Component size */
  size?: ComponentSize;

  /** Whether input is disabled */
  disabled?: boolean;

  /** Whether input is readonly */
  readonly?: boolean;

  /** Whether input is required */
  required?: boolean;

  /** Error message */
  error?: string;

  /** Help text */
  helpText?: string;

  /** Minimum date */
  min?: string;

  /** Maximum date */
  max?: string;

  /** Whether to show calendar picker button */
  showPicker?: boolean;

  /** Calendar picker click handler */
  onPickerClick?: () => void;

  /** Change handler */
  onChange?: (value: string) => void;

  /** Focus handler */
  onFocus?: (event: FocusEvent<HTMLInputElement>) => void;

  /** Blur handler */
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Date input state interface
 */
export interface IDateInputState {
  /** Whether input is focused */
  focused: boolean;

  /** Internal value */
  internalValue: string;
}

/**
 * Date Input Component - Pure atom for date input fields
 */
class DateInput extends PureComponent<IDateInputProps, IDateInputState> {
  constructor(props: IDateInputProps) {
    super(props);

    this.state = {
      focused: false,
      internalValue: props.value || props.defaultValue || ''
    };
  }

  /**
   * Handle input change
   */
  private handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;

    this.setState({ internalValue: value });

    if (this.props.onChange) {
      this.props.onChange(value);
    }
  };

  /**
   * Handle input focus
   */
  private handleFocus = (event: FocusEvent<HTMLInputElement>) => {
    this.setState({ focused: true });

    if (this.props.onFocus) {
      this.props.onFocus(event);
    }
  };

  /**
   * Handle input blur
   */
  private handleBlur = (event: FocusEvent<HTMLInputElement>) => {
    this.setState({ focused: false });

    if (this.props.onBlur) {
      this.props.onBlur(event);
    }
  };

  /**
   * Handle picker button click
   */
  private handlePickerClick = () => {
    const { onPickerClick, disabled } = this.props;
    if (onPickerClick && !disabled) {
      onPickerClick();
    }
  };

  /**
   * Create date input styles
   */
  private createDateInputStyles = (): string => {
    const {
      theme,
      variant = 'default',
      size = 'md',
      disabled,
      error,
      showPicker
    } = this.props;
    const { focused } = this.state;

    return css`
      display: flex;
      align-items: center;
      border: 1px solid ${theme.colors.border};
      border-radius: ${theme.radius.md};
      background-color: #ffffff;
      transition: all 0.2s ease-in-out;
      position: relative;

      /* Variant styles */
      ${variant === 'outlined' && css`
        border: 2px solid ${theme.colors.border};
      `}

      ${variant === 'filled' && css`
        background-color: #f8fafc;
        border: 1px solid transparent;
      `}

      /* Focus styles */
      ${focused && css`
        border-color: #3b82f6;
        box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
      `}

      /* Error styles */
      ${error && css`
        border-color: #ef4444;

        ${focused && css`
          box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.2);
        `}
      `}

      /* Disabled styles */
      ${disabled && css`
        background-color: #f1f5f9;
        border-color: #e2e8f0;
        cursor: not-allowed;
      `}

      /* Size variations */
      ${size === 'sm' && css`
        .date-input-field {
          padding: 0.375rem 0.5rem;
          font-size: ${theme.typography.fontSize.sm};
        }

        .date-input-picker-btn {
          width: 2rem;
          height: 2rem;
        }
      `}

      ${size === 'md' && css`
        .date-input-field {
          padding: 0.5rem 0.75rem;
          font-size: ${theme.typography.fontSize.base};
        }

        .date-input-picker-btn {
          width: 2.5rem;
          height: 2.5rem;
        }
      `}

      ${size === 'lg' && css`
        .date-input-field {
          padding: 0.625rem 1rem;
          font-size: ${theme.typography.fontSize.lg};
        }

        .date-input-picker-btn {
          width: 3rem;
          height: 3rem;
        }
      `}

      ${size === 'xl' && css`
        .date-input-field {
          padding: 0.75rem 1.25rem;
          font-size: ${theme.typography.fontSize.xl};
        }

        .date-input-picker-btn {
          width: 3.5rem;
          height: 3.5rem;
        }
      `}


        &::placeholder {
          color: #9ca3af;
        }
      }

      .date-input-picker-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        border: none;
        background: transparent;
        color: ${theme.colors.text.secondary};
        cursor: pointer;
        border-radius: 0 ${theme.radius.md} ${theme.radius.md} 0;
        transition: all 0.2s ease-in-out;

        ${disabled && css`
          cursor: not-allowed;
          opacity: 0.4;
        `}

        &:hover:not(:disabled) {
          background-color: ${theme.colors.background.tertiary};
          border-color: ${theme.colors.brand[500]};
        }

        &:focus-visible {
          outline: 2px solid ${theme.colors.brand[500]};
          outline-offset: -2px;
        }

        svg {
          width: 1rem;
          height: 1rem;
        }
      }
    `;
  };

  /**
   * Render picker button
   */
  private renderPickerButton(): ReactNode {
    const { showPicker, disabled } = this.props;

    if (!showPicker) {
      return null;
    }

    return (
      <button
        type="button"
        className="date-input-picker-btn"
        onClick={this.handlePickerClick}
        disabled={disabled}
        aria-label="Open calendar picker"
      >
        <svg fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
        </svg>
      </button>
    );
  }

  public override render(): ReactNode {
    const {
      placeholder,
      disabled,
      readonly,
      required,
      min,
      max,
      error,
      helpText,
      className = '',
      testId
    } = this.props;

    const { internalValue } = this.state;

    return (
      <div className="date-input-wrapper">
        <div
          className={cx('date-input', this.createDateInputStyles(), className)}
          data-testid={testId}
        >
          <input
            type="date"
            className="date-input-field"
            value={internalValue}
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readonly}
            required={required}
            min={min}
            max={max}
            onChange={this.handleChange}
            onFocus={this.handleFocus}
            onBlur={this.handleBlur}
          />
          {this.renderPickerButton()}
        </div>

        {error && (
          <div className="date-input-error" style={{
            fontSize: this.props.theme.typography.fontSize.sm,
            color: '#ef4444',
            marginTop: '0.25rem'
          }}>
            {error}
          </div>
        )}

        {helpText && !error && (
          <div className="date-input-help" style={{
            fontSize: this.props.theme.typography.fontSize.sm,
            color: this.props.theme.colors.text.secondary,
            marginTop: '0.25rem'
          }}>
            {helpText}
          </div>
        )}
      </div>
    );
  }
}

export default DateInput;
