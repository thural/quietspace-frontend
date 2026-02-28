/**
 * Form Field Atom - Individual form field component
 * 
 * Basic form field with label, input, and error display.
 * Can be used independently or as part of larger form molecules.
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
 * Form field variant types
 */
export type FormFieldVariant = 'default' | 'outlined' | 'filled';

/**
 * Form field props interface
 */
export interface IFormFieldProps extends Omit<BaseComponentProps, 'ref' | 'id' | 'onClick'> {
  /** Field identifier */
  id: string;
  
  /** Field label */
  label?: string;
  
  /** Field value */
  value?: string | number;
  
  /** Default value */
  defaultValue?: string | number;
  
  /** Placeholder text */
  placeholder?: string;
  
  /** Input type */
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';
  
  /** Field variant */
  variant?: FormFieldVariant;
  
  /** Component size */
  size?: ComponentSize;
  
  /** Whether field is disabled */
  disabled?: boolean;
  
  /** Whether field is readonly */
  readonly?: boolean;
  
  /** Whether field is required */
  required?: boolean;
  
  /** Error message */
  error?: string;
  
  /** Help text */
  helpText?: string;
  
  /** Left adornment */
  leftAdornment?: ReactNode;
  
  /** Right adornment */
  rightAdornment?: ReactNode;
  
  /** Change handler */
  onChange?: (value: string | number) => void;
  
  /** Focus handler */
  onFocus?: (event: FocusEvent<HTMLInputElement>) => void;
  
  /** Blur handler */
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
  
  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Form field state interface
 */
export interface IFormFieldState {
  /** Whether field is focused */
  focused: boolean;
  
  /** Whether field has been touched */
  touched: boolean;
  
  /** Internal value */
  internalValue: string | number;
}

/**
 * Form Field Component - Pure atom for individual form fields
 */
class FormField extends PureComponent<IFormFieldProps, IFormFieldState> {
  constructor(props: IFormFieldProps) {
    super(props);
    
    this.state = {
      focused: false,
      touched: false,
      internalValue: props.value || props.defaultValue || ''
    };
  }

  /**
   * Handle input change
   */
  private handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    
    this.setState({
      internalValue: value,
      touched: true
    });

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
   * Create form field styles
   */
  private createFormFieldStyles = (): string => {
    const { theme, variant = 'default', size = 'md', disabled, error } = this.props;
    const { focused, touched } = this.state;

    return css`
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing(1)};
      width: 100%;

      .form-field-label {
        font-size: ${theme.typography.fontSize.sm};
        font-weight: ${theme.typography.fontWeightMedium};
        color: ${theme.colors.text};
        margin-bottom: ${theme.spacing(0.5)};
        
        ${required && css`
          &::after {
            content: ' *';
            color: ${theme.colors.error};
          }
        `}
      }

      .form-field-input-wrapper {
        position: relative;
        display: flex;
        align-items: center;
        border: 1px solid ${theme.colors.border};
        border-radius: ${theme.radius.md};
        background-color: ${theme.colors.background};
        transition: ${theme.transitions.fast};

        ${variant === 'outlined' && css`
          border: 2px solid ${theme.colors.border};
        `}

        ${variant === 'filled' && css`
          background-color: ${theme.colors.backgroundSecondary};
          border: 1px solid transparent;
        `}

        ${focused && css`
          border-color: ${theme.colors.primary};
          box-shadow: 0 0 0 2px ${theme.colors.primary}20;
        `}

        ${error && css`
          border-color: ${theme.colors.error};
          
          ${focused && css`
            box-shadow: 0 0 0 2px ${theme.colors.error}20;
          `}
        `}

        ${disabled && css`
          background-color: ${theme.colors.backgroundDisabled};
          border-color: ${theme.colors.borderDisabled};
          cursor: not-allowed;
        `}

        .form-field-input {
          flex: 1;
          border: none;
          outline: none;
          background: transparent;
          color: ${theme.colors.text};
          font-size: ${theme.typography.fontSize.md};
          padding: ${theme.spacing(2)} ${theme.spacing(3)};
          
          ${disabled && css`
            cursor: not-allowed;
            color: ${theme.colors.textDisabled};
          `}

          &::placeholder {
            color: ${theme.colors.textPlaceholder};
          }
        }

        .form-field-left-adornment {
          padding-left: ${theme.spacing(3)};
          color: ${theme.colors.textSecondary};
        }

        .form-field-right-adornment {
          padding-right: ${theme.spacing(3)};
          color: ${theme.colors.textSecondary};
        }
      }

      .form-field-error {
        font-size: ${theme.typography.fontSize.sm};
        color: ${theme.colors.error};
        margin-top: ${theme.spacing(0.5)};
      }

      .form-field-help {
        font-size: ${theme.typography.fontSize.sm};
        color: ${theme.colors.textSecondary};
        margin-top: ${theme.spacing(0.5)};
      }

      /* Size variations */
      ${size === 'sm' && css`
        .form-field-input {
          font-size: ${theme.typography.fontSize.sm};
          padding: ${theme.spacing(1.5)} ${theme.spacing(2)};
        }
        
        .form-field-left-adornment {
          padding-left: ${theme.spacing(2)};
        }
        
        .form-field-right-adornment {
          padding-right: ${theme.spacing(2)};
        }
      `}

      ${size === 'lg' && css`
        .form-field-input {
          font-size: ${theme.typography.fontSize.lg};
          padding: ${theme.spacing(2.5)} ${theme.spacing(4)};
        }
        
        .form-field-left-adornment {
          padding-left: ${theme.spacing(4)};
        }
        
        .form-field-right-adornment {
          padding-right: ${theme.spacing(4)};
        }
      `}
    `;
  };

  public override render(): ReactNode {
    const { 
      id, 
      label, 
      placeholder, 
      type = 'text', 
      disabled, 
      readonly, 
      required, 
      error, 
      helpText, 
      leftAdornment, 
      rightAdornment, 
      className = '',
      testId 
    } = this.props;
    
    const { internalValue } = this.state;

    return (
      <div 
        className={cx('form-field', this.createFormFieldStyles(), className)}
        data-testid={testId}
      >
        {label && (
          <label htmlFor={id} className="form-field-label">
            {label}
          </label>
        )}
        
        <div className="form-field-input-wrapper">
          {leftAdornment && (
            <span className="form-field-left-adornment">
              {leftAdornment}
            </span>
          )}
          
          <input
            id={id}
            type={type}
            value={internalValue}
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readonly}
            required={required}
            className="form-field-input"
            onChange={this.handleChange}
            onFocus={this.handleFocus}
            onBlur={this.handleBlur}
          />
          
          {rightAdornment && (
            <span className="form-field-right-adornment">
              {rightAdornment}
            </span>
          )}
        </div>
        
        {error && (
          <div className="form-field-error">
            {error}
          </div>
        )}
        
        {helpText && !error && (
          <div className="form-field-help">
            {helpText}
          </div>
        )}
      </div>
    );
  }
}

/**
 * Forward ref wrapper for FormField
 */
const FormFieldWithRef = forwardRef<HTMLInputElement, IFormFieldProps>(
  (props, ref) => {
    return <FormField {...props} ref={ref as any} />;
  }
);

FormFieldWithRef.displayName = 'FormField';

export default FormFieldWithRef;
