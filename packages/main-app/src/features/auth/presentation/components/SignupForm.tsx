/**
 * Signup Form Component - Enterprise Class-Based Implementation
 * 
 * SignupForm component for user registration with enterprise patterns,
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
 * @since 2026-02-24
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
    ISignupFormProps,
    ISignupFormState,
    IRegistrationData,
    IAuthService
} from './interfaces/ISignupForm';
import {
    createSignupFormStyles,
    title,
    formField,
    buttonContainer,
    primaryButton,
    secondaryButton,
    secondaryText,
    errorMessage,
    validationError,
    createButtonStyles,
    createTextStyles
} from './styles/SignupForm.styles';

import { Input } from '@/shared/ui/components';
import { Container } from '@/shared/ui/components/layout/Container';
import { FullLoadingOverlay } from '@/shared/ui/components/feedback/FullLoadingOverlay';
import ErrorComponent from '@/shared/errors/ErrorComponent';

/**
 * SignupForm class component with enterprise patterns
 */
class SignupForm extends PureComponent<ISignupFormProps, ISignupFormState> {

    /**
     * Static properties for enterprise patterns
     */
    static defaultProps: Partial<ISignupFormProps> = {
        showLoginLink: true,
        className: '',
        testId: 'signup-form'
    };

    /**
     * Private properties with explicit types
     */
    private readonly containerRef = React.createRef<HTMLDivElement>();

    /**
     * Constructor with proper initialization
     * @param {ISignupFormProps} props - Component props
     */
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
            isError: false,
            error: null,
            fieldErrors: {},
            isSubmitted: false,
            isMounted: false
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
        this.setState({ isMounted: true });
        // Validate props
        this.validateProps();
    }

    /**
     * Component will unmount lifecycle
     */
    public componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Component did update lifecycle
     */
    public componentDidUpdate(prevProps: ISignupFormProps): void {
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
            this.setState({ fieldErrors: this.props.validationErrors || {} });
        }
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

        // Notify parent of change
        if (this.props.onChange) {
            this.props.onChange(newFormData);
        }
    };

    /**
     * Handles form submission with registration
     * @param {React.FormEvent} event - Form submit event
     */
    private handleSubmit = async (event: React.FormEvent): Promise<void> => {
        event.preventDefault();

        const { authService, onSignupSuccess, onSignupError, onSubmit } = this.props;
        const { formData } = this.state;

        // Mark as submitted
        this.setState({ isSubmitted: true });

        // Validate form
        if (!this.validateForm()) {
            return;
        }

        try {
            this.setState({ isLoading: true, isError: false, error: null });

            // Call custom submit handler if provided
            if (onSubmit) {
                await onSubmit(formData);
            } else {
                // Register using service or mock
                if (authService) {
                    await authService.register(formData);
                } else {
                    // Mock registration for development
                    await this.mockRegistration(formData);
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

        const errorStyles = createTextStyles({ variant: 'error', theme: this.props.theme });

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
        const { formData, isLoading, fieldErrors } = this.state;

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
                            value={formData.username}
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
                            value={formData.firstname}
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
                            value={formData.lastname}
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
                            value={formData.email}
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
                            value={formData.password}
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
                            value={formData.confirmPassword}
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
            <div
                className={cx(className)}
                data-testid={testId}
                ref={this.containerRef}
            >
                {this.renderForm()}
            </div>
        );
    }
}

export default SignupForm;