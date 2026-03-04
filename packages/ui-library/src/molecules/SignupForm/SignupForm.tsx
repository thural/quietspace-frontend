/**
 * SignupForm Component
 * 
 * Enterprise-grade signup form component with class-based architecture,
 * @emotion/css styling, and comprehensive theme integration.
 * 
 * @author QuietSpace Team
 * @version 1.0
 * @since 2026-02-20
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';

import type { ISignupFormProps, ISignupFormState, ISignupFormFormData, ISignupFormValidationErrors } from './interfaces/ISignupForm';
import {
  createSignupFormContainerStyles,
  createSignupFormTitleStyles,
  createFormContentStyles,
  createFormInputStyles,
  createSubmitButtonStyles,
  createSecondaryTextStyles,
  createSecondaryButtonStyles,
  createErrorStyles,
  createLoadingStyles,
  createValidationErrorStyles
} from './styles/SignupForm.styles';

/**
 * SignupForm component for user registration.
 * 
 * Enterprise class-based component following SOLID principles with:
 * - Single responsibility for signup functionality
 * - Comprehensive theme integration with direct token access
 * - Proper error handling and validation
 * - Accessibility compliance with ARIA labels
 * - Performance optimization with PureComponent
 */
class SignupForm extends PureComponent<ISignupFormProps, ISignupFormState> {

  // Static properties for enterprise patterns
  static defaultProps: Partial<ISignupFormProps> = {
    isLoading: false,
    error: null,
    initialData: {},
    validationErrors: {}
  };

  // Private properties with explicit types
  private readonly containerRef = React.createRef<HTMLDivElement>();

  constructor(props: ISignupFormProps) {
    super(props);
    
    // Initialize state with explicit typing
    this.state = {
      formData: {
        username: props.initialData?.username || '',
        firstname: props.initialData?.firstname || '',
        lastname: props.initialData?.lastname || '',
        email: props.initialData?.email || '',
        password: props.initialData?.password || '',
        confirmPassword: props.initialData?.confirmPassword || ''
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
    this.handleLoginClick = this.handleLoginClick.bind(this);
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
  public componentDidUpdate(prevProps: ISignupFormProps): void {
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
      const errorMessage = error instanceof Error ? error.message : 'Signup failed';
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
   * Handles login button click
   */
  private handleLoginClick = (): void => {
    const { onLoginClick } = this.props;
    
    if (onLoginClick) {
      onLoginClick();
    }
  };

  /**
   * Validates form data
   * 
   * @param {ISignupFormFormData} formData - Form data to validate
   * @returns {Partial<ISignupFormValidationErrors>} Validation errors
   */
  private validateForm = (formData: ISignupFormFormData): Partial<ISignupFormValidationErrors> => {
    const errors: Partial<ISignupFormValidationErrors> = {};
    
    // Username validation
    if (!formData.username || formData.username.trim() === '') {
      errors.username = 'Username is required';
    } else if (formData.username.length < 3) {
      errors.username = 'Username must be at least 3 characters';
    } else if (!/^[a-zA-Z0-9_]+$/.test(formData.username)) {
      errors.username = 'Username can only contain letters, numbers, and underscores';
    }
    
    // First name validation
    if (!formData.firstname || formData.firstname.trim() === '') {
      errors.firstname = 'First name is required';
    } else if (formData.firstname.length < 2) {
      errors.firstname = 'First name must be at least 2 characters';
    }
    
    // Last name validation
    if (!formData.lastname || formData.lastname.trim() === '') {
      errors.lastname = 'Last name is required';
    } else if (formData.lastname.length < 2) {
      errors.lastname = 'Last name must be at least 2 characters';
    }
    
    // Email validation
    if (!formData.email || formData.email.trim() === '') {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    // Password validation
    if (!formData.password || formData.password.trim() === '') {
      errors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      errors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      errors.password = 'Password must contain at least one uppercase letter, one lowercase letter, and one number';
    }
    
    // Confirm password validation
    if (!formData.confirmPassword || formData.confirmPassword.trim() === '') {
      errors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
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
        <div>Creating account...</div>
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
          type="text"
          name="username"
          value={formData.username}
          onChange={this.handleInputChange}
          placeholder="username"
          className={inputStyles}
          aria-label="Username"
          aria-invalid={!!validationErrors.username}
          aria-describedby={validationErrors.username ? 'username-error' : undefined}
          disabled={this.state.isLoading}
        />
        {validationErrors.username && (
          <div id="username-error" className={validationErrorStyles}>
            {validationErrors.username}
          </div>
        )}
        
        <input
          type="text"
          name="firstname"
          value={formData.firstname}
          onChange={this.handleInputChange}
          placeholder="first name"
          className={inputStyles}
          aria-label="First name"
          aria-invalid={!!validationErrors.firstname}
          aria-describedby={validationErrors.firstname ? 'firstname-error' : undefined}
          disabled={this.state.isLoading}
        />
        {validationErrors.firstname && (
          <div id="firstname-error" className={validationErrorStyles}>
            {validationErrors.firstname}
          </div>
        )}
        
        <input
          type="text"
          name="lastname"
          value={formData.lastname}
          onChange={this.handleInputChange}
          placeholder="last name"
          className={inputStyles}
          aria-label="Last name"
          aria-invalid={!!validationErrors.lastname}
          aria-describedby={validationErrors.lastname ? 'lastname-error' : undefined}
          disabled={this.state.isLoading}
        />
        {validationErrors.lastname && (
          <div id="lastname-error" className={validationErrorStyles}>
            {validationErrors.lastname}
          </div>
        )}
        
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={this.handleInputChange}
          placeholder="email"
          className={inputStyles}
          aria-label="Email address"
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
        
        <input
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={this.handleInputChange}
          placeholder="confirm password"
          className={inputStyles}
          aria-label="Confirm password"
          aria-invalid={!!validationErrors.confirmPassword}
          aria-describedby={validationErrors.confirmPassword ? 'confirm-password-error' : undefined}
          disabled={this.state.isLoading}
        />
        {validationErrors.confirmPassword && (
          <div id="confirm-password-error" className={validationErrorStyles}>
            {validationErrors.confirmPassword}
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
          aria-label="Create your account"
        >
          {this.state.isLoading ? 'Creating account...' : 'Sign Up'}
        </button>
        
        <div className={secondaryTextStyles}>
          already have an account?
        </div>
        
        <button
          type="button"
          className={secondaryButtonStyles}
          onClick={this.handleLoginClick}
          disabled={this.state.isLoading}
          aria-label="Sign in to your existing account"
        >
          Login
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
    const containerStyles = createSignupFormContainerStyles(theme);
    const titleStyles = createSignupFormTitleStyles(theme);
    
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
        aria-labelledby="signup-title"
      >
        <h1 id="signup-title" className={titleStyles}>
          signup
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

export default SignupForm;
