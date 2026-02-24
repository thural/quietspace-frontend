/**
 * SignupContainer Component - Enterprise Business Logic Container
 * 
 * Business logic container for signup functionality that orchestrates
 * the pure UI SignupForm component with registration services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all registration business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI component
 * - Handles registration flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  ISignupContainerProps,
  ISignupContainerState,
  IRegistrationData,
  IAuthService,
  IFormData,
  IValidationErrors
} from './interfaces/ISignupContainer';
import { createSignupContainerStyles } from './styles/SignupContainer.styles';

import { PureSignupForm } from '@quiet-space/ui-library';

/**
 * SignupContainer class component with enterprise patterns
 * 
 * This component contains ALL business logic for registration:
 * - Service integration and registration calls
 * - State management for signup flow
 * - Error handling and validation
 * - Mock registration for development
 */
class SignupContainer extends PureComponent<ISignupContainerProps, ISignupContainerState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<ISignupContainerProps> = {
    showLoginLink: true,
    className: '',
    testId: 'signup-container'
  };

  /**
   * Constructor with proper initialization
   * @param {ISignupContainerProps} props - Component props
   */
  constructor(props: ISignupContainerProps) {
    super(props);

    this.state = {
      formData: {
        username: props.initialData?.username || '',
        firstname: props.initialData?.firstname || '',
        lastname: props.initialData?.lastname || '',
        email: props.initialData?.email || '',
        password: props.initialData?.password || '',
        confirmPassword: props.initialData?.confirmPassword || ''
      },
      isLoading: false,
      isError: false,
      error: null,
      validationErrors: {}
    };

    // Explicit method binding for enterprise patterns
    this.handleSignupSubmit = this.handleSignupSubmit.bind(this);
    this.handleInputChange = this.handleInputChange.bind(this);
    this.handleLoginClick = this.handleLoginClick.bind(this);
  }

  /**
   * Component did mount lifecycle
   */
  public override componentDidMount(): void {
    // Validate props
    this.validateProps();
  }

  /**
   * Component did update lifecycle
   */
  public override componentDidUpdate(prevProps: ISignupContainerProps): void {
    // Handle prop changes
    if (prevProps.isLoading !== this.props.isLoading) {
      this.setState({ isLoading: this.props.isLoading || false });
    }

    if (prevProps.error !== this.props.error) {
      this.setState({
        error: this.props.error || null,
        isError: !!this.props.error
      });
    }

    if (prevProps.validationErrors !== this.props.validationErrors) {
      this.setState({ validationErrors: this.props.validationErrors || {} });
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('SignupContainer: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Handles form submission with registration
   * @param {IFormData} formData - Form data from pure UI component
   */
  private handleSignupSubmit = async (formData: IFormData): Promise<void> => {
    const { authService, onSignupSuccess, onSignupError, onSubmit } = this.props;

    // Mark as submitted
    this.setState({ isLoading: true, isError: false, error: null });

    try {
      // Call custom submit handler if provided
      if (onSubmit) {
        await onSubmit(formData);
      } else {
        // Convert to registration data format
        const registrationData: IRegistrationData = {
          username: formData.username,
          firstname: formData.firstname,
          lastname: formData.lastname,
          email: formData.email,
          password: formData.password,
          confirmPassword: formData.confirmPassword
        };

        // Register using service or mock
        if (authService) {
          await authService.register(registrationData);
        } else {
          // Mock registration for development
          await this.mockRegistration(registrationData);
        }
      }

      // Success callback
      if (onSignupSuccess) {
        const user = {
          username: formData.username,
          email: formData.email,
          name: `${formData.firstname} ${formData.lastname}`
        };
        onSignupSuccess(user);
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Registration failed';
      this.setState({
        isLoading: false,
        isError: true,
        error: errorMessage
      });

      // Error callback
      if (onSignupError && error instanceof Error) {
        onSignupError(error);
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
   * Mock registration for development
   * @param {IRegistrationData} userData - Registration data
   */
  private mockRegistration = async (userData: IRegistrationData): Promise<void> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock validation
    if (userData.email === 'test@example.com') {
      throw new Error('Email already exists');
    }

    if (userData.username === 'testuser') {
      throw new Error('Username already exists');
    }

    return Promise.resolve();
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
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public override render(): ReactNode {
    const { theme, className, testId, showLoginLink, onLoginClick, children } = this.props;
    const { formData, isLoading, isError, error, validationErrors } = this.state;

    const containerStyles = createSignupContainerStyles({ theme });

    return (
      <div className={cx(containerStyles, className)} data-testid={testId}>
        <PureSignupForm
          theme={theme}
          isLoading={isLoading}
          isError={isError}
          error={error}
          validationErrors={validationErrors}
          showLoginLink={showLoginLink}
          onLoginClick={onLoginClick}
          onSignupSubmit={this.handleSignupSubmit}
          onInputChange={this.handleInputChange}
          onValidationError={this.handleValidationError}
        >
          {children}
        </PureSignupForm>
      </div>
    );
  }
}

export default SignupContainer;
