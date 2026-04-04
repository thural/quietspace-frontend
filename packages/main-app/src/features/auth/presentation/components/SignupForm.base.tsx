/**
 * Base SignupForm Component
 * 
 * Single responsibility signup form with display-only functionality.
 * Extends BaseClassComponent for enterprise patterns.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import React, { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { IBaseSignupFormProps, ISignupFormFormData, ISignupFormValidationErrors } from './interfaces/ISignupForm.base';

/**
 * Base SignupForm class component
 * Provides display-only signup form functionality
 */
class BaseSignupForm extends PureComponent<IBaseSignupFormProps, {
    formData: ISignupFormFormData;
    fieldErrors: Partial<ISignupFormValidationErrors>;
    isSubmitted: boolean;
    currentStep: number;
}> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IBaseSignupFormProps> = {
        showLoginLink: true,
        className: '',
        testId: 'signup-form'
    };

    /**
     * Constructor with proper initialization
     * @param {IBaseSignupFormProps} props - Component props
     */
    constructor(props: IBaseSignupFormProps) {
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
            fieldErrors: {},
            isSubmitted: false,
            currentStep: 0
        };
    }

    /**
     * Validates form fields
     * @returns {boolean} Whether form is valid
     */
    protected validateForm = (): boolean => {
        const { formData } = this.state;
        const fieldErrors: Partial<ISignupFormValidationErrors> = {};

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
        const { showLoginLink } = this.props;
        const { formData, fieldErrors } = this.state;

        const containerStyles = css`
            display: flex;
            flex-direction: column;
            gap: 16px;
            padding: 24px;
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            max-width: 500px;
            margin: 0 auto;
        `;

        const titleStyles = css`
            font-size: 24px;
            font-weight: bold;
            color: #1a1a1a;
            margin-bottom: 24px;
            text-align: center;
        `;

        const formFieldStyles = css`
            display: flex;
            flex-direction: column;
            gap: 8px;
            margin-bottom: 16px;
        `;

        const inputStyles = css`
            padding: 12px;
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            font-size: 16px;
            outline: none;
            transition: border-color 0.2s ease;
            width: 100%;

            &:focus {
                border-color: #007bff;
            }
        `;

        const buttonContainerStyles = css`
            display: flex;
            flex-direction: column;
            gap: 8px;
            margin-top: 24px;
        `;

        const primaryButtonStyles = css`
            background: #007bff;
            color: #ffffff;
            border: none;
            padding: 12px 24px;
            border-radius: 8px;
            font-size: 16px;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.2s ease;

            &:hover {
                background: #0056b3;
            }

            &:disabled {
                background: #6c757d;
                cursor: not-allowed;
            }
        `;

        const textStyles = css`
            font-size: 14px;
            color: #6c757d;
            text-align: center;
            margin-top: 16px;
        `;

        return (
            <div className={containerStyles}>
                <h2 className={titleStyles}>Sign Up</h2>

                <form>
                    <div className={formFieldStyles}>
                        <input
                            placeholder="Username"
                            name="username"
                            value={formData.username}
                            onChange={this.handleInputChange}
                            className={inputStyles}
                            aria-label="Username"
                            aria-invalid={!!fieldErrors.username}
                        />
                        {fieldErrors.username && (
                            <div style={{ color: '#dc3545', fontSize: '12px', marginTop: '4px' }}>
                                {fieldErrors.username}
                            </div>
                        )}
                    </div>

                    <div className={formFieldStyles}>
                        <input
                            placeholder="First Name"
                            name="firstname"
                            value={formData.firstname}
                            onChange={this.handleInputChange}
                            className={inputStyles}
                            aria-label="First name"
                            aria-invalid={!!fieldErrors.firstname}
                        />
                        {fieldErrors.firstname && (
                            <div style={{ color: '#dc3545', fontSize: '12px', marginTop: '4px' }}>
                                {fieldErrors.firstname}
                            </div>
                        )}
                    </div>

                    <div className={formFieldStyles}>
                        <input
                            placeholder="Last Name"
                            name="lastname"
                            value={formData.lastname}
                            onChange={this.handleInputChange}
                            className={inputStyles}
                            aria-label="Last name"
                            aria-invalid={!!fieldErrors.lastname}
                        />
                        {fieldErrors.lastname && (
                            <div style={{ color: '#dc3545', fontSize: '12px', marginTop: '4px' }}>
                                {fieldErrors.lastname}
                            </div>
                        )}
                    </div>

                    <div className={formFieldStyles}>
                        <input
                            type="email"
                            placeholder="Email"
                            name="email"
                            value={formData.email}
                            onChange={this.handleInputChange}
                            className={inputStyles}
                            aria-label="Email address"
                            aria-invalid={!!fieldErrors.email}
                        />
                        {fieldErrors.email && (
                            <div style={{ color: '#dc3545', fontSize: '12px', marginTop: '4px' }}>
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
                            className={inputStyles}
                            aria-label="Password"
                            aria-invalid={!!fieldErrors.password}
                        />
                        {fieldErrors.password && (
                            <div style={{ color: '#dc3545', fontSize: '12px', marginTop: '4px' }}>
                                {fieldErrors.password}
                            </div>
                        )}
                    </div>

                    <div className={formFieldStyles}>
                        <input
                            type="password"
                            placeholder="Confirm Password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={this.handleInputChange}
                            className={inputStyles}
                            aria-label="Confirm password"
                            aria-invalid={!!fieldErrors.confirmPassword}
                        />
                        {fieldErrors.confirmPassword && (
                            <div style={{ color: '#dc3545', fontSize: '12px', marginTop: '4px' }}>
                                {fieldErrors.confirmPassword}
                            </div>
                        )}
                    </div>

                    <div className={buttonContainerStyles}>
                        <button
                            className={primaryButtonStyles}
                            type="submit"
                            aria-label="Sign up"
                        >
                            Sign Up
                        </button>
                    </div>
                </form>

                {showLoginLink && (
                    <div className={textStyles}>
                        Already have an account?
                        <button
                            style={{
                                background: 'transparent',
                                color: '#007bff',
                                border: '1px solid #007bff',
                                padding: '8px 16px',
                                borderRadius: '8px',
                                fontSize: '14px',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease'
                            }}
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
    public override render(): ReactNode {
        const { className, testId } = this.props;

        return (
            <div className={className} data-testid={testId}>
                {this.renderForm()}
            </div>
        );
    }
}

export default BaseSignupForm;
