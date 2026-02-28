/**
 * Select Component - Dropdown selection input
 * 
 * Enterprise select component with theme integration, validation states,
 * and comprehensive accessibility support.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject, ChangeEvent, FocusEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';

/**
 * Select option interface
 */
export interface ISelectOption {
  /** Option value */
  value: string;
  /** Option label */
  label: string;
  /** Whether option is disabled */
  disabled?: boolean;
}

/**
 * Select component props interface
 */
export interface ISelectProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Selected value */
  value?: string;
  /** Default selected value */
  defaultValue?: string;
  /** Available options */
  options: ISelectOption[];
  /** Placeholder text */
  placeholder?: string;
  /** Component size */
  size?: ComponentSize;
  /** Whether select is disabled */
  disabled?: boolean;
  /** Whether select is required */
  required?: boolean;
  /** Whether select has error */
  error?: boolean;
  /** Helper text */
  helperText?: string;
  /** Change handler */
  onChange?: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  /** Focus handler */
  onFocus?: (event: FocusEvent<HTMLSelectElement>) => void;
  /** Blur handler */
  onBlur?: (event: FocusEvent<HTMLSelectElement>) => void;
  /** Additional select attributes */
  selectProps?: React.SelectHTMLAttributes<HTMLSelectElement>;
}

/**
 * Select Component State
 */
interface ISelectState {
  /** Current value */
  value: string;
  /** Whether select is focused */
  focused: boolean;
  /** Whether select has been touched */
  touched: boolean;
}

/**
 * Enterprise Select Component
 */
class SelectComponent extends PureComponent<ISelectProps, ISelectState> {
  static displayName = 'Select';
  private selectRef = React.createRef<HTMLSelectElement>();

  constructor(props: ISelectProps) {
    super(props);
    this.state = {
      value: props.value || props.defaultValue || '',
      focused: false,
      touched: false
    };
  }

  /**
   * Get theme tokens
   */
  private getTheme = (): ThemeTokens => {
    return this.props.theme || {} as ThemeTokens;
  };

  /**
   * Get select container styles
   */
  private getContainerStyles = (): string => {
    const theme = this.getTheme();
    const { size = 'md', disabled, error, className } = this.props;
    const { focused } = this.state;

    const sizeStyles = {
      xs: `
        padding: ${theme.spacing.xs} ${theme.spacing.sm};
        font-size: ${theme.typography.fontSize.xs};
        min-height: 28px;
      `,
      sm: `
        padding: ${theme.spacing.sm} ${theme.spacing.md};
        font-size: ${theme.typography.fontSize.sm};
        min-height: 32px;
      `,
      md: `
        padding: ${theme.spacing.md} ${theme.spacing.lg};
        font-size: ${theme.typography.fontSize.base};
        min-height: 40px;
      `,
      lg: `
        padding: ${theme.spacing.lg} ${theme.spacing.xl};
        font-size: ${theme.typography.fontSize.lg};
        min-height: 48px;
      `,
      xl: `
        padding: ${theme.spacing.lg} ${theme.spacing.xl};
        font-size: ${theme.typography.fontSize.xl};
        min-height: 56px;
      `
    };

    return css`
      display: block;
      width: 100%;
      border: 2px solid ${error ? theme.colors.semantic.error : focused ? theme.colors.brand[500] : theme.colors.border.medium};
      border-radius: ${theme.radius.md};
      background-color: ${disabled ? theme.colors.background.secondary : theme.colors.background.primary};
      color: ${disabled ? theme.colors.text.secondary : theme.colors.text.primary};
      font-family: ${(theme.typography.fontFamily.sans as string[]).join(', ')};
      font-weight: ${theme.typography.fontWeight.normal};
      transition: all 0.2s ease;
      outline: none;
      cursor: ${disabled ? 'not-allowed' : 'pointer'};
      ${sizeStyles[size as keyof typeof sizeStyles]}
      
      &:hover:not(:disabled) {
        border-color: ${error ? theme.colors.semantic.error : theme.colors.brand[400]};
      }
      
      &:focus {
        border-color: ${error ? theme.colors.semantic.error : theme.colors.brand[500]};
        box-shadow: 0 0 0 2px ${error ? theme.colors.brand[100] : theme.colors.brand[100]};
      }
      
      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
      
      &::placeholder {
        color: ${theme.colors.text.secondary};
      }
      
      ${className || ''}
    `;
  };

  /**
   * Get select element styles
   */
  private getSelectStyles = (): string => {
    return css`
      width: 100%;
      border: none;
      background: transparent;
      color: inherit;
      font-family: inherit;
      font-size: inherit;
      font-weight: inherit;
      outline: none;
      cursor: inherit;
      
      &:focus {
        outline: none;
      }
    `;
  };

  /**
   * Get helper text styles
   */
  private getHelperTextStyles = (): string => {
    const theme = this.getTheme();
    const { error } = this.props;

    return css`
      margin-top: ${theme.spacing.xs};
      font-size: ${theme.typography.fontSize.sm};
      color: ${error ? theme.colors.semantic.error : theme.colors.text.secondary};
      font-family: ${(theme.typography.fontFamily.sans as string[]).join(', ')};
    `;
  };

  /**
   * Handle value change
   */
  private handleChange = (event: ChangeEvent<HTMLSelectElement>): void => {
    const value = event.target.value;
    this.setState({ value, touched: true });
    this.props.onChange?.(event);
  };

  /**
   * Handle focus
   */
  private handleFocus = (event: FocusEvent<HTMLSelectElement>): void => {
    this.setState({ focused: true });
    this.props.onFocus?.(event);
  };

  /**
   * Handle blur
   */
  private handleBlur = (event: FocusEvent<HTMLSelectElement>): void => {
    this.setState({ focused: false });
    this.props.onBlur?.(event);
  };

  /**
   * Get current value
   */
  private getValue = (): string => {
    return this.props.value !== undefined ? this.props.value : this.state.value;
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const {
      options,
      placeholder,
      size,
      disabled,
      required,
      error,
      helperText,
      className,
      testId,
      selectProps = {},
      ...rest
    } = this.props;

    const value = this.getValue();

    const { onChange: _, onFocus: __, onBlur: ___, ...safeSelectProps } = selectProps;

    return (
      <div className={this.getContainerStyles()} data-testid={testId}>
        <select
          ref={this.selectRef}
          value={value}
          disabled={disabled}
          required={required}
          className={this.getSelectStyles()}
          onChange={this.handleChange}
          onFocus={this.handleFocus}
          onBlur={this.handleBlur}
          {...safeSelectProps}
          {...rest}
        >
          {!value && placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>

        {helperText && (
          <div className={this.getHelperTextStyles()}>
            {helperText}
          </div>
        )}
      </div>
    );
  }
}

/**
 * Forwarded Select component with ref forwarding
 */
const Select = forwardRef<HTMLSelectElement, ISelectProps>(
  (props, ref) => {
    const selectRef = React.useRef<HTMLSelectElement>(null);
    const componentRef = React.useRef<SelectComponent>(null);

    // Expose component methods via ref
    React.useImperativeHandle(ref, () => selectRef.current!, []);

    return <SelectComponent {...props} ref={componentRef} />;
  }
);

Select.displayName = 'Select';

export default Select;
