/**
 * LoginForm Component
 * 
 * Enterprise-grade login form component with class-based architecture,
 * @emotion/css styling, and comprehensive theme integration.
 * 
 * @author QuietSpace Team
 * @version 1.0
 * @since 2026-02-20
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';

import type { ILoginFormProps, ILoginFormState, ILoginFormFormData, ILoginFormValidationErrors } from './interfaces/ILoginForm';
import {
  createLoginFormContainerStyles,
  createLoginFormTitleStyles,
  createFormContentStyles,
  createFormInputStyles,
  createSubmitButtonStyles,
  createSecondaryTextStyles,
  createSecondaryButtonStyles,
  createErrorStyles,
  createLoadingStyles,
  createValidationErrorStyles
} from './styles/LoginForm.styles';

/**
 * LoginForm component for user authentication.
 * 
 * Enterprise class-based component following SOLID principles with:
 * - Single responsibility for login functionality
 * - Comprehensive theme integration with direct token access
 * - Proper error handling and validation
 * - Accessibility compliance with ARIA labels
 * - Performance optimization with PureComponent
 */
class LoginForm extends PureComponent<ILoginFormProps, ILoginFormState> {

  // Static properties for enterprise patterns
  static defaultProps: Partial<ILoginFormProps> = {
    isLoading: false,
    error: null,
    initialData: {},
    validationErrors: {}
  };

  // Private properties with explicit types
  private readonly containerRef = React.createRef<HTMLDivElement>();

  constructor(props: ILoginFormProps) {
    super(props);

    // Initialize state with explicit typing
    this.state = {
      formData: {
        email: props.initialData?.email || '',
        password: props.initialData?.password || ''
      },
      isLoading: props.isLoading || false,
      error: props.error || null,
      validationErrors: props.validationErrors || {},
      isSubmitted: false,
      isMounted: false
    };

    // Explicit method binding for enterprise patterns
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleInputChange = this.handleInputChange.bind(this);
    this.handleSignupClick = this.handleSignupClick.bind(this);
    this.validateForm = this.validateForm.bind(this);
  }

  /**
   * Component lifecycle: Mount
   */
  public componentDidMount(): void {
    this.setState({ isMounted: true });
  }

  /**
   * Component lifecycle: Update
   */
  public componentDidUpdate(prevProps: ILoginFormProps): void {
    const { isLoading, error, validationErrors } = this.props;

    // Update state when props change
    if (prevProps.isLoading !== isLoading) {
      this.setState({ isLoading: isLoading || false });
    }

    if (prevProps.error !== error) {
      this.setState({ error: error || null });
    }

    if (prevProps.validationErrors !== validationErrors) {
      this.setState({ validationErrors: validationErrors || {} });
    }
  }

  /**
   * Component lifecycle: Unmount
   */
  public componentWillUnmount(): void {
    this.setState({ isMounted: false });
  }

  /**
   * Handles form submission
   * 
   * @param {React.FormEvent} event - Form submission event
   */
  private handleSubmit = async (event: React.FormEvent): Promise<void> => {
    event.preventDefault();

    const { onSubmit } = this.props;
    const { formData } = this.state;

    // Validate form before submission
    const validationErrors = this.validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      this.setState({ validationErrors });
      return;
    }

    this.setState({ isSubmitted: true, isLoading: true, error: null });

    try {
      if (onSubmit) {
        await onSubmit(formData);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Login failed';
      this.setState({ error: errorMessage, isLoading: false });
    } finally {
      if (this.state.isMounted) {
        this.setState({ isLoading: false });
      }
    }
  };

  /**
   * Handles input field changes
   * 
   * @param {React.ChangeEvent<HTMLInputElement>} event - Input change event
   */
  private handleInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = event.target;
    const { onChange } = this.props;

    this.setState(prevState => ({
      formData: {
        ...prevState.formData,
        [name]: value
      },
      validationErrors: {
        ...prevState.validationErrors,
        [name]: undefined // Clear validation error for this field
      }
    }));

