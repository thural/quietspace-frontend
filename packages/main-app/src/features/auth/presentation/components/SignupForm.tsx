/**
 * Signup Form Component - Enterprise Class-Based Implementation
 * 
 * SignupForm component for user registration with enterprise patterns,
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
import { FullLoadingOverlay } from '@/shared/ui/components/feedback/FullLoadingOverlay';
import ErrorComponent from '@/shared/errors/ErrorComponent';
import { IBaseComponentProps } from '@/shared/components/base/BaseClassComponent';

/**
 * Registration data interface
 */
interface IRegistrationData {
    username: string;
    firstname: string;
    lastname: string;
    email: string;
    password: string;
    confirmPassword: string;
}

/**
 * Authentication service interface
 */
interface IAuthService {
    register(userData: IRegistrationData): Promise<void>;
    isAuthenticated(): boolean;
    getCurrentUser(): any;
}

/**
 * Props for SignupForm component
 */
interface ISignupFormProps extends IBaseComponentProps {
    /** Theme tokens for styling - REQUIRED for enterprise consistency */
    theme: ThemeTokens;
    /** Authentication service instance */
    authService?: IAuthService;
    /** Additional CSS classes */
    className?: string;
    /** Test ID for testing infrastructure */
    testId?: string;
    /** On successful registration callback */
    onSignupSuccess?: (user: any) => void;
    /** On registration error callback */
    onSignupError?: (error: Error) => void;
    /** Show login link */
    showLoginLink?: boolean;
    /** On login click callback */
    onLoginClick?: () => void;
}

/**
 * State for SignupForm component
 */
interface ISignupFormState {
    /** Registration in progress */
    isLoading: boolean;
    /** Registration error state */
    isError: boolean;
    /** Error message */
    error: string | null;
    /** Form data */
    formData: IRegistrationData;
    /** Field validation errors */
    fieldErrors: {
        username?: string;
        firstname?: string;
        lastname?: string;
        email?: string;
        password?: string;
        confirmPassword?: string;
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
  min-width: 380px;
  max-width: 450px;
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
  margin-bottom: ${theme.spacing.md};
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
 * SignupForm class component with enterprise patterns
 */
class SignupForm extends PureComponent<ISignupFormProps, ISignupFormState> {

    /**
     * Default props for the component
     */
    static defaultProps: Partial<ISignupFormProps> = {
        showLoginLink: true,
        className: '',
        testId: 'signup-form'
    };

    /**
     * Constructor with proper initialization
     * @param {ISignupFormProps} props - Component props
     */
    constructor(props: ISignupFormProps) {
        super(props);

        this.state = {
            isLoading: false,
            isError: false,
            error: null,
            formData: {
                username: '',
                firstname: '',
                lastname: '',
                email: '',
                password: '',
                confirmPassword: ''
            },
            fieldErrors: {}
        };

        // Explicit method binding for enterprise patterns
        this.handleInputChange = this.handleInputChange.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
        this.handleLoginClick = this.handleLoginClick.bind(this);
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
            throw new Error('SignupForm: theme prop is required for enterprise consistency');
        }
    }

    /**
     * Validates form fields
     * @returns {boolean} Whether form is valid
     */
    private validateForm = (): boolean => {
        const { formData } = this.state;
        const fieldErrors: {
            username?: string;
            firstname?: string;
            lastname?: string;
            email?: string;
            password?: string;
            confirmPassword?: string;
        } = {};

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
     * Handles form submission with registration
     * @param {React.FormEvent} event - Form submit event
     */
    private handleSubmit = async (event: React.FormEvent): Promise<void> => {
        event.preventDefault();

        const { authService, onSignupSuccess, onSignupError } = this.props;
        const { formData } = this.state;

        // Validate form
        if (!this.validateForm()) {
            return;
        }

        try {
            this.setState({ isLoading: true, isError: false, error: null });

            // Register using service or mock
            if (authService) {
                await authService.register(formData);
            } else {
                // Mock registration for development
                await this.mockRegistration(formData);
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
        const { formData, isLoading, fieldErrors } = this.state;

        const formContainerStyles = createFormContainerStyles(theme);
        const titleStyles = createTitleStyles(theme);
        const formFieldStyles = createFormFieldStyles(theme);
        const buttonContainerStyles = createButtonContainerStyles(theme);
        const primaryButtonStyles = createPrimaryButtonStyles(theme, isLoading);
        const secondaryButtonStyles = createSecondaryButtonStyles(theme);
        const textStyles = createTextStyles(theme);

        return (
            <div className={formContainerStyles}>
                <h2 className={titleStyles}>Signup</h2>

                <form onSubmit={this.handleSubmit}>
                    <div className={formFieldStyles}>
                        <Input
                            placeholder="Username"
                            name="username"
                            value={formData.username}
                            onChange={this.handleInputChange}
                            disabled={isLoading}
                            aria-label="Username"
                            aria-invalid={!!fieldErrors.username}
                            aria-describedby={fieldErrors.username ? 'username-error' : undefined}
                        />
                        {fieldErrors.username && (
                            <div id="username-error" className={createErrorStyles(theme)}>
                                {fieldErrors.username}
                            </div>
                        )}
                    </div>

                    <div className={formFieldStyles}>
                        <Input
                            placeholder="First name"
                            name="firstname"
                            value={formData.firstname}
                            onChange={this.handleInputChange}
                            disabled={isLoading}
                            aria-label="First name"
                            aria-invalid={!!fieldErrors.firstname}
                            aria-describedby={fieldErrors.firstname ? 'firstname-error' : undefined}
                        />
                        {fieldErrors.firstname && (
                            <div id="firstname-error" className={createErrorStyles(theme)}>
                                {fieldErrors.firstname}
                            </div>
                        )}
                    </div>

                    <div className={formFieldStyles}>
                        <Input
                            placeholder="Last name"
                            name="lastname"
                            value={formData.lastname}
                            onChange={this.handleInputChange}
                            disabled={isLoading}
                            aria-label="Last name"
                            aria-invalid={!!fieldErrors.lastname}
                            aria-describedby={fieldErrors.lastname ? 'lastname-error' : undefined}
                        />
                        {fieldErrors.lastname && (
                            <div id="lastname-error" className={createErrorStyles(theme)}>
                                {fieldErrors.lastname}
                            </div>
                        )}
                    </div>

                    <div className={formFieldStyles}>
                        <Input
                            placeholder="Email"
                            name="email"
                            value={formData.email}
                            onChange={this.handleInputChange}
                            disabled={isLoading}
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
                            disabled={isLoading}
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

                    <div className={formFieldStyles}>
                        <Input
                            type="password"
                            placeholder="Confirm password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={this.handleInputChange}
                            disabled={isLoading}
                            aria-label="Confirm password"
                            aria-invalid={!!fieldErrors.confirmPassword}
                            aria-describedby={fieldErrors.confirmPassword ? 'confirmPassword-error' : undefined}
                        />
                        {fieldErrors.confirmPassword && (
                            <div id="confirmPassword-error" className={createErrorStyles(theme)}>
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
                            Login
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
        const { isLoading } = this.state;

        // Show loading overlay during registration
        if (isLoading) {
            return (
                <div className={cx(className)} data-testid={testId}>
                    <FullLoadingOverlay />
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

export default SignupForm;