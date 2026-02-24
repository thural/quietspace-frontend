import React from 'react';
import { cx } from '@emotion/css';
import { BaseClassComponent } from "../../base/BaseClassComponent";
import { Input, Button } from "../../interactive";
import { Text, Title } from "../../typography";
import {
    createSignupFormContainerStyles,
    createSignupFormTitleStyles,
    createSignupFormStyles,
    createFormInputsStyles,
    createLoginSectionStyles,
    createLoginTextStyles
} from "./styles/SignupForm.styles";
import { ISignupFormProps, ISignupFormData, ISignupFormState } from "./interfaces/ISignupForm";

/**
 * SignupForm Component
 * 
 * Enterprise-grade signup form component with class-based architecture,
 * theme integration, and SOLID principles.
 * 
 * @example
 * ```tsx
 * <SignupForm 
 *   onSubmit={handleSubmit}
 *   onLoginClick={handleLogin}
 *   theme={theme}
 * />
 * ```
 */
export class SignupForm extends BaseClassComponent<ISignupFormProps, ISignupFormState> {
    private inputRefs: {
        username: React.RefObject<HTMLInputElement>;
        firstname: React.RefObject<HTMLInputElement>;
        lastname: React.RefObject<HTMLInputElement>;
        email: React.RefObject<HTMLInputElement>;
        password: React.RefObject<HTMLInputElement>;
        confirmPassword: React.RefObject<HTMLInputElement>;
    };

    constructor(props: ISignupFormProps) {
        super(props);
        this.inputRefs = {
            username: React.createRef(),
            firstname: React.createRef(),
            lastname: React.createRef(),
            email: React.createRef(),
            password: React.createRef(),
            confirmPassword: React.createRef()
        };
    }

    protected override getInitialState(): Partial<ISignupFormState> {
        return {
            mounted: false,
            formData: {
                username: '',
                firstname: '',
                lastname: '',
                email: '',
                password: '',
                confirmPassword: ''
            },
            isLoading: false,
            isError: false,
            error: null,
            fieldErrors: {}
        };
    }

    protected override onMount(): void {
        super.onMount();
        this.safeSetState({ mounted: true });
    }

    /**
     * Handle input change
     */
    private handleInputChange = (field: keyof ISignupFormData) => (value: string): void => {
        this.safeSetState(prev => ({
            formData: {
                ...prev.formData,
                [field]: value
            }
        }));
    };

    /**
     * Validate form data
     */
    private validateForm = (): boolean => {
        const { formData } = this.state;
        const errors: Record<string, string> = {};

        // Username validation
        if (!formData.username.trim()) {
            errors.username = 'Username is required';
        }

        // Email validation
        if (!formData.email.trim()) {
            errors.email = 'Email is required';
        } else if (!this.isValidEmail(formData.email)) {
            errors.email = 'Please enter a valid email';
        }

        // Password validation
        if (!formData.password) {
            errors.password = 'Password is required';
        } else if (formData.password.length < 8) {
            errors.password = 'Password must be at least 8 characters';
        }

        // Confirm password validation
        if (!formData.confirmPassword) {
            errors.confirmPassword = 'Please confirm your password';
        } else if (formData.password !== formData.confirmPassword) {
            errors.confirmPassword = 'Passwords do not match';
        }

        this.safeSetState({ fieldErrors: errors });
        return Object.keys(errors).length === 0;
    };

    /**
     * Validate email format
     */
    private isValidEmail = (email: string): boolean => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    /**
     * Handle form submission
     */
    private handleSubmit = async (): Promise<void> => {
        const { onSubmit } = this.props;
        const { formData, isLoading } = this.state;

        if (isLoading) {
            return;
        }

        if (!this.validateForm()) {
            return;
        }

        this.safeSetState({ isLoading: true, isError: false, error: null });

        try {
            await onSubmit?.(formData);
            this.safeSetState({ isLoading: false });
        } catch (error) {
            this.safeSetState({
                isLoading: false,
                isError: true,
                error: error instanceof Error ? error.message : 'An error occurred'
            });
        }
    };

    /**
     * Handle login click
     */
    private handleLoginClick = (): void => {
        const { onLoginClick } = this.props;
        onLoginClick?.();
    };

