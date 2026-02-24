/**
 * LoginForm Component - Enterprise Class-Based Implementation
 * 
 * LoginForm component for user authentication with enterprise patterns,
 * proper state management, lifecycle handling, and @emotion/css styling.
 * Uses direct service integration instead of hooks for better testability.
 * 
 * Refactored to follow 2025-2026 style standards with:
 * - Composable style functions (base + variants + sizes)
 * - Direct theme access pattern (zero utility function overhead)
 * - Proper directory structure with interfaces/styles separation
 * - Java-style documentation and explicit typing
 * 
 * @author QuietSpace Frontend Team
 * @version 3.0.0
 * @since 2025-01-01
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
    ILoginFormProps,
    ILoginFormState,
    IAuthCredentials,
    IAuthService
} from './interfaces/ILoginForm';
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
} from './styles/LoginForm.styles';

import { Input, Container, LoadingSpinner } from '@quiet-space/ui-library';
import ErrorComponent from '@/shared/errors/ErrorComponent';



/**
 * LoginForm class component with enterprise patterns
 */
class LoginForm extends PureComponent<ILoginFormProps, ILoginFormState> {

    /**
     * Default props for the component
     */
    static defaultProps: Partial<ILoginFormProps> = {
        showSignupLink: true,
        className: '',
        testId: 'login-form'
    };

    /**
     * Constructor with proper initialization
     * @param {ILoginFormProps} props - Component props
     */
    constructor(props: ILoginFormProps) {
        super(props);

        this.state = {
            formData: { email: '', password: '' },
            isAuthenticating: false,
            isError: false,
            error: null,
            fieldErrors: {},
            isSubmitted: false,
            isMounted: false
        };

        // Explicit method binding for enterprise patterns
        this.handleInputChange = this.handleInputChange.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
        this.handleSignupClick = this.handleSignupClick.bind(this);
        this.validateForm = this.validateForm.bind(this);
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
            throw new Error('LoginForm: theme prop is required for enterprise consistency');
        }
    }

    /**
     * Validates form fields
     * @returns {boolean} Whether form is valid
     */
    private validateForm = (): boolean => {
        const { formData } = this.state;
        const fieldErrors: { email?: string; password?: string } = {};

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

        this.setState({ fieldErrors });
        return Object.keys(fieldErrors).length === 0;
    };

    /**
     * Handles input changes with validation
     * @param {React.ChangeEvent<HTMLInputElement>} event - Input change event
     */
    private handleInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
        const { name, value } = event.target;
        const { formData, fieldErrors } = this.state;

        // Update form data
        const newFormData = { ...formData, [name]: value };

        // Clear field error when user starts typing
        const newFieldErrors = { ...fieldErrors };
        if (newFieldErrors[name as keyof typeof newFieldErrors]) {
            delete newFieldErrors[name as keyof typeof newFieldErrors];
        }

        this.setState({
            formData: newFormData,
            fieldErrors: newFieldErrors,
            isError: false,
            error: null
        });
    };

    /**
     * Handles form submission with authentication
     * @param {React.FormEvent} event - Form submit event
     */
    private handleSubmit = async (event: React.FormEvent): Promise<void> => {
        event.preventDefault();

        const { authService, onLoginSuccess, onLoginError } = this.props;
        const { formData } = this.state;

        // Validate form
        if (!this.validateForm()) {
            return;
        }

        try {
            this.setState({ isAuthenticating: true, isError: false, error: null });

            // Authenticate using service or mock
            if (authService) {
                await authService.authenticate(formData);
            } else {
                // Mock authentication for development
                await this.mockAuthentication(formData);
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
     * Renders error message
     * @returns {ReactNode | null} Error component
     */
    private renderError(): ReactNode | null {
        const { error, isError } = this.state;
        const { theme } = this.props;

        if (!isError || !error) return null;

        const errorStyles = errorMessage({ theme });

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
        const { theme } = this.props;
        const { formData, isAuthenticating, fieldErrors } = this.state;

        const containerStyles = createLoginFormStyles({ variant: 'default', size: 'md', theme });
        const titleStyles = title({ theme });
        const formFieldStyles = formField({ theme });
        const buttonContainerStyles = buttonContainer({ theme });
        const primaryButtonStyles = primaryButton({ theme, isLoading: isAuthenticating });
        const secondaryButtonStyles = secondaryButton({ theme });
        const textStyles = secondaryText({ theme });
        const errorStyles = errorMessage({ theme });
        const validationErrorStyles = validationError({ theme });

        return (
            <div className={cx(containerStyles)}>
                <h2 className={titleStyles}>Login</h2>

                <form onSubmit={this.handleSubmit}>
                    <div className={formFieldStyles}>
                        <Input
                            placeholder="Username or email"
                            name="email"
                            value={formData.email}
                            onChange={this.handleInputChange}
                            disabled={isAuthenticating}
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
                            value={formData.password}
                            onChange={this.handleInputChange}
                            disabled={isAuthenticating}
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
                            disabled={isAuthenticating}
                            aria-busy={isAuthenticating}
                        >
                            {isAuthenticating ? 'Signing in...' : 'Sign In'}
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
            </div>
        );
    }

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public render(): ReactNode {
        const { className, testId } = this.props;
        const { isAuthenticating } = this.state;

        // Show loading spinner during authentication
        if (isAuthenticating) {
            return (
                <div className={cx(className)} data-testid={testId}>
                    <LoadingSpinner size="lg" />
                </div>
            );
        }

        return (
            <div className={cx(className)} data-testid={testId}>
                {this.renderForm()}
            </div>
        );
    }
}

export default LoginForm;
