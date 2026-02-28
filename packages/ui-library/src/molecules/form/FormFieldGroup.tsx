/**
 * Form Field Group Molecule - Enhanced form field with validation and help text
 * 
 * Composes FormField atom with additional validation logic, help text,
 * and error handling to create a complete form field experience.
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
import FormField from '../../atoms/form/FormField';

/**
 * Validation rule interface
 */
export interface IValidationRule {
  /** Rule name */
  name: string;
  /** Validation function */
  validate: (value: string | number) => boolean | string;
  /** Error message */
  message: string;
  /** Required field */
  required?: boolean;
}

/**
 * Form field group props interface
 */
export interface IFormFieldGroupProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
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

  /** Component size */
  size?: ComponentSize;

  /** Whether field is disabled */
  disabled?: boolean;

  /** Whether field is readonly */
  readonly?: boolean;

  /** Whether field is required */
  required?: boolean;

  /** Validation rules */
  rules?: IValidationRule[];

  /** Help text */
  helpText?: string;

  /** Left adornment */
  leftAdornment?: ReactNode;

  /** Right adornment */
  rightAdornment?: ReactNode;

  /** Change handler */
  onChange?: (value: string | number, isValid: boolean, errors: string[]) => void;

  /** Focus handler */
  onFocus?: (event: FocusEvent<HTMLInputElement>) => void;

  /** Blur handler */
  onBlur?: (event: FocusEvent<HTMLInputElement>, isValid: boolean, errors: string[]) => void;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Form field group state interface
 */
export interface IFormFieldGroupState {
  /** Whether field is touched */
  touched: boolean;
  /** Whether field is dirty */
  dirty: boolean;
  /** Validation errors */
  errors: string[];
  /** Whether field is valid */
  isValid: boolean;
  /** Internal value */
  internalValue: string | number;
}

/**
 * Form Field Group Component - Molecule for enhanced form fields
 */
class FormFieldGroup extends PureComponent<IFormFieldGroupProps, IFormFieldGroupState> {
  constructor(props: IFormFieldGroupProps) {
    super(props);

    this.state = {
      touched: false,
      dirty: false,
      errors: [],
      isValid: true,
      internalValue: props.value || props.defaultValue || ''
    };
  }

  /**
   * Validate field value against rules
   */
  private validateField = (value: string | number): { isValid: boolean; errors: string[] } => {
    const { rules = [] } = this.props;
    const errors: string[] = [];

    for (const rule of rules) {
      if (rule.required && (!value || value === '')) {
        errors.push(rule.message);
        continue;
      }

      if (value && value !== '') {
        const result = rule.validate(value);
        if (result === false || typeof result === 'string') {
          errors.push(typeof result === 'string' ? result : rule.message);
        }
      }
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  };

  /**
   * Handle input change
   */
  private handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    const { onChange } = this.props;

    this.setState({
      internalValue: value,
      dirty: true,
      touched: true
    });

    const validation = this.validateField(value);
    this.setState({
      errors: validation.errors,
      isValid: validation.isValid
    });

    if (onChange) {
      onChange(value, validation.isValid, validation.errors);
    }
  };

  /**
   * Handle input focus
   */
  private handleFocus = (event: FocusEvent<HTMLInputElement>) => {
    const { onFocus } = this.props;

    if (onFocus) {
      onFocus(event);
    }
  };

  /**
   * Handle input blur
   */
  private handleBlur = (event: FocusEvent<HTMLInputElement>) => {
    const { onBlur } = this.props;
    const { internalValue } = this.state;

    const validation = this.validateField(internalValue);
    this.setState({
      touched: true,
      errors: validation.errors,
      isValid: validation.isValid
    });

    if (onBlur) {
      onBlur(event, validation.isValid, validation.errors);
    }
  };

  /**
   * Get error message to display
   */
  private getErrorMessage = (): string | undefined => {
    const { errors, touched } = this.state;
    return touched && errors.length > 0 ? errors[0] : undefined;
  };

  /**
   * Get help text to display
   */
  private getHelpText = (): string | undefined => {
    const { helpText } = this.props;
    const { errors, touched } = this.state;

    // Don't show help text if there are errors and field is touched
    if (touched && errors.length > 0) {
      return undefined;
    }

    return helpText;
  };

