/**
 * PureLoginForm Component - Enterprise Class-Based Implementation
 * 
 * Pure UI component for login form with no business logic.
 * Follows enterprise patterns with theme integration and prop injection.
 * 
 * Key characteristics:
 * - No service imports or business logic
 * - All data and handlers injected via props
 * - Theme tokens required for styling
 * - Pure UI rendering only
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  IPureLoginFormProps,
  IPureLoginFormState,
  IFormData,
  IValidationErrors
} from './interfaces/IPureLoginForm';
import {
  createLoginFormStyles,
  title,
  formField,
  buttonContainer,
  primaryButton,
  secondaryButton,
  secondaryText,
  errorMessage,
  validationError
} from './styles/PureLoginForm.styles';

import { Input } from '../../interactive/Input';
import { Container } from '../../layout/Container';

/**
 * PureLoginForm class component with enterprise patterns
 * 
 * This component contains NO business logic - only UI rendering.
 * All authentication logic is handled by the parent container.
 */
class PureLoginForm extends PureComponent<IPureLoginFormProps, IPureLoginFormState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IPureLoginFormProps> = {
    showSignupLink: true,
    className: '',
    testId: 'pure-login-form'
  };

  /**
   * Constructor with proper initialization
   * @param {IPureLoginFormProps} props - Component props
   */
  constructor(props: IPureLoginFormProps) {
    super(props);

    this.state = {
      fieldErrors: {}
    };

    // Explicit method binding for enterprise patterns
    this.handleInputChange = this.handleInputChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  /**
   * Component did mount lifecycle
   */
  public componentDidMount(): void {
    // Validate props
    this.validateProps();
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('PureLoginForm: theme prop is required for enterprise consistency');
    }

    if (!this.props.onLoginSubmit) {
      throw new Error('PureLoginForm: onLoginSubmit prop is required');
    }
  }

  /**
   * Handles input changes with validation
   * @param {React.ChangeEvent<HTMLInputElement>} event - Input change event
   */
  private handleInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = event.target;
    const { fieldErrors } = this.state;

    // Clear field error when user starts typing
    const newFieldErrors = { ...fieldErrors };
    if (newFieldErrors[name as keyof typeof newFieldErrors]) {
      delete newFieldErrors[name as keyof typeof newFieldErrors];
    }

    this.setState({ fieldErrors: newFieldErrors });

    // Notify parent of change
    if (this.props.onInputChange) {
      const formData = this.getFormData();
      this.props.onInputChange(formData);
    }
  };

  /**
   * Handles form submission
   * @param {React.FormEvent} event - Form submit event
   */
  private handleSubmit = (event: React.FormEvent): Promise<void> => {
    event.preventDefault();

    const { onLoginSubmit, onValidationError } = this.props;

    // Validate form
    const validationErrors = this.validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      this.setState({ fieldErrors: validationErrors });
      
      if (onValidationError) {
        onValidationError(validationErrors);
      }
      return;
    }

    // Submit form data to parent
    const formData = this.getFormData();
    return onLoginSubmit(formData);
  };

  /**
   * Validates form fields
   * @returns {IValidationErrors} Validation errors object
   */
  private validateForm = (): IValidationErrors => {
    const formData = this.getFormData();
    const fieldErrors: IValidationErrors = {};

    // Email validation
    if (!formData.email.trim()) {
      fieldErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      fieldErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password.trim()) {
      fieldErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      fieldErrors.password = 'Password must be at least 6 characters';
    }

    return fieldErrors;
  };

  /**
   * Gets current form data from DOM
   * @returns {IFormData} Current form data
   */
  private getFormData = (): IFormData => {
    const form = document.querySelector(`[data-testid="${this.props.testId}"] form`) as HTMLFormElement;
    if (!form) return { email: '', password: '' };

    const emailInput = form.querySelector('input[name="email"]') as HTMLInputElement;
    const passwordInput = form.querySelector('input[name="password"]') as HTMLInputElement;

    return {
      email: emailInput?.value || '',
      password: passwordInput?.value || ''
    };
  };

  /**
   * Handles signup link click
   */
  private handleSignupClick = (): void => {
    const { onSignupClick } = this.props;

    if (onSignupClick) {
      onSignupClick();
    }
  };

  /**
   * Renders error message
   * @returns {ReactNode | null} Error component
   */
  private renderError(): ReactNode | null {
    const { error, isError } = this.props;

    if (!isError || !error) return null;

    const errorStyles = errorMessage({ theme: this.props.theme });

    return (
      <div className={errorStyles}>
        {error}
      </div>
    );
  }

  /**
   * Renders form content
   * @returns {ReactNode} Form content
   */
  private renderForm(): ReactNode {
    const { theme, isLoading, fieldErrors: propFieldErrors } = this.props;
    const { fieldErrors: stateFieldErrors } = this.state;
    
    // Merge prop errors with state errors
    const fieldErrors = { ...stateFieldErrors, ...propFieldErrors };

    const containerStyles = createLoginFormStyles({ variant: 'default', size: 'md', theme });
    const titleStyles = title({ theme });
    const formFieldStyles = formField({ theme });
    const buttonContainerStyles = buttonContainer({ theme });
    const primaryButtonStyles = primaryButton({ theme, isLoading });
    const secondaryButtonStyles = secondaryButton({ theme });
    const textStyles = secondaryText({ theme });
    const validationErrorStyles = validationError({ theme });

    return (
      <div className={cx(containerStyles)}>
        <h2 className={titleStyles}>Login</h2>

        <form onSubmit={this.handleSubmit}>
          <div className={formFieldStyles}>
            <Input
              placeholder="Username or email"
              name="email"
              onChange={this.handleInputChange}
              disabled={isLoading}
              aria-label="Email address"
              aria-invalid={!!fieldErrors.email}
              aria-describedby={fieldErrors.email ? 'email-error' : undefined}
            />
            {fieldErrors.email && (
              <div id="email-error" className={validationErrorStyles}>
                {fieldErrors.email}
              </div>
            )}
          </div>

          <div className={formFieldStyles}>
            <Input
              type="password"
              placeholder="Password"
              name="password"
              onChange={this.handleInputChange}
              disabled={isLoading}
              aria-label="Password"
              aria-invalid={!!fieldErrors.password}
              aria-describedby={fieldErrors.password ? 'password-error' : undefined}
            />
            {fieldErrors.password && (
              <div id="password-error" className={validationErrorStyles}>
                {fieldErrors.password}
              </div>
            )}
          </div>

          <div className={buttonContainerStyles}>
            <button
              className={primaryButtonStyles}
              type="submit"
              disabled={isLoading}
              aria-busy={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>

            {this.renderError()}
          </div>
        </form>

        {this.props.showSignupLink && (
          <div className={textStyles}>
            Don't have an account?
            <button
              className={secondaryButtonStyles}
              onClick={this.handleSignupClick}
              type="button"
              aria-label="Go to signup"
            >
              Sign Up
            </button>
          </div>
        )}

        {this.props.children}
      </div>
    );
  }

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public render(): ReactNode {
    const { className, testId } = this.props;

    return (
      <div className={cx(className)} data-testid={testId}>
        {this.renderForm()}
      </div>
    );
  }
}

export default PureLoginForm;
