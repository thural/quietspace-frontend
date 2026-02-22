import React from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius } from '../../../utils';
import { ISignupFormProps, ISignupFormData, ISignupFormState } from './interfaces/ISignupForm';
import {
    createSignupFormContainerStyles,
    createSignupFormTitleStyles,
    createSignupFormStyles,
    createFormInputsStyles,
    createLoginSectionStyles,
    createLoginTextStyles
} from "./styles/SignupForm.styles";

/**
 * SignupForm component for user registration.
 * 
 * Converted to functional component following enterprise patterns with proper
 * interface/style separation and theme integration.
 */
const SignupForm: React.FC<ISignupFormProps> = (props) => {
    const {
        title = 'Create Account',
        submitText = 'Sign Up',
        loginText = "Already have an account?",
        showLoginLink = true,
        onLoginClick,
        onSubmit,
        layout = 'default'
    } = props;

    const [formData, setFormData] = React.useState<ISignupFormData>({
        username: '',
        firstname: '',
        lastname: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [isLoading, setIsLoading] = React.useState(false);
    const [isError, setIsError] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);
    const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});

    const validateForm = (): boolean => {
        const errors: Record<string, string> = {};

        // Username validation
        if (!formData.username) {
            errors.username = 'Username is required';
        } else if (formData.username.length < 3) {
            errors.username = 'Username must be at least 3 characters';
        }

        // First name validation
        if (!formData.firstname) {
            errors.firstname = 'First name is required';
        }

        // Last name validation
        if (!formData.lastname) {
            errors.lastname = 'Last name is required';
        }

        // Email validation
        if (!formData.email) {
            errors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            errors.email = 'Invalid email format';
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

        setFieldErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleInputChange = (field: keyof ISignupFormData, value: string): void => {
        const newFormData = { ...formData, [field]: value };
        setFormData(newFormData);
        setIsError(false);
        setError(null);
    };

    const handleSubmit = async (): Promise<void> => {
        if (!validateForm()) {
            return;
        }

        setIsLoading(true);
        setIsError(false);
        setError(null);

        try {
            if (onSubmit) {
                await onSubmit(formData);
            }
        } catch (error) {
            setIsError(true);
            setError(error instanceof Error ? error.message : 'Signup failed');
        } finally {
            setIsLoading(false);
        }
    };

    const handleFieldChange = (field: keyof ISignupFormData) => (e: React.ChangeEvent<HTMLInputElement>): void => {
        handleInputChange(field, e.target.value);
    };

    // Create theme object for styles
    const theme: ThemeTokens = {
        colors: {
            primary: '#007bff',
            secondary: '#6c757d',
            success: '#28a745',
            warning: '#ffc107',
            danger: '#dc3545',
            info: '#17a2b8',
            light: '#f8f9fa',
            dark: '#343a40',
            background: {
                primary: '#ffffff',
                secondary: '#f8f9fa'
            },
            text: {
                primary: '#212529',
                secondary: '#6c757d'
            }
        },
        spacing: {
            xs: '0.25rem',
            sm: '0.5rem',
            md: '1rem',
            lg: '1.5rem',
            xl: '2rem'
        },
        typography: {
            fontFamily: {
                primary: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
            },
            fontSize: {
                h2: '1.5rem',
                md: '1rem'
            },
            fontWeight: {
                bold: '600',
                medium: '500'
            }
        },
        radius: {
            lg: '0.5rem'
        }
    } as ThemeTokens;

    const inputStyles = css`
        width: 100%;
        padding: ${getSpacing(theme, 'md')};
        border: 1px solid ${getColor(theme, 'secondary')};
        border-radius: ${getRadius(theme, 'lg')};
        font-size: ${getTypography(theme, 'fontSize.md')};
        margin-bottom: ${getSpacing(theme, 'md')};

        &:focus {
            outline: none;
            border-color: ${getColor(theme, 'primary')};
            box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
        }

        &::placeholder {
            color: ${getColor(theme, 'secondary')};
        }
    `;

    const buttonStyles = css`
        width: 100%;
        padding: ${getSpacing(theme, 'md')};
        background-color: ${getColor(theme, 'primary')};
        color: white;
        border: none;
        border-radius: ${getRadius(theme, 'lg')};
        font-size: ${getTypography(theme, 'fontSize.md')};
        font-weight: ${getTypography(theme, 'fontWeight.medium')};
        cursor: pointer;
        transition: background-color 0.2s ease;

        &:hover:not(:disabled) {
            background-color: #0056b3;
        }

        &:disabled {
            background-color: ${getColor(theme, 'secondary')};
            cursor: not-allowed;
        }
    `;

    const outlineButtonStyles = css`
        background-color: transparent;
        color: ${getColor(theme, 'primary')};
        border: 1px solid ${getColor(theme, 'primary')};
        padding: ${getSpacing(theme, 'sm')} ${getSpacing(theme, 'md')};
        border-radius: ${getRadius(theme, 'lg')};
        font-size: ${getTypography(theme, 'fontSize.md')};
        cursor: pointer;
        transition: all 0.2s ease;

        &:hover:not(:disabled) {
            background-color: ${getColor(theme, 'primary')};
            color: white;
        }

        &:disabled {
            opacity: 0.6;
            cursor: not-allowed;
        }
    `;

    const errorStyles = css`
        color: ${getColor(theme, 'danger')};
        font-size: '0.875rem';
        margin-top: ${getSpacing(theme, 'xs')};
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