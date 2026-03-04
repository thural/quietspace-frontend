/**
 * ContactForm Organism - Contact form with FormField molecules
 * 
 * Provides comprehensive contact form functionality with validation,
 * error handling, and submission. Built using FormField molecules and
 * atomic components for enterprise-grade consistency.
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
import { FormState } from '../../../molecules/FormState';
import type { IValidationRule } from '../../../molecules/form/FormField/interfaces';

/**
 * Contact form field configuration
 */
export interface IContactFormField {
  /** Field name */
  name: string;

  /** Field label */
  label: string;

  /** Field type */
  type: 'text' | 'email' | 'tel' | 'textarea';

  /** Field placeholder */
  placeholder?: string;

  /** Required field */
  required?: boolean;

  /** Validation rules */
  validationRules?: IValidationRule[];

  /** Field value */
  value?: string;

  /** Error message */
  error?: string;
}

/**
 * ContactForm props interface
 */
export interface IContactFormProps extends Omit<BaseComponentProps, 'onClick'> {
  /** Form fields configuration */
  fields: IContactFormField[];

  /** Submit button text */
  submitText?: string;

  /** Loading state */
  loading?: boolean;

  /** Submitted state */
  submitted?: boolean;

  /** Success message */
  successMessage?: string;

  /** Component size */
  size?: ComponentSize;

  /** Form submission handler */
  onSubmit?: (formData: Record<string, string>) => void;

  /** Field change handler */
  onFieldChange?: (fieldName: string, value: string) => void;

  /** Theme tokens */
  theme?: ThemeTokens;

  /** Use FormState molecule instead of traditional implementation */
  useFormState?: boolean;
}

/**
 * ContactForm state interface
 */
export interface IContactFormState {
  /** Form field values */
  values: Record<string, string>;

  /** Form field errors */
  errors: Record<string, string>;

  /** Form touched state */
  touched: Record<string, boolean>;

  /** Form submitting state */
  isSubmitting: boolean;

  /** Form submitted state */
  isSubmitted: boolean;
}

/**
 * ContactForm Organism Component
 * 
 * Enterprise-grade contact form organism with molecular composition
 * and comprehensive validation patterns.
 */
export class ContactForm extends PureComponent<IContactFormProps, IContactFormState> {
  static displayName = 'ContactForm';

  static defaultProps: Partial<IContactFormProps> = {
    submitText: 'Send Message',
    loading: false,
    submitted: false,
    successMessage: 'Thank you for your message! We\'ll get back to you soon.',
    size: 'md'
  };

  constructor(props: IContactFormProps) {
    super(props);

    // Initialize form state
    const initialValues: Record<string, string> = {};
    const initialErrors: Record<string, string> = {};
    const initialTouched: Record<string, boolean> = {};

    props.fields.forEach(field => {
      initialValues[field.name] = field.value || '';
      initialErrors[field.name] = field.error || '';
      initialTouched[field.name] = false;
    });

    this.state = {
      values: initialValues,
      errors: initialErrors,
      touched: initialTouched,
      isSubmitting: false,
      isSubmitted: props.submitted || false
    };
  }

  /**
   * Get form container styles
   */
  private getFormStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return {
      maxWidth: '600px',
      margin: '0 auto',
      padding: currentTheme.spacing.xl,
      backgroundColor: currentTheme.colors.neutral.white,
      borderRadius: currentTheme.radius.lg,
      boxShadow: currentTheme.shadows.lg,
      border: `1px solid ${currentTheme.colors.neutral[200]}`
    };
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
   * Validate single field
   */
  private validateField = (field: IContactFormField, value: string): string | null => {
    // Check required validation
    if (field.required && (!value || value.trim() === '')) {
      return `${field.label} is required`;
    }

    // Run validation rules
    if (field.validationRules && field.validationRules.length > 0) {
      for (const rule of field.validationRules) {
        const result = rule.validate(value);
        if (result === false || typeof result === 'string') {
          return typeof result === 'string' ? result : rule.message;
        }
      }
    }

    return null;
  };

  /**
   * Validate entire form
   */
  private validateForm = (): boolean => {
    const { fields } = this.props;
    const { values } = this.state;
    const newErrors: Record<string, string> = {};
    let isValid = true;

    fields.forEach(field => {
      const error = this.validateField(field, values[field.name] || '');
      if (error) {
        newErrors[field.name] = error;
        isValid = false;
      }
    });

    this.setState({ errors: newErrors });
    return isValid;
  };

  /**
   * Handle field change
   */
  private handleFieldChange = (fieldName: string, value: string): void => {
    const { onFieldChange, fields } = this.props;
    const { values, errors, touched } = this.state;

    // Update field value
    const newValues = { ...values, [fieldName]: value };

    // Update touched state
    const newTouched = { ...touched, [fieldName]: true };

    // Validate field if touched
    const field = fields.find(f => f.name === fieldName);
    const newErrors = { ...errors };

    if (field && newTouched[fieldName]) {
      const error = this.validateField(field, value);
      if (error) {
        newErrors[fieldName] = error;
      } else {
        delete newErrors[fieldName];
      }
    }

    this.setState({
      values: newValues,
      errors: newErrors,
      touched: newTouched
    });

    // Call external handler
    onFieldChange?.(fieldName, value);
  };

