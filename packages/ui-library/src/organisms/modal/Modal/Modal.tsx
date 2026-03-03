/**
 * Modal Organism - Modal dialog with FormField molecules
 * 
 * Provides comprehensive modal functionality with form integration,
 * validation, and accessibility. Built using FormField molecules and atomic
 * components for enterprise-grade consistency.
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
import { FormField } from '../../../molecules/form/FormField';

/**
 * Modal form field configuration
 */
export interface IModalFormField {
  /** Field name */
  name: string;

  /** Field label */
  label: string;

  /** Field type */
  type: 'text' | 'email' | 'password' | 'textarea' | 'select';

  /** Field placeholder */
  placeholder?: string;

  /** Required field */
  required?: boolean;

  /** Validation rules */
  validationRules?: Array<{
    name: string;
    validate: (value: string) => boolean | string;
    message: string;
  }>;

  /** Field value */
  value?: string;

  /** Options for select field */
  options?: Array<{ label: string; value: string }>;
}

/**
 * Modal props interface
 */
export interface IModalProps extends Omit<BaseComponentProps, 'onClick'> {
  /** Modal title */
  title: string;

  /** Modal subtitle */
  subtitle?: string;

  /** Modal content */
  content?: ReactNode;

  /** Form fields configuration */
  formFields?: IModalFormField[];

  /** Submit button text */
  submitText?: string;

  /** Cancel button text */
  cancelText?: string;

  /** Modal size */
  size?: ComponentSize;

  /** Show close button */
  showCloseButton?: boolean;

  /** Show backdrop */
  showBackdrop?: boolean;

  /** Close on backdrop click */
  closeOnBackdropClick?: boolean;

  /** Loading state */
  loading?: boolean;

  /** Modal open state */
  open?: boolean;

  /** Submit handler */
  onSubmit?: (formData: Record<string, string>) => void;

  /** Cancel handler */
  onCancel?: () => void;

  /** Close handler */
  onClose?: () => void;
}

/**
 * Modal state interface
 */
export interface IModalState {
  /** Form field values */
  formValues: Record<string, string>;

  /** Form field errors */
  formErrors: Record<string, string>;

  /** Component loading state */
  isSubmitting?: boolean;
}

/**
 * Modal Organism Component
 * 
 * Enterprise-grade modal organism with molecular composition
 * and comprehensive interaction patterns.
 */
export class Modal extends PureComponent<IModalProps, IModalState> {
  static displayName = 'Modal';

  static defaultProps: Partial<IModalProps> = {
    size: 'md',
    submitText: 'Submit',
    cancelText: 'Cancel',
    showCloseButton: true,
    showBackdrop: true,
    closeOnBackdropClick: true,
    loading: false,
    open: false
  };

  constructor(props: IModalProps) {
    super(props);

    // Initialize form values and errors
    const formValues: Record<string, string> = {};
    const formErrors: Record<string, string> = {};

    props.formFields?.forEach(field => {
      if (field.value) {
        formValues[field.name] = field.value;
      }
    });

    this.state = {
      formValues,
      formErrors,
      isSubmitting: false
    };
  }