  /**
   * Create form field group styles
   */
  private createFormFieldGroupStyles = (): string => {
    const { theme, className = '' } = this.props;
    const { isValid, touched } = this.state;

    return css`
      .form-field-group {
        position: relative;
        
        /* Validation states */
        ${!isValid && touched && css`
          .form-field-input-wrapper {
            border-color: ${theme.colors.semantic.error};
            box-shadow: 0 0 0 2px ${theme.colors.semantic.error}20;
          }
        `}
        
        ${isValid && touched && css`
          .form-field-input-wrapper {
            border-color: ${theme.colors.semantic.success};
            box-shadow: 0 0 0 2px ${theme.colors.semantic.success}20;
          }
        `}
        
        /* Validation icons */
        .form-field-validation-icon {
          position: absolute;
          right: ${theme.spacing.sm};
          top: 50%;
          transform: translateY(-50%);
          width: 16px;
          height: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          border-radius: 50%;
          
          &.validation-icon-error {
            color: ${theme.colors.semantic.error};
            background-color: ${theme.colors.semantic.error}20;
          }
          
          &.validation-icon-success {
            color: ${theme.colors.semantic.success};
            background-color: ${theme.colors.semantic.success}20;
          }
        }
        
        /* Character count */
        .form-field-character-count {
          font-size: ${theme.typography.fontSize.xs};
          color: ${theme.colors.neutral[500]};
          margin-top: ${theme.spacing.xs};
          text-align: right;
          
          ${!isValid && touched && css`
            color: ${theme.colors.semantic.error};
          `}
        }
        
        /* Required indicator */
        .form-field-required-indicator {
          color: ${theme.colors.semantic.error};
          margin-left: ${theme.spacing.xs};
        }
        
        /* Helper text */
        .form-field-helper-text {
          font-size: ${theme.typography.fontSize.xs};
          margin-top: ${theme.spacing.xs};
          line-height: ${theme.typography.lineHeight.normal};
          
          &.helper-text-error {
            color: ${theme.colors.semantic.error};
          }
          
          &.helper-text-success {
            color: ${theme.colors.semantic.success};
          }
          
          &.helper-text-default {
            color: ${theme.colors.neutral[500]};
          }
        }
      }
    `;
  };

  public override render(): ReactNode {
    const {
      id,
      label,
      placeholder,
      type = 'text',
      size = 'md',
      disabled,
      readonly,
      required,
      leftAdornment,
      rightAdornment,
      className = '',
      testId
    } = this.props;

    const { internalValue } = this.state;
    const errorMessage = this.getErrorMessage();
    const helpText = this.getHelpText();

    return (
      <div
        className={cx('form-field-group', this.createFormFieldGroupStyles(), className)}
        data-testid={testId}
      >
        <FormField
          id={id}
          label={label}
          value={internalValue}
          placeholder={placeholder}
          type={type}
          size={size}
          disabled={disabled}
          readonly={readonly}
          required={required}
          error={errorMessage}
          helpText={helpText}
          leftAdornment={leftAdornment}
          rightAdornment={rightAdornment}
          onChange={this.handleChange}
          onFocus={this.handleFocus}
          onBlur={this.handleBlur}
          theme={this.props.theme}
        />

        {/* Validation indicator */}
        {this.state.touched && !this.state.isValid && (
          <div className="form-field-validation-icon validation-icon-error">
            ✕
          </div>
        )}

        {this.state.touched && this.state.isValid && this.props.rules && this.props.rules.length > 0 && (
          <div className="form-field-validation-icon validation-icon-success">
            ✓
          </div>
        )}
      </div>
    );
  }
}

/**
 * Forward ref wrapper for FormFieldGroup
 */
const FormFieldGroupWithRef = forwardRef<HTMLInputElement, IFormFieldGroupProps>(
  (props, ref) => {
    return <FormFieldGroup {...props} ref={ref as any} />;
  }
);

FormFieldGroupWithRef.displayName = 'FormFieldGroup';

export default FormFieldGroupWithRef;
