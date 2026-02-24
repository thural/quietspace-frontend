/**
 * LoginContainer Component - Enterprise Business Logic Container
 * 
 * Business logic container for login functionality that orchestrates
 * the pure UI LoginForm component with authentication services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all authentication business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI component
 * - Handles authentication flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  ILoginContainerProps,
  ILoginContainerState,
  IAuthCredentials,
  IFormData,
  IValidationErrors
} from './interfaces/ILoginContainer';
import { createLoginContainerStyles } from './styles/LoginContainer.styles';

import { PureLoginForm } from '@quiet-space/ui-library';

/**
 * LoginContainer class component with enterprise patterns
 * 
 * This component contains ALL business logic for authentication:
 * - Service integration and authentication calls
 * - State management for login flow
 * - Error handling and validation
 * - Mock authentication for development
 */
class LoginContainer extends PureComponent<ILoginContainerProps, ILoginContainerState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<ILoginContainerProps> = {
    showSignupLink: true,
    className: '',
    testId: 'login-container'
  };

  /**
   * Constructor with proper initialization
   * @param {ILoginContainerProps} props - Component props
   */
  constructor(props: ILoginContainerProps) {
    super(props);

    this.state = {
      formData: { email: '', password: '' },
      isAuthenticating: false,
      isError: false,
      error: null,
      validationErrors: {}
    };

    // Explicit method binding for enterprise patterns
    this.handleLoginSubmit = this.handleLoginSubmit.bind(this);
    this.handleInputChange = this.handleInputChange.bind(this);
    this.handleSignupClick = this.handleSignupClick.bind(this);
  }

  /**
   * Component did mount lifecycle
   */
  public override componentDidMount(): void {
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
      throw new Error('LoginContainer: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Handles form submission with authentication
   * @param {IFormData} formData - Form data from pure UI component
   */
  private handleLoginSubmit = async (formData: IFormData): Promise<void> => {
    const { authService, onLoginSuccess, onLoginError } = this.props;

    try {
      this.setState({ isAuthenticating: true, isError: false, error: null });

      // Convert to auth credentials format
      const credentials: IAuthCredentials = {
        email: formData.email,
        password: formData.password
      };

      // Authenticate using service or mock
      if (authService) {
        await authService.authenticate(credentials);
      } else {
        // Mock authentication for development
        await this.mockAuthentication(credentials);
      }

      // Success callback
      if (onLoginSuccess) {
        const user = { email: formData.email, name: 'User Name' }; // Mock user
        onLoginSuccess(user);
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Authentication failed';
      this.setState({
        isAuthenticating: false,
        isError: true,
        error: errorMessage
      });

      // Error callback
      if (onLoginError && error instanceof Error) {
        onLoginError(error);
      }
    }
  };

  /**
   * Handles input changes with state management
   * @param {IFormData} formData - Updated form data
   */
  private handleInputChange = (formData: IFormData): void => {
    this.setState({
      formData: formData,
      isError: false,
      error: null,
      validationErrors: {}
    });

    // Notify parent of change
    if (this.props.onChange) {
      this.props.onChange(formData);
    }
  };

  /**
   * Handles validation errors from pure UI component
   * @param {IValidationErrors} errors - Validation errors
   */
  private handleValidationError = (errors: IValidationErrors): void => {
    this.setState({ validationErrors: errors });
  };

  /**
   * Mock authentication for development
   * @param {IAuthCredentials} credentials - Authentication credentials
   */
  private mockAuthentication = async (credentials: IAuthCredentials): Promise<void> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock validation
    if (credentials.email === 'test@example.com' && credentials.password === 'password') {
      return Promise.resolve();
    }

    throw new Error('Invalid email or password');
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
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public override render(): ReactNode {
    const { theme, className, testId, showSignupLink, onSignupClick, children } = this.props;
    const { isAuthenticating, isError, error, validationErrors } = this.state;

    const containerStyles = createLoginContainerStyles({ theme });

    return (
      <div className={cx(containerStyles, className)} data-testid={testId}>
        <PureLoginForm
          theme={theme}
          isLoading={isAuthenticating}
          isError={isError}
          error={error}
          validationErrors={validationErrors}
          showSignupLink={showSignupLink}
          onSignupClick={onSignupClick}
          onLoginSubmit={this.handleLoginSubmit}
          onInputChange={this.handleInputChange}
          onValidationError={this.handleValidationError}
        >
          {children}
        </PureLoginForm>
      </div>
    );
  }
}

export default LoginContainer;
