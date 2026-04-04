/**
 * Interactive LoginForm Component
 * 
 * Extends base login form with interaction handlers
 * for complete authentication functionality.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import React, { PureComponent, ReactNode } from 'react';
import BaseLoginForm from './LoginForm.base';
import type { IInteractiveLoginFormProps, IAuthCredentials } from '../interfaces';

/**
 * Interactive LoginForm class component
 * Extends base form with interaction handlers
 */
class InteractiveLoginForm extends PureComponent<IInteractiveLoginFormProps, {
    isAuthenticating: boolean;
    isError: boolean;
    error: string | null;
}> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IInteractiveLoginFormProps> = {
        showSignupLink: true,
        className: '',
        testId: 'login-form'
    };

    /**
     * Constructor with proper initialization
     * @param {IInteractiveLoginFormProps} props - Component props
     */
    constructor(props: IInteractiveLoginFormProps) {
        super(props);

        this.state = {
            isAuthenticating: false,
            isError: false,
            error: null
        };
    }

    /**
     * Handles form submission with authentication
     * @param {IAuthCredentials} formData - Form data
     */
    protected handleSubmit = async (formData: IAuthCredentials): Promise<void> => {
        const { authService, onSubmit, onLoginSuccess, onLoginError } = this.props;

        try {
            this.setState({ isAuthenticating: true, isError: false, error: null });

            // Call external submit handler if provided
            if (onSubmit) {
                await onSubmit(formData);
                return;
            }

            // Authenticate using service or mock
            if (authService) {
                await authService.authenticate(formData);
            } else {
                await this.mockAuthentication(formData);
            }

            // Success callback
            if (onLoginSuccess) {
                const user = { email: formData.email, name: 'User Name' };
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
    protected handleSignupClick = (): void => {
        const { onSignupClick } = this.props;

        if (onSignupClick) {
            onSignupClick();
        }
    };

    /**
     * Renders error message
     * @returns {ReactNode | null} Error component
     */
    protected renderError(): ReactNode | null {
        const { error, isError } = this.state;

        if (!isError || !error) return null;

        return (
            <div style={{
                color: '#ef4444',
                fontSize: '14px',
                marginTop: '8px',
                padding: '12px',
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: '6px'
            }}>
                {error}
            </div>
        );
    }

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public render(): ReactNode {
        const { className, testId, isLoading, error, validationErrors } = this.props;
        const { isAuthenticating, isError, error: stateError } = this.state;

        // Use external state overrides if provided
        const currentLoading = isLoading !== undefined ? isLoading : isAuthenticating;
        const currentError = error !== undefined ? error : stateError;
        const currentFieldErrors = validationErrors || {};

        return (
            <div className={className} data-testid={testId}>
                <BaseLoginForm
                    {...this.props}
                    isLoading={currentLoading}
                    error={currentError}
                    validationErrors={currentFieldErrors}
                    onSubmit={this.handleSubmit}
                    onSignupClick={this.handleSignupClick}
                />
                
                {this.renderError()}
            </div>
        );
    }
}

export default InteractiveLoginForm;
