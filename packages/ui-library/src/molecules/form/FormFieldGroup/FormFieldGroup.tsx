import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius, getTransition, getBorderWidth } from '../../../utils';

/**
 * Interface for FormFieldGroup component props
 */
export interface IFormFieldGroupProps {
  /** Form field label */
  label?: string;
  /** Form field description or help text */
  description?: string;
  /** Whether the field is required */
  required?: boolean;
  /** Whether the field is disabled */
  disabled?: boolean;
  /** Whether the field has an error */
  error?: string;
  /** Whether to show the error state */
  showError?: boolean;
  /** Custom error message */
  errorMessage?: string;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Field content (input, select, etc.) */
  children: ReactNode;
  /** Field size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Field layout variant */
  layout?: 'vertical' | 'horizontal' | 'inline';
  /** Custom label component */
  labelComponent?: ReactNode;
  /** Custom error component */
  errorComponent?: ReactNode;
  /** Custom description component */
  descriptionComponent?: ReactNode;
  /** Accessibility label */
  ariaLabel?: string;
  /** Test ID for testing */
  testId?: string;
  /** Field ID for label association */
  fieldId?: string;
}

/**
 * Interface for FormFieldGroup component state
 */
export interface IFormFieldGroupState {
  isFocused: boolean;
  isHovered: boolean;
}

/**
 * FormFieldGroup - FormField + validation + help text + error handling
 * 
 * This molecule component combines form field elements with validation,
 * help text, and error handling in a cohesive, accessible structure.
 */
class FormFieldGroup extends PureComponent<IFormFieldGroupProps, IFormFieldGroupState> {
  constructor(props: IFormFieldGroupProps) {
    super(props);
    this.state = {
      isFocused: false,
      isHovered: false
    };
  }

  /**
   * Handle focus on the field container
   */
  private handleFocus = (): void => {
    this.setState({ isFocused: true });
  };

  /**
   * Handle blur on the field container
   */
  private handleBlur = (): void => {
    this.setState({ isFocused: false });
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
    this.setState({ isHovered: true });
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    this.setState({ isHovered: false });
  };

  /**
   * Get the CSS classes for the form field group
   */
  private getFieldGroupClasses = (): string => {
    const { className, disabled, error, showError } = this.props;
    const { isFocused, isHovered } = this.state;

    const classes = ['form-field-group'];

    if (isFocused) classes.push('form-field-group--focused');
    if (isHovered && !disabled) classes.push('form-field-group--hovered');
    if (disabled) classes.push('form-field-group--disabled');
    if (error && showError) classes.push('form-field-group--error');
    if (className) classes.push(className);

    return classes.join(' ');
  };

  /**
   * Get the CSS styles for the form field group
   */
  private getFieldGroupStyles = (): React.CSSProperties => {
    const { theme, size = 'md', layout = 'vertical' } = this.props;
    const { isFocused } = this.state;

    const sizeStyles = {
      sm: { gap: '0.5rem' },
      md: { gap: '0.75rem' },
      lg: { gap: '1rem' }
    };

    const layoutStyles = {
      vertical: {
        display: 'flex',
        flexDirection: 'column' as const,
        alignItems: 'flex-start'
      },
      horizontal: {
        display: 'flex',
        flexDirection: 'row' as const,
        alignItems: 'center',
        gap: sizeStyles[size].gap
      },
      inline: {
        display: 'inline-flex',
        flexDirection: 'column' as const,
        alignItems: 'flex-start',
        gap: sizeStyles[size].gap
      }
    };

    const styles: React.CSSProperties = {
      ...layoutStyles[layout],
      position: 'relative',
      width: '100%',
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out'
    };

    if (isFocused) {
      styles.boxShadow = `0 0 0 2px ${theme ? getColor(theme, 'primary.200') : '#bbdefb'}`;
    }

    if (this.props.disabled) {
      styles.opacity = '0.6';
      styles.pointerEvents = 'none';
    }

    return styles;
  };

  /**
   * Get the CSS styles for the label
   */
  private getLabelStyles = (): React.CSSProperties => {
    const { theme, size = 'md', layout = 'vertical' } = this.props;

    const sizeStyles = {
      sm: { fontSize: '0.875rem', marginBottom: '0.25rem' },
      md: { fontSize: '1rem', marginBottom: '0.5rem' },
      lg: { fontSize: '1.125rem', marginBottom: '0.75rem' }
    };

    const layoutStyles = {
      vertical: { marginBottom: sizeStyles[size].marginBottom },
      horizontal: { marginRight: '0.75rem', marginBottom: '0' },
      inline: { marginRight: '0.5rem', marginBottom: '0.25rem' }
    };

    return {
      display: 'block',
      fontSize: theme ? getTypography(theme, 'fontSize.sm') : sizeStyles[size].fontSize,
      fontWeight: theme ? getTypography(theme, 'fontWeight.semibold') : '600',
      color: theme ? getColor(theme, 'text.primary') : '#1a1a1a',
      lineHeight: '1.4',
      ...layoutStyles[layout]
    };
  };

