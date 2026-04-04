/**
 * Interactive SignupForm Component
 * 
 * Extends base signup form with comprehensive interaction patterns
 * for maximum reusability across different registration contexts.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import React, { PureComponent, ReactNode } from 'react';
import BaseSignupForm from './SignupForm.base';
import type { IInteractiveSignupFormProps, IRegistrationData } from './interfaces/ISignupForm.base';

/**
 * Interactive SignupForm class component
 * Extends base form with interaction handlers
 */
class InteractiveSignupForm extends PureComponent<IInteractiveSignupFormProps, {
    isRegistering: boolean;
    isError: boolean;
    error: string | null;
    termsAccepted: boolean;
}> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IInteractiveSignupFormProps> = {
        showLoginLink: true,
        className: '',
        testId: 'signup-form'
    };

    /**
     * Constructor with proper initialization
     * @param {IInteractiveSignupFormProps} props - Component props
     */
    constructor(props: IInteractiveSignupFormProps) {
        super(props);

        this.state = {
            isRegistering: false,
            isError: false,
            error: null,
            termsAccepted: false
        };
    }

    /**
     * Handles form submission with registration
     * @param {IRegistrationData} formData - Form data
     */
    protected handleSubmit = async (formData: IRegistrationData): Promise<void> => {
        const { authService, onSubmit, onSignupSuccess, onSignupError, onStepChange, onValidationChange, onTermsAccept } = this.props;

        try {
            this.setState({ isRegistering: true, isError: false, error: null });

            // Call external submit handler if provided
            if (onSubmit) {
                await onSubmit(formData);
                return;
            }

            // Register using service or mock
            if (authService) {
                await authService.register(formData);
            } else {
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
                isRegistering: false,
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
     * @param {IRegistrationData} data - Registration data
     */
    private mockRegistration = async (data: IRegistrationData): Promise<void> => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Mock validation
        if (Data.email === 'test@example.com' && Data.password === 'password123') {
            return Promise.resolve();
        }

        throw new Error('Registration failed - invalid credentials');
    };

    /**
     * Handles step change
     * @param {number} stepIndex - New step index
     */
    protected handleStepChange = (stepIndex: number): void => {
        const { onStepChange, currentStep } = this.props;
        const { isRegistering } = this.state;

        if (onStepChange && currentStep !== stepIndex && !isRegistering) {
            onStepChange(stepIndex);
        }
    };

    /**
     * Handles terms acceptance
     * @param {boolean} accepted - Whether terms are accepted
     */
    protected handleTermsAccept = (accepted: boolean): void => {
        const { onTermsAccept } = this.props;

        this.setState({ termsAccepted: accepted });

        if (onTermsAccept) {
            onTermsAccept(accepted);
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
                color: '#dc3545',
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
     * Renders step indicators
     * @returns {ReactNode | null} Step indicators
     */
    protected renderStepIndicators(): ReactNode | null {
        const { steps, currentStep } = this.props;

        if (!steps || steps.length <= 1) return null;

        return (
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                marginBottom: '16px',
                gap: '8px'
            }}>
                {steps.map((step, index) => (
                    <div
                        key={step.id}
                        style={{
                            width: '12px',
                            height: '12px',
                            borderRadius: '50%',
                            backgroundColor: currentStep === index ? '#007bff' : '#e9ecef',
                            border: currentStep === index ? '2px solid #007bff' : '2px solid #dee2e6'
                        }}
                        aria-label={`Step ${index + 1}: ${step.title}`}
                        aria-current={currentStep === index}
                    />
                ))}
            </div>
        );
    }

    /**
     * Renders terms and conditions
     * @returns {ReactNode | null} Terms component
     */
    protected renderTermsAndConditions(): ReactNode | null {
        const { showTermsAndConditions, termsAccepted } = this.props;
        const { isRegistering } = this.state;

        if (!showTermsAndConditions) return null;

        return (
            <div style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '16px'
            }}>
                <input
                    type="checkbox"
                    id="terms-checkbox"
                    checked={termsAccepted}
                    onChange={(e) => this.handleTermsAccept(e.target.checked)}
                    disabled={isRegistering}
                    style={{ marginRight: '8px' }}
                />
                <label 
                    htmlFor="terms-checkbox"
                    style={{ fontSize: '14px', color: '#6c757d' }}
                >
                    I agree to the Terms and Conditions
                </label>
            </div>
        );
    }

    /**
     * Renders password strength indicator
     * @returns {ReactNode | null} Password strength component
     */
    protected renderPasswordStrength(): ReactNode | null {
        const { showPasswordStrength, formData } = this.props;
        const { isRegistering } = this.state;

        if (!showPasswordStrength || !formData.password) return null;

        const getStrengthColor = (password: string) => {
            if (password.length < 8) return '#dc3545';
            if (password.length < 12) return '#ffc107';
            if (!/[A-Z]/.test(password) || !/[0-9]/.test(password)) return '#ffc107';
            return '#28a745';
        };

        return (
            <div style={{
                marginTop: '8px',
                fontSize: '12px',
                color: '#6c757d'
            }}>
                <div style={{
                    height: '4px',
                    backgroundColor: getStrengthColor(formData.password),
                    borderRadius: '2px',
                    width: '100%',
                    maxWidth: '200px'
                }} />
                <span style={{ marginLeft: '8px' }}>
                    Password strength: {formData.password.length < 8 ? 'Weak' : formData.password.length < 12 ? 'Fair' : 'Strong'}
                </span>
            </div>
        );
    }

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public override render(): ReactNode {
        const { className, testId, isLoading, error, validationErrors } = this.props;
        const { isRegistering, isError, error: stateError } = this.state;

        // Use external state overrides if provided
        const currentLoading = isLoading !== undefined ? isLoading : isRegistering;
        const currentError = error !== undefined ? error : stateError;
        const currentFieldErrors = validationErrors || {};

        return (
            <div className={className} data-testid={testId}>
                <BaseSignupForm
                    {...this.props}
                    isLoading={currentLoading}
                    error={currentError}
                    validationErrors={currentFieldErrors}
                    onSubmit={this.handleSubmit}
                    onStepChange={this.handleStepChange}
                    onTermsAccept={this.handleTermsAccept}
                />
                
                {this.renderStepIndicators()}
                {this.renderTermsAndConditions()}
                {this.renderPasswordStrength()}
                {this.renderError()}
            </div>
        );
    }
}

export default InteractiveSignupForm;
