import React from 'react';
import { cx } from '@emotion/css';
import { BaseClassComponent } from "../../base/BaseClassComponent";
import { Text, Title } from "../../typography";
import { Input, Button } from "../../interactive";
import ErrorComponent from "../../shared/errors/ErrorComponent";
import withErrorBoundary from "../../shared/hoc/withErrorBoundary";
import {
    createLoginFormContainerStyles,
    createLoginFormTitleStyles,
    createLoginFormStyles,
    createFormInputsStyles,
    createSignupSectionStyles,
    createSignupTextStyles
} from "./styles/LoginForm.styles";
import { ILoginFormProps, ILoginFormData, ILoginFormState } from "./interfaces/ILoginForm";

/**
 * LoginForm component for user authentication.
 * Uses class-based component following enterprise patterns with proper state management
 * and lifecycle handling.
 */
class LoginForm extends BaseClassComponent<ILoginFormProps, ILoginFormState> {
    private emailInputRef = React.createRef<HTMLInputElement>();
    private passwordInputRef = React.createRef<HTMLInputElement>();

    protected override getInitialState(): Partial<ILoginFormState> {
        return {
            formData: {
                email: '',
                password: ''
            },
            isAuthenticating: false,
            isError: false,
            error: null,
            isValid: true,
            fieldErrors: {},
            hookData: null,
            hookError: null,
            mounted: false
        };
    }

    protected override onMount(): void {
        super.onMount();
        this.safeSetState({ mounted: true });
    }

    private validateForm = (): boolean => {
        const { formData } = this.state;
        const fieldErrors: Record<string, string> = {};

        if (!formData.email) {
            fieldErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            fieldErrors.email = 'Invalid email format';
        }

        if (!formData.password) {
            fieldErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            fieldErrors.password = 'Password must be at least 6 characters';
        }

        this.safeSetState({ fieldErrors });
        return Object.keys(fieldErrors).length === 0;
    };

    private handleInputChange = (field: keyof ILoginFormData, value: string): void => {
        const { formData } = this.state;
        const newFormData = { ...formData, [field]: value };

        this.safeSetState({
            formData: newFormData,
            isError: false,
            error: null
        });
    };

    private handleSubmit = async (): Promise<void> => {
        if (!this.validateForm()) {
            return;
        }

        const { formData } = this.state;
        const { onSubmit } = this.props;

        this.safeSetState({ isAuthenticating: true, isError: false, error: null });

        try {
            if (onSubmit) {
                await onSubmit(formData.email, formData.password);
            }
        } catch (error) {
            this.safeSetState({
                isError: true,
                error: error instanceof Error ? error.message : 'Login failed'
            });
        } finally {
            this.safeSetState({ isAuthenticating: false });
        }
    };

    private handleEmailChange = (value: string): void => {
        this.handleInputChange('email', value);
    };

    private handlePasswordChange = (value: string): void => {
        this.handleInputChange('password', value);
    };

    protected override renderContent(): React.ReactNode {
        const {
            title = 'Welcome Back',
            submitText = 'Sign In',
            signupText = "Don't have an account?",
            showSignupLink = true,
            onSignupClick,
            layout = 'default',
            className,
            theme
        } = this.props;

        const {
            formData,
            isAuthenticating,
            isError,
            error,
            fieldErrors
        } = this.state;

        if (isError && error) {
            return <ErrorComponent message={error} />;
        }

        return (
            <div className={cx(createLoginFormContainerStyles(theme), className)}>
                <Title variant="h2" className={createLoginFormTitleStyles(theme)}>
                    {title}
                </Title>

                <div className={createLoginFormStyles(theme)}>
                    <div className={createFormInputsStyles(theme)}>
                        <Input
                            type="email"
                            placeholder="Email address"
                            value={formData.email}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => this.handleEmailChange(e.target.value)}
                            error={!!fieldErrors.email}
                            disabled={isAuthenticating}
                            testId="login-email-input"
                            theme={theme}
                        />

                        <Input
                            type="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => this.handlePasswordChange(e.target.value)}
                            error={!!fieldErrors.password}
                            disabled={isAuthenticating}
                            testId="login-password-input"
                            theme={theme}
                        />
                    </div>

                    <Button
                        onClick={this.handleSubmit}
                        disabled={isAuthenticating}
                        testId="login-submit-button"
                        theme={theme}
                    >
                        {isAuthenticating ? 'Signing In...' : submitText}
                    </Button>
                </div>

                {showSignupLink && (
                    <div className={createSignupSectionStyles(theme)}>
                        <Text size="md" className={createSignupTextStyles(theme)}>
                            {signupText}
                        </Text>
                        <Button
                            onClick={onSignupClick}
                            disabled={isAuthenticating}
                            outlined={true}
                            testId="signup-link-button"
                            theme={theme}
                        >
                            Sign Up
                        </Button>
                    </div>
                )}
            </div>
        );
    }
}

export default withErrorBoundary(LoginForm);