    if (onChange) {
      onChange(this.state.formData);
    }
  };

  /**
   * Handles signup button click
   */
  private handleSignupClick = (): void => {
    const { onSignupClick } = this.props;

    if (onSignupClick) {
      onSignupClick();
    }
  };

  /**
   * Validates form data
   * 
   * @param {ILoginFormFormData} formData - Form data to validate
   * @returns {Partial<ILoginFormValidationErrors>} Validation errors
   */
  private validateForm = (formData: ILoginFormFormData): Partial<ILoginFormValidationErrors> => {
    const errors: Partial<ILoginFormValidationErrors> = {};

    // Email validation
    if (!formData.email || formData.email.trim() === '') {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password || formData.password.trim() === '') {
      errors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }

    return errors;
  };

  /**
   * Renders loading state
   * 
   * @returns {ReactNode} Loading component
   */
  private renderLoading = (): ReactNode => {
    const { theme } = this.props;
    const loadingStyles = createLoadingStyles(theme);

    return (
      <div className={loadingStyles}>
        <div>Loading...</div>
      </div>
    );
  };

  /**
   * Renders error state
   * 
   * @returns {ReactNode} Error component
   */
  private renderError = (): ReactNode => {
    const { theme, error } = this.props;

    if (!error) return null;

    const errorStyles = createErrorStyles(theme);

    return (
      <div className={errorStyles}>
        {error}
      </div>
    );
  };

  /**
   * Renders form fields
   * 
   * @returns {ReactNode} Form fields
   */
  private renderFormFields = (): ReactNode => {
    const { theme } = this.props;
    const { formData, validationErrors } = this.state;

    const formContentStyles = createFormContentStyles(theme);
    const inputStyles = createFormInputStyles(theme);
    const validationErrorStyles = createValidationErrorStyles(theme);

    return (
      <div className={formContentStyles}>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={this.handleInputChange}
          placeholder="username or email"
          className={inputStyles}
          aria-label="Email or username"
          aria-invalid={!!validationErrors.email}
          aria-describedby={validationErrors.email ? 'email-error' : undefined}
          disabled={this.state.isLoading}
        />
        {validationErrors.email && (
          <div id="email-error" className={validationErrorStyles}>
            {validationErrors.email}
          </div>
        )}

        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={this.handleInputChange}
          placeholder="password"
          className={inputStyles}
          aria-label="Password"
          aria-invalid={!!validationErrors.password}
          aria-describedby={validationErrors.password ? 'password-error' : undefined}
          disabled={this.state.isLoading}
        />
        {validationErrors.password && (
          <div id="password-error" className={validationErrorStyles}>
            {validationErrors.password}
          </div>
        )}
      </div>
    );
  };

  /**
   * Renders form actions
   * 
   * @returns {ReactNode} Form actions
   */
  private renderFormActions = (): ReactNode => {
    const { theme } = this.props;

    const submitButtonStyles = createSubmitButtonStyles(theme);
    const secondaryTextStyles = createSecondaryTextStyles(theme);
    const secondaryButtonStyles = createSecondaryButtonStyles(theme);

    return (
      <>
        <button
          type="submit"
          className={submitButtonStyles}
          disabled={this.state.isLoading}
          aria-label="Sign in to your account"
        >
          {this.state.isLoading ? 'Signing in...' : 'Sign In'}
        </button>

        <div className={secondaryTextStyles}>
          don't have an account?
        </div>

        <button
          type="button"
          className={secondaryButtonStyles}
          onClick={this.handleSignupClick}
          disabled={this.state.isLoading}
          aria-label="Create a new account"
        >
          Sign Up
        </button>
      </>
    );
  };

  /**
   * Main render method
   * 
   * @returns {ReactNode} Rendered component
   */
  public render(): ReactNode {
    const { theme, className, testId, children } = this.props;

    // Create styles with direct theme access
    const containerStyles = createLoginFormContainerStyles(theme);
    const titleStyles = createLoginFormTitleStyles(theme);

    // Render loading state
    if (this.state.isLoading) {
      return this.renderLoading();
    }

    return (
      <div
        ref={this.containerRef}
        className={cx(containerStyles, className)}
        data-testid={testId}
        role="form"
        aria-labelledby="login-title"
      >
        <h1 id="login-title" className={titleStyles}>
          login
        </h1>

        <form onSubmit={this.handleSubmit} noValidate>
          {this.renderError()}
          {this.renderFormFields()}
          {this.renderFormActions()}
          {children}
        </form>
      </div>
    );
  }
}

export default LoginForm;
