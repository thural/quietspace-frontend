/**
 * FormField Molecule - Form field with Label, Input, and Error atoms
 * 
 * Provides comprehensive form field functionality with validation,
 * error handling, and consistent styling. Built using atomic Text and
 * Container components for enterprise-grade consistency.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { BaseComponentProps, ComponentSize } from '../../../utils/types';
import Container from '../../../atoms/Container';
import Text from '../../../atoms/Text';
import Button from '../../../atoms/Button';

/**
 * Validation rule interface
 */
export interface IValidationRule {
  /** Rule name */
  name: string;

  /** Validation function */
  validate: (value: string) => boolean | string;

  /** Error message */
  message: string;
}

/**
 * FormField props interface
 */
export interface IFormFieldProps extends Omit<BaseComponentProps, 'theme'> {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  /** Field label */
  label: string;

  /** Field name */
  name: string;

  /** Field value */
  value?: string;

  /** Field placeholder */
  placeholder?: string;

  /** Field type */
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';

  /** Component size */
  size?: ComponentSize;

  /** Required field */
  required?: boolean;

  /** Disabled field */
  disabled?: boolean;

  /** Readonly field */
  readonly?: boolean;

  /** Validation rules */
  validationRules?: IValidationRule[];

  /** Error message */
  error?: string;

  /** Helper text */
  helperText?: string;

  /** Left adornment */
  leftAdornment?: ReactNode;

  /** Right adornment */
  rightAdornment?: ReactNode;

  /** Value change handler */
  onChange?: (value: string) => void;

  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;

  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;

  /** Theme tokens */
}

/**
 * FormField Molecule Component
 * 
 * Enterprise-grade form field molecule with atomic composition
 * and comprehensive validation patterns.
 */
export class FormField extends PureComponent<IFormFieldProps> {
  static displayName = 'FormField';

  static defaultProps: Partial<IFormFieldProps> = {
    type: 'text',
    size: 'md',
    required: false,
    disabled: false,
    readonly: false
  };

