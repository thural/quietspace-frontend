import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
  IContactSectionProps,
  IContactSectionState,
  ContactField,
  ContactMethod,
  ContactSectionAction
} from './interfaces/IContactSection';
import {
  createContactSectionStyles,
  createResponsiveStyles,
  createContactSectionAnimations
} from './styles/ContactSection.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * ContactSection Component
 * 
 * Enterprise-grade contact section component with atomic composition.
 * Refactored to use Image and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
class ContactSection extends React.PureComponent<IContactSectionProps, IContactSectionState> {
  static defaultProps: Partial<IContactSectionProps> = {
    variant: 'default',
    size: 'md',
    layout: 'default',
    bordered: false,
    disabled: false,
    readonly: false,
    loading: false,
    loadingMessage: 'Loading contact form...',
    showHeader: true,
    showContactMethods: false,
    showActions: false,
    showForm: true,
    submitButtonText: 'Send Message',
    resetButtonText: 'Reset',
    ariaLive: 'polite'
  };

  private contactSectionRef = React.createRef<HTMLDivElement>();

  constructor(props: IContactSectionProps) {
    super(props);

    this.state = {
      isMounted: false,
      loading: false,
      formData: {},
      formErrors: {},
      isSubmitted: false,
      successMessage: undefined,
      error: undefined
    };
  }

  /**
   * Component did mount - set up contact section
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    document.addEventListener('keydown', this.handleDocumentKeydown);
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IContactSectionProps): void {
    const { loading } = this.props;

    if (prevProps.loading !== loading) {
      this.setState({ loading: loading || false });
    }
  }

  /**
   * Component will unmount - clean up contact section
   */
  public override componentWillUnmount(): void {
    document.removeEventListener('keydown', this.handleDocumentKeydown);
  }

  /**
   * Handle document keydown
   */
  private handleDocumentKeydown = (e: KeyboardEvent): void => {
    const { disabled, readonly } = this.props;

    if (disabled || readonly) return;

    // Escape key clears form
    if (e.key === 'Escape') {
      this.resetForm();
    }
  };

  /**
   * Handle field change
   */
  private handleFieldChange = (field: ContactField, value: string | boolean): void => {
    const { disabled, readonly, onFieldChange } = this.props;

    if (disabled || readonly) return;

    // Update form data
    this.setState(prevState => ({
      formData: {
        ...prevState.formData,
        [field.name]: value
      },
      formErrors: {
        ...prevState.formErrors,
        [field.name]: undefined // Clear error for this field
      }
    }));

    onFieldChange?.(field, value);

    if (field.onChange) {
      field.onChange(value);
    }
  };

  /**
   * Handle field blur
   */
  private handleFieldBlur = (field: ContactField): void => {
    const { disabled, readonly } = this.props;

    if (disabled || readonly) return;

    // Validate field
    this.validateField(field);

    if (field.onBlur) {
      field.onBlur();
    }
  };

  /**
   * Handle field focus
   */
  private handleFieldFocus = (field: ContactField): void => {
    const { disabled, readonly } = this.props;

    if (disabled || readonly) return;

    if (field.onFocus) {
      field.onFocus();
    }
  };

  /**
   * Handle method click
   */
  private handleMethodClick = (method: ContactMethod): void => {
    const { disabled, readonly, onMethodClick } = this.props;

    if (disabled || readonly) return;

    onMethodClick?.(method);

    if (method.onClick) {
      method.onClick();
    }
  };

  /**
   * Handle action click
   */
  private handleActionClick = (action: ContactSectionAction): void => {
    const { disabled, readonly, onActionClick } = this.props;

    if (disabled || readonly) return;

    onActionClick?.(action);

    if (action.onClick) {
      action.onClick();
    }
  };

  /**
   * Handle form submit
   */
  private handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();

    const { disabled, readonly, onSubmit } = this.props;

    if (disabled || readonly) return;

    // Validate all fields
    const { fields } = this.props;
    const { formData } = this.state;
    const formErrors: Record<string, string> = {};

    if (fields) {
      fields.forEach(field => {
        const error = this.validateFieldValue(field, formData[field.name]);
        if (error) {
          formErrors[field.name] = error;
        }
      });
    }

    if (Object.keys(formErrors).length > 0) {
      this.setState({ formErrors });
      return;
    }

    // Submit form
    this.setState({
      isSubmitted: true,
      loading: true,
      formErrors
    });

