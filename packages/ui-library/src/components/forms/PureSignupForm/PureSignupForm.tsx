/**
 * PureSignupForm Component - Enterprise Class-Based Implementation
 * 
 * Pure UI component for signup form with no business logic.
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
  IPureSignupFormProps,
  IPureSignupFormState,
  IFormData,
  IValidationErrors
} from './interfaces/IPureSignupForm';
import {
  createSignupFormStyles,
  title,
  formField,
  buttonContainer,
  primaryButton,
  secondaryButton,
  secondaryText,
  errorMessage,
  validationError
} from './styles/PureSignupForm.styles';

import { Input } from '../../interactive/Input';
import { Container } from '../../layout/Container';

/**
 * PureSignupForm class component with enterprise patterns
 * 
 * This component contains NO business logic - only UI rendering.
 * All registration logic is handled by the parent container.
 */
class PureSignupForm extends PureComponent<IPureSignupFormProps, IPureSignupFormState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IPureSignupFormProps> = {
    showLoginLink: true,
    className: '',
    testId: 'pure-signup-form'
  };

  /**
   * Constructor with proper initialization
   * @param {IPureSignupFormProps} props - Component props
   */
  constructor(props: IPureSignupFormProps) {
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
      throw new Error('PureSignupForm: theme prop is required for enterprise consistency');
    }

    if (!this.props.onSignupSubmit) {
      throw new Error('PureSignupForm: onSignupSubmit prop is required');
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

    const { onSignupSubmit, onValidationError } = this.props;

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
    return onSignupSubmit(formData);
  };

  /**
   * Validates form fields
   * @returns {IValidationErrors} Validation errors object
   */
  private validateForm = (): IValidationErrors => {
    const formData = this.getFormData();
    const fieldErrors: IValidationErrors = {};

    // Username validation
    if (!formData.username.trim()) {
      fieldErrors.username = 'Username is required';
    } else if (formData.username.length < 3) {
      fieldErrors.username = 'Username must be at least 3 characters';
    }

    // First name validation
    if (!formData.firstname.trim()) {
      fieldErrors.firstname = 'First name is required';
    }

    // Last name validation
    if (!formData.lastname.trim()) {
      fieldErrors.lastname = 'Last name is required';
    }

    // Email validation
    if (!formData.email.trim()) {
      fieldErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      fieldErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password.trim()) {
      fieldErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      fieldErrors.password = 'Password must be at least 8 characters';
    }

    // Confirm password validation
    if (!formData.confirmPassword.trim()) {
      fieldErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      fieldErrors.confirmPassword = 'Passwords do not match';
    }

    return fieldErrors;
  };

  /**
   * Gets current form data from DOM
   * @returns {IFormData} Current form data
   */
  private getFormData = (): IFormData => {
    const form = document.querySelector(`[data-testid="${this.props.testId}"] form`) as HTMLFormElement;
    if (!form) return { username: '', firstname: '', lastname: '', email: '', password: '', confirmPassword: '' };

    const usernameInput = form.querySelector('input[name="username"]') as HTMLInputElement;
    const firstnameInput = form.querySelector('input[name="firstname"]') as HTMLInputElement;
    const lastnameInput = form.querySelector('input[name="lastname"]') as HTMLInputElement;
    const emailInput = form.querySelector('input[name="email"]') as HTMLInputElement;
    const passwordInput = form.querySelector('input[name="password"]') as HTMLInputElement;
    const confirmPasswordInput = form.querySelector('input[name="confirmPassword"]') as HTMLInputElement;

    return {
      username: usernameInput?.value || '',
      firstname: firstnameInput?.value || '',
      lastname: lastnameInput?.value || '',
      email: emailInput?.value || '',
      password: passwordInput?.value || '',
      confirmPassword: confirmPasswordInput?.value || ''
    };
  };

  /**
   * Handles login link click
   */
  private handleLoginClick = (): void => {
    const { onLoginClick } = this.props;

    if (onLoginClick) {
      onLoginClick();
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

    const containerStyles = createSignupFormStyles({ variant: 'default', size: 'md', theme });
    const titleStyles = title({ theme });
    const formFieldStyles = formField({ theme });
    const buttonContainerStyles = buttonContainer({ theme });
    const primaryButtonStyles = primaryButton({ theme, isLoading });
    const secondaryButtonStyles = secondaryButton({ theme });
    const textStyles = secondaryText({ theme });
    const validationErrorStyles = validationError({ theme });

    return (
      <div className={cx(containerStyles)}>
        <h2 className={titleStyles}>Sign Up</h2>

        <form onSubmit={this.handleSubmit}>
          <div className={formFieldStyles}>
            <Input
              placeholder="Username"
              name="username"
              onChange={this.handleInputChange}
              disabled={isLoading}
              aria-label="Username"
              aria-invalid={!!fieldErrors.username}
              aria-describedby={fieldErrors.username ? 'username-error' : undefined}
            />
            {fieldErrors.username && (
              <div id="username-error" className={validationErrorStyles}>
                {fieldErrors.username}
              </div>
            )}
          </div>

          <div className={formFieldStyles}>
            <Input
              placeholder="First name"
              name="firstname"
              onChange={this.handleInputChange}
              disabled={isLoading}
              aria-label="First name"
              aria-invalid={!!fieldErrors.firstname}
              aria-describedby={fieldErrors.firstname ? 'firstname-error' : undefined}
            />
            {fieldErrors.firstname && (
              <div id="firstname-error" className={validationErrorStyles}>
                {fieldErrors.firstname}
              </div>
            )}
          </div>

          <div className={formFieldStyles}>
            <Input
              placeholder="Last name"
              name="lastname"
              onChange={this.handleInputChange}
              disabled={isLoading}
              aria-label="Last name"
              aria-invalid={!!fieldErrors.lastname}
              aria-describedby={fieldErrors.lastname ? 'lastname-error' : undefined}
            />
            {fieldErrors.lastname && (
              <div id="lastname-error" className={validationErrorStyles}>
                {fieldErrors.lastname}
              </div>
            )}
          </div>

          <div className={formFieldStyles}>
            <Input
              type="email"
              placeholder="Email address"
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

          <div className={formFieldStyles}>
            <Input
              type="password"
              placeholder="Confirm password"
              name="confirmPassword"
              onChange={this.handleInputChange}
              disabled={isLoading}
              aria-label="Confirm password"
              aria-invalid={!!fieldErrors.confirmPassword}
              aria-describedby={fieldErrors.confirmPassword ? 'confirm-password-error' : undefined}
            />
            {fieldErrors.confirmPassword && (
              <div id="confirm-password-error" className={validationErrorStyles}>
                {fieldErrors.confirmPassword}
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
              {isLoading ? 'Creating account...' : 'Sign Up'}
            </button>

            {this.renderError()}
          </div>
        </form>

        {this.props.showLoginLink && (
          <div className={textStyles}>
            Already have an account?
            <button
              className={secondaryButtonStyles}
              onClick={this.handleLoginClick}
              type="button"
              aria-label="Go to login"
            >
              Sign In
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

export default PureSignupForm;