    protected override renderContent(): React.ReactNode {
        const {
            title = 'Create Account',
            submitText = 'Sign Up',
            loginText = "Already have an account?",
            showLoginLink = true,
            onLoginClick,
            onSubmit,
            className,
            theme
        } = this.props;

        const {
            formData,
            isLoading,
            isError,
            error,
            fieldErrors
        } = this.state;

        if (isError && error) {
            return (
                <div className={cx(createSignupFormContainerStyles(theme), className)}>
                    <Title variant="h2" className={createSignupFormTitleStyles(theme)}>
                        {error}
                    </Title>
                </div>
            );
        }

        return (
            <div className={cx(createSignupFormContainerStyles(theme), className)}>
                <Title variant="h2" className={createSignupFormTitleStyles(theme)}>
                    {title}
                </Title>

                <div className={createSignupFormStyles(theme)}>
                    <div className={createFormInputsStyles(theme)}>
                        <Input
                            type="text"
                            placeholder="Username"
                            value={formData.username}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => this.handleInputChange('username')(e.target.value)}
                            error={!!fieldErrors.username}
                            disabled={isLoading}
                            testId="signup-username-input"
                            theme={theme}
                        />
                        {fieldErrors.username && (
                            <Text size="sm" color="danger" theme={theme}>
                                {fieldErrors.username}
                            </Text>
                        )}

                        <div style={{ display: 'flex', gap: theme.spacing.sm }}>
                            <Input
                                type="text"
                                placeholder="First name"
                                value={formData.firstname}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => this.handleInputChange('firstname')(e.target.value)}
                                error={!!fieldErrors.firstname}
                                disabled={isLoading}
                                testId="signup-firstname-input"
                                theme={theme}
                                style={{ flex: 1 }}
                            />
                            <Input
                                type="text"
                                placeholder="Last name"
                                value={formData.lastname}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => this.handleInputChange('lastname')(e.target.value)}
                                error={!!fieldErrors.lastname}
                                disabled={isLoading}
                                testId="signup-lastname-input"
                                theme={theme}
                                style={{ flex: 1 }}
                            />
                        </div>
                        {fieldErrors.firstname && (
                            <Text size="sm" color="danger" theme={theme}>
                                {fieldErrors.firstname}
                            </Text>
                        )}
                        {fieldErrors.lastname && (
                            <Text size="sm" color="danger" theme={theme}>
                                {fieldErrors.lastname}
                            </Text>
                        )}

                        <Input
                            type="email"
                            placeholder="Email address"
                            value={formData.email}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => this.handleInputChange('email')(e.target.value)}
                            error={!!fieldErrors.email}
                            disabled={isLoading}
                            testId="signup-email-input"
                            theme={theme}
                        />
                        {fieldErrors.email && (
                            <Text size="sm" color="danger" theme={theme}>
                                {fieldErrors.email}
                            </Text>
                        )}

                        <Input
                            type="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => this.handleInputChange('password')(e.target.value)}
                            error={!!fieldErrors.password}
                            disabled={isLoading}
                            testId="signup-password-input"
                            theme={theme}
                        />
                        {fieldErrors.password && (
                            <Text size="sm" color="danger" theme={theme}>
                                {fieldErrors.password}
                            </Text>
                        )}

                        <Input
                            type="password"
                            placeholder="Confirm password"
                            value={formData.confirmPassword}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => this.handleInputChange('confirmPassword')(e.target.value)}
                            error={!!fieldErrors.confirmPassword}
                            disabled={isLoading}
                            testId="signup-confirm-password-input"
                            theme={theme}
                        />
                        {fieldErrors.confirmPassword && (
                            <Text size="sm" color="danger" theme={theme}>
                                {fieldErrors.confirmPassword}
                            </Text>
                        )}
                    </div>

                    <Button
                        onClick={this.handleSubmit}
                        disabled={isLoading}
                        testId="signup-submit-button"
                        theme={theme}
                    >
                        {isLoading ? 'Creating Account...' : submitText}
                    </Button>
                </div>

                {showLoginLink && (
                    <div className={createLoginSectionStyles(theme)}>
                        <Text size="md" className={createLoginTextStyles(theme)} theme={theme}>
                            {loginText}
                        </Text>
                        <Button
                            onClick={this.handleLoginClick}
                            disabled={isLoading}
                            variant="secondary"
                            testId="login-link-button"
                            theme={theme}
                        >
                            Sign In
                        </Button>
                    </div>
                )}
            </div>
        );
    }
}

export default SignupForm;