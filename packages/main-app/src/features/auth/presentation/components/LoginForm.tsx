/**
 * Login Form Component - Enterprise Class-Based Implementation
 * 
 * LoginForm component for user authentication with enterprise patterns,
 * proper state management, lifecycle handling, and @emotion/css styling.
 * Uses direct service integration instead of hooks for better testability.
 * 
 * @author QuietSpace Frontend Team
 * @version 2.0.0
 * @since 2025-01-01
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { Input } from '@/shared/ui/components';
import { Container } from '@/shared/ui/components/layout/Container';
import { LoadingSpinner } from '@/shared/ui/components';
import ErrorComponent from '@/shared/errors/ErrorComponent';
import { IBaseComponentProps } from '@/shared/components/base/BaseClassComponent';

/**
 * Authentication credentials interface
 */
interface IAuthCredentials {
    email: string;
    password: string;
}

/**
 * Authentication service interface
 */
interface IAuthService {
    authenticate(credentials: IAuthCredentials): Promise<void>;
    isAuthenticated(): boolean;
    getCurrentUser(): any;
}

/**
 * Props for LoginForm component
 */
interface ILoginFormProps extends IBaseComponentProps {
    /** Theme tokens for styling - REQUIRED for enterprise consistency */
    theme: ThemeTokens;
    /** Authentication service instance */
    authService?: IAuthService;
    /** Additional CSS classes */
    className?: string;
    /** Test ID for testing infrastructure */
    testId?: string;
    /** On successful login callback */
    onLoginSuccess?: (user: any) => void;
    /** On login error callback */
    onLoginError?: (error: Error) => void;
    /** Show signup link */
    showSignupLink?: boolean;
    /** On signup click callback */
    onSignupClick?: () => void;
}

/**
 * State for LoginForm component
 */
interface ILoginFormState {
    /** Form data */
    formData: IAuthCredentials;
    /** Authentication in progress */
    isAuthenticating: boolean;
    /** Authentication error state */
    isError: boolean;
    /** Error message */
    error: string | null;
    /** Field validation errors */
    fieldErrors: {
        email?: string;
        password?: string;
    };
}

/**
 * Creates form container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for form container styling
 */
const createFormContainerStyles = (theme: ThemeTokens): string => css`
  background: ${theme.colors.background.primary};
  border-radius: ${theme.radius.lg};
  padding: ${theme.spacing.xl};
  box-shadow: 0 8px 32px ${theme.colors.shadow.medium};
  border: 1px solid ${theme.colors.border};
  min-width: 320px;
  max-width: 400px;
`;

/**
 * Creates form title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for title styling
 */
const createTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize['2xl']};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.xl};
  text-align: center;
  text-transform: capitalize;
`;

/**
 * Creates form field styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for form field styling
 */
const createFormFieldStyles = (theme: ThemeTokens): string => css`
  margin-bottom: ${theme.spacing.lg};
`;

/**
 * Creates button container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for button container styling
 */
const createButtonContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  margin-top: ${theme.spacing.xl};
`;

/**
 * Creates primary button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isLoading - Whether button is loading
 * @returns {string} CSS string for button styling
 */
const createPrimaryButtonStyles = (theme: ThemeTokens, isLoading: boolean = false): string => css`
  background: ${isLoading ? theme.colors.text.muted : theme.colors.brand?.['500']};
  color: ${theme.colors.text.inverse};
  border: none;
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.md} ${theme.spacing.xl};
  font-size: ${theme.typography.fontSize.md};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: ${isLoading ? 'not-allowed' : 'pointer'};
  transition: all 0.2s ease-in-out;
  width: 100%;

  &:hover:not(:disabled) {
    background: ${theme.colors.brand?.['600']};
    transform: translateY(-1px);
    box-shadow: 0 4px 12px ${theme.colors.shadow.medium};
  }

  &:focus {
    outline: 2px solid ${theme.colors.brand?.['500']};
    outline-offset: 2px;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.7;
  }
`;

/**
 * Creates secondary button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for button styling
 */
const createSecondaryButtonStyles = (theme: ThemeTokens): string => css`
  background: transparent;
  color: ${theme.colors.brand?.['500']};
  border: 1px solid ${theme.colors.brand?.['500']};
  border-radius: ${theme.radius.md};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.sm};
  cursor: pointer;
  transition: all 0.2s ease-in-out;

  &:hover {
    background: ${theme.colors.brand?.['50']};
    transform: translateY(-1px);
  }

  &:focus {
    outline: 2px solid ${theme.colors.brand?.['500']};
    outline-offset: 2px;
  }
`;

/**
 * Creates text styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for text styling
 */
const createTextStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  text-align: center;
  margin-top: ${theme.spacing.md};
`;

/**
 * Creates error message styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for error styling
 */
const createErrorStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.error?.['500']};
  font-size: ${theme.typography.fontSize.sm};
  text-align: center;
  margin-top: ${theme.spacing.md};
  padding: ${theme.spacing.sm};
  background: ${theme.colors.error?.['50']};
  border: 1px solid ${theme.colors.error?.['200']};
  border-radius: ${theme.radius.sm};
`;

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
            fieldErrors: {}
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

        if (!isError || !error) return null;

        return (
            <div className={createErrorStyles(this.props.theme)}>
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

        const formContainerStyles = createFormContainerStyles(theme);
        const titleStyles = createTitleStyles(theme);
        const formFieldStyles = createFormFieldStyles(theme);
        const buttonContainerStyles = createButtonContainerStyles(theme);
        const primaryButtonStyles = createPrimaryButtonStyles(theme, isAuthenticating);
        const secondaryButtonStyles = createSecondaryButtonStyles(theme);
        const textStyles = createTextStyles(theme);

        return (
            <div className={formContainerStyles}>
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
                            <div id="email-error" className={createErrorStyles(theme)}>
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
                            <div id="password-error" className={createErrorStyles(theme)}>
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