    onSubmit?.(formData);
  };

  /**
   * Handle form reset
   */
  private resetForm = (): void => {
    const { onReset } = this.props;

    this.setState({
      formData: {},
      formErrors: {},
      isSubmitted: false,
      successMessage: undefined,
      error: undefined
    });

    onReset?.();
  };

  /**
   * Validate field
   */
  private validateField = (field: ContactField): void => {
    const { formData } = this.state;
    const value = formData[field.name];
    const error = this.validateFieldValue(field, value);

    this.setState(prevState => ({
      formErrors: {
        ...prevState.formErrors,
        [field.name]: error
      }
    }));
  };

  /**
   * Validate field value
   */
  private validateFieldValue = (field: ContactField, value: any): string | undefined => {
    if (field.required && (!value || value === '')) {
      return field.validation?.message || `${field.label} is required`;
    }

    if (field.validation && value) {
      const { min, max, pattern, message } = field.validation;

      if (typeof value === 'string') {
        if (min && value.length < min) {
          return message || `${field.label} must be at least ${min} characters`;
        }
        if (max && value.length > max) {
          return message || `${field.label} must be no more than ${max} characters`;
        }
        if (pattern && !new RegExp(pattern).test(value)) {
          return message || `${field.label} format is invalid`;
        }
      }
    }

    return undefined;
  };

  /**
   * Render field
   */
  private renderField = (field: ContactField, index: number): ReactNode => {
    const { fieldRender } = this.props;
    const { formData, formErrors } = this.state;
    const value = formData[field.name];
    const error = formErrors[field.name];

    if (fieldRender) {
      return fieldRender(field, index);
    }

    const renderInput = () => {
      switch (field.type) {
        case 'textarea':
          return (
            <textarea
              className={`contact-form-textarea ${error ? 'error' : ''}`}
              placeholder={field.placeholder}
              value={value as string || ''}
              disabled={field.disabled}
              readOnly={field.readonly}
              onChange={(e) => this.handleFieldChange(field, e.target.value)}
              onBlur={() => this.handleFieldBlur(field)}
              onFocus={() => this.handleFieldFocus(field)}
            />
          );

        case 'select':
          return (
            <select
              className={`contact-form-select ${error ? 'error' : ''}`}
              value={value as string || ''}
              disabled={field.disabled}
              onChange={(e) => this.handleFieldChange(field, e.target.value)}
              onBlur={() => this.handleFieldBlur(field)}
              onFocus={() => this.handleFieldFocus(field)}
            >
              <option value="">Select {field.label}</option>
              {field.options?.map(option => (
                <option key={option.value} value={option.value} disabled={option.disabled}>
                  {option.label}
                </option>
              ))}
            </select>
          );

        case 'checkbox':
          return (
            <div className="contact-form-checkbox">
              <input
                type="checkbox"
                checked={value as boolean || false}
                disabled={field.disabled}
                readOnly={field.readonly}
                onChange={(e) => this.handleFieldChange(field, e.target.checked)}
                onBlur={() => this.handleFieldBlur(field)}
                onFocus={() => this.handleFieldFocus(field)}
              />
              <label className="contact-form-option-label">
                {field.label}
              </label>
            </div>
          );

        case 'radio':
          return (
            <div className="contact-form-radio">
              {field.options?.map(option => (
                <div key={option.value}>
                  <input
                    type="radio"
                    name={field.name}
                    value={option.value}
                    checked={value === option.value}
                    disabled={field.disabled || option.disabled}
                    readOnly={field.readonly}
                    onChange={(e) => this.handleFieldChange(field, e.target.value)}
                    onBlur={() => this.handleFieldBlur(field)}
                    onFocus={() => this.handleFieldFocus(field)}
                  />
                  <label className="contact-form-option-label">
                    {option.label}
                  </label>
                </div>
              ))}
            </div>
          );

        default:
          return (
            <input
              type={field.type || 'text'}
              className={`contact-form-input ${error ? 'error' : ''}`}
              placeholder={field.placeholder}
              value={value as string || ''}
              disabled={field.disabled}
              readOnly={field.readonly}
              onChange={(e) => this.handleFieldChange(field, e.target.value)}
              onBlur={() => this.handleFieldBlur(field)}
              onFocus={() => this.handleFieldFocus(field)}
            />
          );
      }
    };

    return (
      <div key={field.id} className="contact-form-group">
        {field.type !== 'checkbox' && field.type !== 'radio' && (
          <label className="contact-form-label">
            {field.label}
            {field.required && <span className="required-indicator">*</span>}
          </label>
        )}

        {renderInput()}

        {error && (
          <div className="contact-form-error">
            {error}
          </div>
        )}

        {field.helpText && (
          <div className="contact-form-help">
            {field.helpText}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render contact method
   */
  private renderContactMethod = (method: ContactMethod, index: number): ReactNode => {
    const { methodRender, theme } = this.props;

    if (methodRender) {
      return methodRender(method, index);
    }

    return (
      <Container
        key={method.id}
        variant="default"
        className={`contact-method ${method.primary ? 'primary' : ''} ${method.disabled ? 'disabled' : ''}`}
        onClick={() => !method.disabled && this.handleMethodClick(method)}
        role="button"
        aria-label={`Contact via ${method.name}`}
        aria-disabled={method.disabled}
      >
        <Text variant="h3" className="contact-method-icon">
          {method.icon}
        </Text>

        <Container variant="default" className="contact-method-info">
          <Text variant="h4" className="contact-method-name">
            {method.name}
          </Text>

          <Text variant="body2" className="contact-method-value">
            {method.value}
          </Text>
        </Container>
      </Container>
    );
  };

  /**
   * Render action
   */
  private renderAction = (action: ContactSectionAction, index: number): ReactNode => {
    const { actionsRender } = this.props;

    if (actionsRender) {
      return actionsRender([action]);
    }

    return (
      <a
        key={action.id}
        href={action.url}
        className={`contact-action ${action.variant || 'default'} ${action.disabled ? 'disabled' : ''} ${action.loading ? 'loading' : ''}`}
        onClick={(e) => {
          e.preventDefault();
          if (!action.disabled && !action.loading) {
            this.handleActionClick(action);
          }
        }}
        role="button"
        aria-label={action.label}
        aria-disabled={action.disabled}
      >
        {action.icon && (
          <div className="contact-action-icon">
            {action.icon}
          </div>
        )}

        <span>
          {action.loading ? '⏳' : action.label}
        </span>

        {action.badge && (
          <div className="contact-action-badge">
            {action.badge}
          </div>
        )}
      </a>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <Container variant="default" className="contact-section-loading">
        <Container variant="default" className="contact-spinner">⏳</Container>
        <Text variant="body2">{loadingMessage}</Text>
      </Container>
    );
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <Container variant="default" className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <Text variant="h4" className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 Contact Section Error
        </Text>

        <Text variant="body2" className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </Text>

        <Button
          variant="primary"
          size="sm"
          theme={theme}
          onClick={() => window.location.reload()}
        >
          <Text variant="body2">🔄 Reload</Text>
        </Button>
      </Container>
    );
  };

  /**
   * Render success state
   */
  private renderSuccess = (message: string): ReactNode => {
    return (
      <Container variant="default" className="contact-section-success">
        <Container variant="default" className="success-icon">
          ✅
        </Container>
        <Text variant="body2" className="success-message">
          {message}
        </Text>
      </Container>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      variant = 'default',
      size = 'md',
      layout = 'default',
      bordered = false,
      disabled = false,
      readonly = false,
      loading = false,
      showHeader = true,
      showContactMethods = false,
      showActions = false,
      showForm = true,
      title,
      subtitle,
      description,
      fields,
      contactMethods,
      actions,
      submitButtonText,
      resetButtonText,
      successRender,
      emptyMessage,
      errorMessage,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, isSubmitted, successMessage } = this.state;

    if (!isMounted) {
      return null;
    }

    if (loading) {
      return this.renderLoading();
    }

    if (isSubmitted && successMessage) {
      if (successRender) {
        return successRender(successMessage);
      }
      return this.renderSuccess(successMessage);
    }

    const contactSectionStyles = createContactSectionStyles(theme, {
      variant,
      size,
      layout,
      bordered,
      disabled,
      loading,
      hasHeader: showHeader,
      hasContactMethods: showContactMethods,
      hasActions: showActions,
      hasForm: showForm
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createContactSectionAnimations();

    return (
      <div
        className={css`${contactSectionStyles} ${responsiveStyles} ${animations}`}
        ref={this.contactSectionRef}
        role="region"
        aria-label={ariaLabel || 'Contact Section'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        {showHeader && (
          <Container variant="default" className="contact-header">
            {title && (
              <Text variant="h2" className="contact-title">
                {title}
              </Text>
            )}

            {subtitle && (
              <Text variant="h3" className="contact-subtitle">
                {subtitle}
              </Text>
            )}

            {description && (
              <Text variant="body1" className="contact-description">
                {description}
              </Text>
            )}
          </Container>
        )}

        <Container variant="default" className="contact-content">
          {showForm && fields && fields.length > 0 && (
            <Container variant="default" className="contact-form" as="form" onSubmit={this.handleSubmit}>
              {fields.map((field, index) => this.renderField(field, index))}

              <Container variant="default" className="contact-form-actions">
                <Button
                  variant="primary"
                  size="md"
                  theme={this.props.theme}
                  type="submit"
                  disabled={disabled || readonly}
                >
                  <Text variant="body2">{submitButtonText}</Text>
                </Button>

                {resetButtonText && (
                  <Button
                    variant="ghost"
                    size="md"
                    theme={this.props.theme}
                    type="button"
                    disabled={disabled || readonly}
                    onClick={this.resetForm}
                  >
                    <Text variant="body2">{resetButtonText}</Text>
                  </Button>
                )}
              </Container>
            </Container>
          )}

          {showContactMethods && contactMethods && contactMethods.length > 0 && (
            <Container variant="default" className="contact-methods">
              {contactMethods.map((method, index) => this.renderContactMethod(method, index))}
            </Container>
          )}

          {!showForm && !showContactMethods && emptyMessage && (
            <Container variant="default" className="contact-section-empty">
              <Container variant="default" className="contact-empty-icon">📧</Container>
              <Text variant="body2" className="contact-empty-text">
                {emptyMessage}
              </Text>
            </Container>
          )}
        </Container>

        {showActions && actions && actions.length > 0 && (
          <Container variant="default" className="contact-actions">
            {actions.map((action, index) => this.renderAction(action, index))}
          </Container>
        )}
      </div>
    );
  }
}

export default ContactSection;
