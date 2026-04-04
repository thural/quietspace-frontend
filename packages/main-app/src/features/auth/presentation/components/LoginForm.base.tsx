/**
 * Base LoginForm Component
 * 
 * Single responsibility login form with display-only functionality.
 * Extends BaseClassComponent for enterprise patterns.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import React, { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import { BaseClassComponent } from '@/shared/components/base/BaseClassComponent';
import type { IBaseLoginFormProps, ILoginFormFormData, ILoginFormValidationErrors } from '../interfaces';

/**
 * Base LoginForm class component
 * Provides display-only login form functionality
 */
class BaseLoginForm extends PureComponent<IBaseLoginFormProps, {
    formData: ILoginFormFormData;
    fieldErrors: Partial<ILoginFormValidationErrors>;
    isSubmitted: boolean;
}> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IBaseLoginFormProps> = {
        showSignupLink: true,
        className: '',
        testId: 'login-form'
    };

    /**
     * Constructor with proper initialization
     * @param {IBaseLoginFormProps} props - Component props
     */
    constructor(props: IBaseLoginFormProps) {
        super(props);

        this.state = {
            formData: {
                email: props.initialData?.email || '',
                password: props.initialData?.password || ''
            },
            fieldErrors: {},
            isSubmitted: false
        };
    }

    /**
     * Validates form fields
     * @returns {boolean} Whether form is valid
     */
    protected validateForm = (): boolean => {
        const { formData } = this.state;
        const fieldErrors: Partial<ILoginFormValidationErrors> = {};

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
    protected handleInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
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
            fieldErrors: newFieldErrors
        });

        // Call external onChange if provided
        if (this.props.onChange) {
            this.props.onChange(newFormData);
        }
    };

    /**
     * Renders form content
     * @returns {ReactNode} Form content
     */
    protected renderForm(): ReactNode {
        const { theme, showSignupLink } = this.props;
        const { formData, fieldErrors } = this.state;

        const containerStyles = css`
            display: flex;
            flex-direction: column;
            gap: ${theme.spacing.md};
            padding: ${theme.spacing.lg};
            background: ${theme.colors.backgroundPrimary};
            border-radius: ${theme.borderRadius.md};
            box-shadow: ${theme.shadows.md};
            max-width: 400px;
            margin: 0 auto;
        `;

        const titleStyles = css`
            font-size: ${theme.typography.fontSize.xl};
            font-weight: ${theme.typography.fontWeight.bold};
            color: ${theme.colors.textPrimary};
            margin-bottom: ${theme.spacing.lg};
            text-align: center;
        `;

        const formFieldStyles = css`
            display: flex;
            flex-direction: column;
            gap: ${theme.spacing.sm};
            margin-bottom: ${theme.spacing.md};
        `;

        const buttonContainerStyles = css`
            display: flex;
            flex-direction: column;
            gap: ${theme.spacing.sm};
            margin-top: ${theme.spacing.lg};
        `;

        const primaryButtonStyles = css`
            background: ${theme.colors.brand500};
            color: ${theme.colors.white};
            border: none;
            padding: ${theme.spacing.md} ${theme.spacing.lg};
            border-radius: ${theme.borderRadius.md};
            font-size: ${theme.typography.fontSize.base};
            font-weight: ${theme.typography.fontWeight.medium};
            cursor: pointer;
            transition: all 0.2s ease;

            &:hover {
                background: ${theme.colors.brand600};
            }

            &:disabled {
                background: ${theme.colors.gray400};
                cursor: not-allowed;
            }
        `;

        const secondaryButtonStyles = css`
            background: transparent;
            color: ${theme.colors.brand500};
            border: 1px solid ${theme.colors.brand500};
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            border-radius: ${theme.borderRadius.md};
            font-size: ${theme.typography.fontSize.sm};
            cursor: pointer;
            transition: all 0.2s ease;

            &:hover {
                background: ${theme.colors.brand50};
            }
        `;

        const textStyles = css`
            font-size: ${theme.typography.fontSize.sm};
            color: ${theme.colors.textSecondary};
            text-align: center;
            margin-top: ${theme.spacing.md};
        `;

        const errorStyles = css`
            color: ${theme.colors.error500};
            font-size: ${theme.typography.fontSize.sm};
            margin-top: ${theme.spacing.sm};
        `;

        return (
            <div className={containerStyles}>
                <h2 className={titleStyles}>Login</h2>

                <form>
                    <div className={formFieldStyles}>
                        <input
                            placeholder="Username or email"
                            name="email"
                            value={formData.email}
                            onChange={this.handleInputChange}
                            aria-label="Email address"
                            aria-invalid={!!fieldErrors.email}
                            aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                            className={css`
                                padding: ${theme.spacing.md};
                                border: 1px solid ${fieldErrors.email ? theme.colors.error500 : theme.colors.gray300};
                                border-radius: ${theme.borderRadius.md};
                                font-size: ${theme.typography.fontSize.base};
                                outline: none;
                                transition: border-color 0.2s ease;

                                &:focus {
                                    border-color: ${theme.colors.brand500};
                                }
                            `}
                        />
                        {fieldErrors.email && (
                            <div id="email-error" className={errorStyles}>
                                {fieldErrors.email}
                            </div>
                        )}
                    </div>

                    <div className={formFieldStyles}>
                        <input
                            type="password"
                            placeholder="Password"
                            name="password"
                            value={formData.password}
                            onChange={this.handleInputChange}
                            aria-label="Password"
                            aria-invalid={!!fieldErrors.password}
                            aria-describedby={fieldErrors.password ? 'password-error' : undefined}
                            className={css`
                                padding: ${theme.spacing.md};
                                border: 1px solid ${fieldErrors.password ? theme.colors.error500 : theme.colors.gray300};
                                border-radius: ${theme.borderRadius.md};
                                font-size: ${theme.typography.fontSize.base};
                                outline: none;
                                transition: border-color 0.2s ease;

                                &:focus {
                                    border-color: ${theme.colors.brand500};
                                }
                            `}
                        />
                        {fieldErrors.password && (
                            <div id="password-error" className={errorStyles}>
                                {fieldErrors.password}
                            </div>
                        )}
                    </div>

                    <div className={buttonContainerStyles}>
                        <button
                            className={primaryButtonStyles}
                            type="submit"
                            aria-label="Sign in"
                        >
                            Sign In
                        </button>
                    </div>
                </form>

                {showSignupLink && (
                    <div className={textStyles}>
                        Don't have an account?
                        <button
                            className={secondaryButtonStyles}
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

        return (
            <div className={className} data-testid={testId}>
                {this.renderForm()}
            </div>
        );
    }
}

export default BaseLoginForm;