  /**
   * Get field container styles
   */
  private getFieldContainerStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return {
      marginBottom: currentTheme.spacing.lg
    };
  };

  /**
   * Get label styles
   */
  private getLabelStyles = (): React.CSSProperties => {
    const { theme, required } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return {
      display: 'block',
      marginBottom: currentTheme.spacing.sm,
      fontWeight: 'bold',
      color: currentTheme.colors.text.primary,
      fontSize: currentTheme.typography.fontSize.sm
    };
  };

  /**
   * Get input container styles
   */
  private getInputContainerStyles = (): React.CSSProperties => {
    const { theme, error } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    const baseStyles: React.CSSProperties = {
      position: 'relative',
      display: 'flex',
      alignItems: 'center'
    };

    if (error) {
      baseStyles.border = `2px solid ${currentTheme.colors.error[500]}`;
      baseStyles.borderRadius = currentTheme.radius.md;
    }

    return baseStyles;
  };

  /**
   * Get input styles
   */
  private getInputStyles = (): React.CSSProperties => {
    const { theme, size, leftAdornment, rightAdornment, error } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    const sizeMap = {
      xs: { padding: '4px 8px', fontSize: '12px' },
      sm: { padding: '6px 12px', fontSize: '14px' },
      md: { padding: '8px 16px', fontSize: '16px' },
      lg: { padding: '12px 20px', fontSize: '18px' },
      xl: { padding: '16px 24px', fontSize: '20px' }
    };

    const baseStyles: React.CSSProperties = {
      flex: 1,
      border: `1px solid ${error ? currentTheme.colors.error[500] : currentTheme.colors.neutral[300]}`,
      borderRadius: currentTheme.radius.md,
      backgroundColor: currentTheme.colors.neutral['50'],
      color: currentTheme.colors.text.primary,
      outline: 'none',
      transition: 'all 0.2s ease',
      ...sizeMap[size || 'md']
    };

    // Adjust padding for adornments
    if (leftAdornment) {
      baseStyles.paddingLeft = '40px';
    }
    if (rightAdornment) {
      baseStyles.paddingRight = '40px';
    }

    return baseStyles;
  };

  /**
   * Get adornment styles
   */
  private getAdornmentStyles = (position: 'left' | 'right'): React.CSSProperties => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return {
      position: 'absolute',
      [position]: '12px',
      display: 'flex',
      alignItems: 'center',
      color: currentTheme.colors.text.secondary,
      pointerEvents: 'none'
    };
  };

  /**
   * Get error styles
   */
  private getErrorStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return {
      marginTop: currentTheme.spacing.xs,
      color: currentTheme.colors.error[500],
      fontSize: currentTheme.typography.fontSize.xs,
      fontWeight: 'normal'
    };
  };

  /**
   * Get helper text styles
   */
  private getHelperTextStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return {
      marginTop: currentTheme.spacing.xs,
      color: currentTheme.colors.text.secondary,
      fontSize: currentTheme.typography.fontSize.xs
    };
  };

  /**
   * Validate field value
   */
  private validateValue = (value: string): string | null => {
    const { validationRules, required } = this.props;

    // Check required validation
    if (required && (!value || value.trim() === '')) {
      return 'This field is required';
    }

    // Run validation rules
    if (validationRules && validationRules.length > 0) {
      for (const rule of validationRules) {
        const result = rule.validate(value);
        if (result === false || typeof result === 'string') {
          return typeof result === 'string' ? result : rule.message;
        }
      }
    }

    return null;
  };

  /**
   * Handle input change
   */
  private handleInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { onChange } = this.props;
    const value = event.target.value;

    onChange?.(value);
  };

  /**
   * Handle input blur
   */
  private handleInputBlur = (event: React.FocusEvent<HTMLInputElement>): void => {
    const { onBlur, value } = this.props;

    // Validate on blur
    const error = this.validateValue(value || '');

    onBlur?.(event);
  };

  /**
   * Render required indicator
   */
  private renderRequiredIndicator = (): ReactNode => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return (
      <Text
        variant="body2"
        style={{
          color: currentTheme.colors.error[500],
          marginLeft: '4px',
          fontSize: currentTheme.typography.fontSize.sm
        }}
      >
        *
      </Text>
    );
  };

  /**
   * Render FormField molecule
   */
  public render(): ReactNode {
    const {
      label,
      name,
      value = '',
      placeholder,
      type = 'text',
      size = 'md',
      required = false,
      disabled = false,
      readonly = false,
      error,
      helperText,
      leftAdornment,
      rightAdornment,
      className = '',
      testId,
      theme
    } = this.props;

    return (
      <Container
        variant="default"
        className={cx('form-field', className)}
        style={this.getFieldContainerStyles()}
        testId={testId}
        theme={theme}
      >
        {/* Label */}
        <Text variant="body2" style={this.getLabelStyles()}>
          {label}
          {required && this.renderRequiredIndicator()}
        </Text>

        {/* Input Container */}
        <Container variant="default" style={this.getInputContainerStyles()}>
          {/* Left Adornment */}
          {leftAdornment && (
            <Container variant="default" style={this.getAdornmentStyles('left')}>
              {leftAdornment}
            </Container>
          )}

          {/* Input */}
          <input
            type={type}
            name={name}
            value={value}
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readonly}
            required={required}
            style={this.getInputStyles()}
            onChange={this.handleInputChange}
            onBlur={this.handleInputBlur}
          />

          {/* Right Adornment */}
          {rightAdornment && (
            <Container variant="default" style={this.getAdornmentStyles('right')}>
              {rightAdornment}
            </Container>
          )}
        </Container>

        {/* Error Message */}
        {error && (
          <Text variant="caption" style={this.getErrorStyles()}>
            {error}
          </Text>
        )}

        {/* Helper Text */}
        {helperText && !error && (
          <Text variant="caption" style={this.getHelperTextStyles()}>
            {helperText}
          </Text>
        )}
      </Container>
    );
  }
}

export default FormField;