  /**
   * Get the CSS styles for the required indicator
   */
  private getRequiredIndicatorStyles = (): React.CSSProperties => {
    const { theme } = this.props;

    return {
      color: theme ? getColor(theme, 'error.500') : '#f44336',
      marginLeft: theme ? getSpacing(theme, 'xs') : '0.25rem',
      fontSize: theme ? getTypography(theme, 'fontSize.sm') : '0.875rem',
      fontWeight: theme ? getTypography(theme, 'fontWeight.semibold') : '600'
    };
  };

  /**
   * Get the CSS styles for the description
   */
  private getDescriptionStyles = (): React.CSSProperties => {
    const { theme, size = 'md' } = this.props;

    const sizeStyles = {
      sm: { fontSize: '0.75rem', marginTop: '0.25rem' },
      md: { fontSize: '0.875rem', marginTop: '0.5rem' },
      lg: { fontSize: '1rem', marginTop: '0.75rem' }
    };

    return {
      fontSize: theme ? getTypography(theme, 'fontSize.xs') : sizeStyles[size].fontSize,
      color: theme ? getColor(theme, 'text.secondary') : '#666666',
      lineHeight: '1.4',
      marginTop: theme ? getSpacing(theme, 'xs') : sizeStyles[size].marginTop
    };
  };

  /**
   * Get the CSS styles for the error message
   */
  private getErrorStyles = (): React.CSSProperties => {
    const { theme, size = 'md' } = this.props;

    const sizeStyles = {
      sm: { fontSize: '0.75rem', marginTop: '0.25rem' },
      md: { fontSize: '0.875rem', marginTop: '0.5rem' },
      lg: { fontSize: '1rem', marginTop: '0.75rem' }
    };

    return {
      fontSize: theme ? getTypography(theme, 'fontSize.sm') : sizeStyles[size].fontSize,
      fontWeight: theme ? getTypography(theme, 'fontWeight.medium') : '500',
      color: theme ? getColor(theme, 'error.600') : '#d32f2f',
      lineHeight: '1.4',
      marginTop: theme ? getSpacing(theme, 'xs') : sizeStyles[size].marginTop,
      display: 'flex',
      alignItems: 'center',
      gap: theme ? getSpacing(theme, 'xs') : '0.25rem'
    };
  };

  /**
   * Get the CSS styles for the field content wrapper
   */
  private getFieldContentStyles = (): React.CSSProperties => {
    const { theme } = this.props;

    return {
      position: 'relative',
      width: '100%',
      flex: 1
    };
  };

  /**
   * Get the accessibility label for the field
   */
  private getAriaLabel = (): string => {
    const { ariaLabel, label, required } = this.props;

    if (ariaLabel) return ariaLabel;

    let fieldLabel = label || 'Field';
    if (required) fieldLabel += ' (required)';

    return fieldLabel;
  };

  /**
   * Get the field ID for label association
   */
  private getFieldId = (): string => {
    const { fieldId } = this.props;

    if (fieldId) return fieldId;

    // Generate a unique ID if not provided
    return `form-field-${Math.random().toString(36).substr(2, 9)}`;
  };

  /**
   * Render the component
   */
  render(): ReactNode {
    const {
      label,
      description,
      required,
      disabled,
      error,
      showError = true,
      errorMessage,
      theme,
      className,
      children,
      size = 'md',
      layout = 'vertical',
      labelComponent,
      errorComponent,
      descriptionComponent,
      testId
    } = this.props;

    const fieldId = this.getFieldId();
    const hasError = error && showError;

    return (
      <div
        className={this.getFieldGroupClasses()}
        style={this.getFieldGroupStyles()}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        data-testid={testId || 'form-field-group'}
      >
        {/* Label */}
        {label && (
          <label
            htmlFor={fieldId}
            style={this.getLabelStyles()}
            className={required ? 'form-field-group__label--required' : 'form-field-group__label'}
          >
            {labelComponent || label}
            {required && (
              <span style={this.getRequiredIndicatorStyles()} aria-label="Required field">
                *
              </span>
            )}
          </label>
        )}

        {/* Field Content */}
        <div style={this.getFieldContentStyles()}>
          {React.cloneElement(children as React.ReactElement, {
            id: fieldId,
            disabled,
            'aria-describedby': hasError ? `${fieldId}-error` : description ? `${fieldId}-description` : undefined,
            'aria-invalid': hasError,
            'aria-required': required
          } as any)}
        </div>

        {/* Description */}
        {description && (
          <div
            id={`${fieldId}-description`}
            style={this.getDescriptionStyles()}
            className="form-field-group__description"
          >
            {descriptionComponent || description}
          </div>
        )}

        {/* Error Message */}
        {hasError && (
          <div
            id={`${fieldId}-error`}
            style={this.getErrorStyles()}
            className="form-field-group__error"
            role="alert"
            aria-live="polite"
          >
            {errorComponent || (
              <>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ flexShrink: 0 }}
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                </svg>
                <span>{errorMessage || error}</span>
              </>
            )}
          </div>
        )}
      </div>
    );
  }
}

export default FormFieldGroup;