  /**
   * Get modal overlay styles
   */
  private getOverlayStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    };
  };

  /**
   * Get modal container styles
   */
  private getModalStyles = (): React.CSSProperties => {
    const { theme, size = 'md' } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    const sizeMap = {
      xs: { width: '90%', maxWidth: '400px' },
      sm: { width: '80%', maxWidth: '500px' },
      md: { width: '70%', maxWidth: '600px' },
      lg: { width: '60%', maxWidth: '800px' },
      xl: { width: '50%', maxWidth: '1000px' }
    };

    return {
      backgroundColor: currentTheme.colors.neutral.white,
      borderRadius: currentTheme.radius.lg,
      boxShadow: currentTheme.shadows.xl,
      border: `1px solid ${currentTheme.colors.neutral[200]}`,
      ...sizeMap[size],
      zIndex: 1001,
      maxHeight: '90vh',
      overflow: 'auto'
    };
  };

  /**
   * Get modal header styles
   */
  private getHeaderStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return {
      padding: currentTheme.spacing.lg,
      borderBottom: `1px solid ${currentTheme.colors.neutral[200]}`,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    };
  };

  /**
   * Get modal content styles
   */
  private getContentStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return {
      padding: currentTheme.spacing.lg,
      maxHeight: '60vh',
      overflow: 'auto'
    };
  };

  /**
   * Get modal footer styles
   */
  private getFooterStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return {
      padding: currentTheme.spacing.md,
      borderTop: `1px solid ${currentTheme.colors.neutral[200]}`,
      display: 'flex',
      justifyContent: 'flex-end',
      gap: currentTheme.spacing.sm
    };
  };

  /**
   * Handle form field change
   */
  private handleFieldChange = (fieldName: string, value: string): void => {
    this.setState(prevState => ({
      formValues: {
        ...prevState.formValues,
        [fieldName]: value
      }
    }));
  };

  /**
   * Validate form
   */
  private validateForm = (): boolean => {
    const { formFields } = this.props;
    const { formValues } = this.state;
    const newErrors: Record<string, string> = {};

    let isValid = true;

    formFields?.forEach(field => {
      const value = formValues[field.name] || '';

      // Check required fields
      if (field.required && (!value || value.trim() === '')) {
        newErrors[field.name] = `${field.label} is required`;
        isValid = false;
        return;
      }

      // Run validation rules
      if (field.validationRules) {
        for (const rule of field.validationRules) {
          const result = rule.validate(value);
          if (result === false || typeof result === 'string') {
            newErrors[field.name] = typeof result === 'string' ? result : rule.message;
            isValid = false;
            break;
          }
        }
      }
    });

    this.setState({ formErrors: newErrors });
    return isValid;
  };

  /**
   * Handle form submission
   */
  private handleSubmit = (): void => {
    const { onSubmit } = this.props;
    const { formValues } = this.state;

    if (!this.validateForm()) {
      return;
    }

    this.setState({ isSubmitting: true });

    // Call submit handler
    onSubmit?.(formValues);

    // Reset submitting state
    setTimeout(() => {
      this.setState({ isSubmitting: false });
    }, 1000);
  };

  /**
   * Handle modal close
   */
  private handleClose = (): void => {
    const { onClose, onCancel } = this.props;

    // Reset form state
    this.setState({
      formValues: {},
      formErrors: {}
    });

    // Call handlers
    onClose?.();
    onCancel?.();
  };

  /**
   * Handle backdrop click
   */
  private handleBackdropClick = (): void => {
    const { closeOnBackdropClick = true } = this.props;

    if (closeOnBackdropClick) {
      this.handleClose();
    }
  };

  /**
   * Render form fields
   */
  private renderFormFields = (): ReactNode => {
    const { formFields, theme } = this.props;
    const { formValues, formErrors } = this.state;
    const currentTheme = theme || ({} as ThemeTokens);

    if (!formFields || formFields.length === 0) {
      return null;
    }

    return (
      <Container variant="default" style={{ marginBottom: currentTheme.spacing.lg }}>
        {formFields.map(field => (
          <FormField
            key={field.name}
            label={field.label}
            name={field.name}
            value={formValues[field.name]}
            placeholder={field.placeholder}
            type={field.type}
            required={field.required}
            validationRules={field.validationRules}
            options={field.options}
            error={formErrors[field.name]}
            onChange={(value: string) => this.handleFieldChange(field.name, value)}
            theme={theme}
          />
        ))}
      </Container>
    );
  };

  /**
   * Render Modal organism
   */
  public render(): ReactNode {
    const {
      title,
      subtitle,
      content,
      submitText = 'Submit',
      cancelText = 'Cancel',
      size = 'md',
      showCloseButton = true,
      showBackdrop = true,
      closeOnBackdropClick = true,
      loading = false,
      open = false,
      className = '',
      testId,
      theme
    } = this.props;

    const { isSubmitting } = this.state;

    if (!open) {
      return null;
    }

    return (
      <>
        {showBackdrop && (
          <div
            style={this.getOverlayStyles()}
            onClick={this.handleBackdropClick}
          />
        )}

        <Container
          variant="default"
          className={cx('modal', className)}
          style={this.getModalStyles()}
          testId={testId}
          theme={theme}
        >
          {/* Header */}
          <Container variant="default" style={this.getHeaderStyles()}>
            <Container variant="default">
              <Text variant="h4" style={{ color: theme?.colors.text.primary }}>
                {title}
              </Text>
              {subtitle && (
                <Text variant="body2" style={{ color: theme?.colors.text.secondary, marginTop: theme?.spacing.xs }}>
                  {subtitle}
                </Text>
              )}
            </Container>

            {showCloseButton && (
              <Button
                variant="ghost"
                size="sm"
                onClick={this.handleClose}
                theme={theme}
              >
                ×
              </Button>
            )}
          </Container>

          {/* Content */}
          <Container variant="default" style={this.getContentStyles()}>
            {content || this.renderFormFields()}
          </Container>

          {/* Footer */}
          {(formFields || onSubmit) && (
            <Container variant="default" style={this.getFooterStyles()}>
              <Button
                variant="secondary"
                size="sm"
                onClick={this.handleClose}
                theme={theme}
              >
                {cancelText}
              </Button>

              <Button
                variant="primary"
                size="sm"
                disabled={isSubmitting}
                onClick={this.handleSubmit}
                theme={theme}
              >
                {isSubmitting ? 'Submitting...' : submitText}
              </Button>
            </Container>
          )}
        </Container>
      </>
    );
  }
}

export default Modal;