  /**
   * Handle form submission
   */
  private handleSubmit = (event: React.FormEvent): void => {
    event.preventDefault();

    const { onSubmit } = this.props;
    const { values } = this.state;

    // Validate form
    if (!this.validateForm()) {
      return;
    }

    // Set submitting state
    this.setState({ isSubmitting: true });

    // Call submit handler
    onSubmit?.(values);

    // Set submitted state
    setTimeout(() => {
      this.setState({
        isSubmitting: false,
        isSubmitted: true
      });
    }, 1000);
  };

  /**
   * Render form field
   */
  private renderField = (field: IContactFormField): ReactNode => {
    const { size, theme } = this.props;
    const { values, errors } = this.state;

    return (
      <Container key={field.name} variant="default" style={this.getFieldContainerStyles()}>
        <FormField
          label={field.label}
          name={field.name}
          value={values[field.name]}
          placeholder={field.placeholder}
          type={field.type}
          size={size}
          required={field.required}
          validationRules={field.validationRules}
          error={errors[field.name]}
          onChange={(value: string) => this.handleFieldChange(field.name, value)}
          theme={theme}
        />
      </Container>
    );
  };

  /**
   * Render success state
   */
  private renderSuccessState = (): ReactNode => {
    const { successMessage, theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return (
      <Container variant="default" style={{
        textAlign: 'center',
        padding: currentTheme.spacing['2xl'],
        color: currentTheme.colors.semantic.success
      }}>
        <Text variant="h4" style={{ color: 'inherit', marginBottom: currentTheme.spacing.md }}>
          ✓ Message Sent Successfully!
        </Text>
        <Text variant="body1" style={{ color: 'inherit' }}>
          {successMessage}
        </Text>
      </Container>
    );
  };

  /**
   * Render form using FormState molecule (enhanced version)
   */
  private renderFormState = (): ReactNode => {
    const { theme, fields, onSubmit } = this.props;

    // Convert contact form fields to FormState fields
    const formStateFields = fields.map(field => ({
      name: field.name,
      label: field.label,
      type: field.type as any,
      placeholder: field.placeholder,
      required: field.required,
      validation: field.validation?.map(rule => ({
        type: rule.type as any,
        message: rule.message,
        params: rule.params,
        validator: rule.validator
      })) || []
    }));

    return (
      <Container
        variant="default"
        className={cx('contact-form', 'contact-form-enhanced')}
        style={this.getFormStyles()}
        theme={theme}
      >
        <Text variant="h3" style={{
          marginBottom: theme?.spacing.xl,
          color: theme?.colors.text.primary,
          textAlign: 'center'
        }}>
          Get in Touch
        </Text>

        <Text variant="body1" style={{
          marginBottom: theme?.spacing.xl,
          color: theme?.colors.text.secondary,
          textAlign: 'center'
        }}>
          We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </Text>

        <FormState
          theme={theme}
          fields={formStateFields}
          onSubmit={async (formData) => {
            if (onSubmit) {
              await onSubmit(formData.values);
            }
          }}
          validateOnChange={false}
          validateOnBlur={true}
          showErrors={true}
        />
      </Container>
    );
  };

  /**
   * Render ContactForm organism
   */
  public render(): ReactNode {
    const {
      fields,
      submitText = 'Send Message',
      loading = false,
      submitted = false,
      size = 'md',
      className = '',
      testId,
      theme,
      useFormState = false
    } = this.props;

    const { isSubmitting, isSubmitted } = this.state;

    // Show success state if submitted
    if (isSubmitted || submitted) {
      return this.renderSuccessState();
    }

    // Use FormState molecule if enabled
    if (useFormState) {
      return this.renderFormState();
    }

    return (
      <Container
        variant="default"
        className={cx('contact-form', className)}
        style={this.getFormStyles()}
        testId={testId}
        theme={theme}
      >
        <form onSubmit={this.handleSubmit}>
          <Text variant="h3" style={{
            marginBottom: theme?.spacing.xl,
            color: theme?.colors.text.primary,
            textAlign: 'center'
          }}>
            Get in Touch
          </Text>

          <Text variant="body1" style={{
            marginBottom: theme?.spacing.xl,
            color: theme?.colors.text.secondary,
            textAlign: 'center'
          }}>
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </Text>

          {fields.map(field => this.renderField(field))}

          <Container variant="default" style={{ textAlign: 'center' }}>
            <Button
              variant="primary"
              size={size}
              disabled={isSubmitting || loading}
              type="submit"
              theme={theme}
            >
              {isSubmitting || loading ? 'Sending...' : submitText}
            </Button>
          </Container>
        </form>
      </Container>
    );
  }
}

export default ContactForm;
