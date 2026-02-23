import React from 'react';
import { cx } from '@emotion/css';
import { BaseClassComponent } from "../../base/BaseClassComponent";
import { Text, Title, Input, Button } from "../../interactive";
import {
    createSignupFormContainerStyles,
    createSignupFormTitleStyles,
    createSignupFormStyles,
    createFormInputsStyles,
    createLoginSectionStyles,
    createLoginTextStyles
} from "./styles/SignupForm.styles";
import { ISignupFormProps, ISignupFormData, ISignupFormState } from "./interfaces/ISignupForm";
import type { ThemeTokens } from '@quiet-space/core-theming';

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

        margin - top: ${ getSpacing(theme, 'xs') };
        `;

    if (isError && error) {
        return (
            <div className={createSignupFormContainerStyles(theme)}>
                <div style={{ color: getColor(theme, 'danger'), textAlign: 'center' }}>
                    {error}
                </div>
            </div>
        );
    }

    return (
        <div className={createSignupFormContainerStyles(theme)}>
            <h2 className={createSignupFormTitleStyles(theme)}>{title}</h2>

            <div className={createSignupFormStyles(theme)}>
                <div className={createFormInputsStyles(theme)}>
                    <input
                        type="text"
                        placeholder="Username"
                        value={formData.username}
                        onChange={handleFieldChange('username')}
                        className={inputStyles}
                        disabled={isLoading}
                        data-testid="signup-username-input"
                    />
                    {fieldErrors.username && (
                        <div className={errorStyles}>{fieldErrors.username}</div>
                    )}

                    <div style={{ display: 'flex', gap: getSpacing(theme, 'sm') }}>
                        <input
                            type="text"
                            placeholder="First name"
                            value={formData.firstname}
                            onChange={handleFieldChange('firstname')}
                            className={inputStyles}
                            disabled={isLoading}
                            data-testid="signup-firstname-input"
                            style={{ flex: 1 }}
                        />
                        <input
                            type="text"
                            placeholder="Last name"
                            value={formData.lastname}
                            onChange={handleFieldChange('lastname')}
                            className={inputStyles}
                            disabled={isLoading}
                            data-testid="signup-lastname-input"
                            style={{ flex: 1 }}
                        />
                    </div>
                    {fieldErrors.firstname && (
                        <div className={errorStyles}>{fieldErrors.firstname}</div>
                    )}
                    {fieldErrors.lastname && (
                        <div className={errorStyles}>{fieldErrors.lastname}</div>
                    )}

                    <input
                        type="email"
                        placeholder="Email address"
                        value={formData.email}
                        onChange={handleFieldChange('email')}
                        className={inputStyles}
                        disabled={isLoading}
                        data-testid="signup-email-input"
                    />
                    {fieldErrors.email && (
                        <div className={errorStyles}>{fieldErrors.email}</div>
                    )}

                    <input
                        type="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleFieldChange('password')}
                        className={inputStyles}
                        disabled={isLoading}
                        data-testid="signup-password-input"
                    />
                    {fieldErrors.password && (
                        <div className={errorStyles}>{fieldErrors.password}</div>
                    )}

                    <input
                        type="password"
                        placeholder="Confirm password"
                        value={formData.confirmPassword}
                        onChange={handleFieldChange('confirmPassword')}
                        className={inputStyles}
                        disabled={isLoading}
                        data-testid="signup-confirm-password-input"
                    />
                    {fieldErrors.confirmPassword && (
                        <div className={errorStyles}>{fieldErrors.confirmPassword}</div>
                    )}
                </div>

                <button
                    onClick={handleSubmit}
                    disabled={isLoading}
                    className={buttonStyles}
                    data-testid="signup-submit-button"
                >
                    {isLoading ? 'Creating Account...' : submitText}
                </button>
            </div>

            {showLoginLink && (
                <div className={createLoginSectionStyles(theme)}>
                    <span className={createLoginTextStyles(theme)}>{loginText}</span>
                    <button
                        onClick={onLoginClick}
                        disabled={isLoading}
                        className={outlineButtonStyles}
                        data-testid="login-link-button"
                    >
                        Sign In
                    </button>
                </div>
            )}
        </div>
    );
};

export default SignupForm;