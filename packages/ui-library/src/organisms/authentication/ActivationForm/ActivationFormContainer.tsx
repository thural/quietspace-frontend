import React, { PureComponent, ReactNode } from 'react';
import { IActivationFormData, IActivationFormProps, IActivationFormState } from './interfaces/IActivationForm';
import ActivationForm from './ActivationForm';

/**
 * Activation Form Container State
 */
interface IActivationFormContainerState extends IActivationFormState {
    error?: Error | null;
}

/**
 * Activation Form Container Component
 * 
 * Container component that manages all business logic for account activation,
 * including form validation, submission, and code resending.
 * Follows enterprise PureComponent pattern with state management.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class ActivationFormContainer extends PureComponent<IActivationFormProps, IActivationFormContainerState> {
    static displayName = 'ActivationFormContainer';

    /**
     * Get initial state for component
     */
    state: IActivationFormContainerState = {
        formData: {
            email: '',
            activationCode: ''
        },
        isLoading: false,
        isValid: true,
        canResend: true,
        remainingTime: 60000,
        mounted: false,
        error: null
    };

    /**
     * Handle input change
     */
    private handleInputChange = (field: keyof IActivationFormData, value: string): void => {
        this.setState(prevState => ({
            formData: {
                ...prevState.formData,
                [field]: value
            }
        }));
    };

    /**
     * Handle form submission
     */
    private handleSubmit = async (): Promise<void> => {
        const { onSubmit } = this.props;
        const { formData } = this.state;

        if (!this.validateForm()) {
            return;
        }

        this.setState({ isLoading: true, error: null });

        try {
            await onSubmit?.(formData);
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Activation failed';
            this.setState({ error: error as Error });
            console.error('Activation failed:', error);
        } finally {
            this.setState({ isLoading: false });
        }
    };

    /**
     * Handle code resend
     */
    private handleResendCode = async (): Promise<void> => {
        const { onResendCode } = this.props;
        const { formData } = this.state;

        this.setState({ canResend: false, remainingTime: 60000, error: null });

        try {
            await onResendCode?.();
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Resend failed';
            this.setState({ error: error as Error });
            console.error('Resend failed:', error);
        }

        // Simulate countdown
        const interval = setInterval(() => {
            this.setState(prev => {
                const newTime = Math.max(0, prev.remainingTime - 1000);
                return { remainingTime: newTime, canResend: newTime === 0 };
            });
        }, 1000);

        setTimeout(() => clearInterval(interval), 60000);
    };

    /**
     * Validate form data
     */
    private validateForm = (): boolean => {
        const { formData } = this.state;
        return formData.email.length > 0 && formData.activationCode.length === 6;
    };

    /**
     * Clear error
     */
    private clearError = (): void => {
        this.setState({ error: null });
    };

    /**
     * Component did mount
     */
    componentDidMount(): void {
        // Initialize any necessary setup
    }

    /**
     * Main render method
     */
    render(): ReactNode {
        const { theme } = this.props;
        const {
            formData,
            isLoading,
            isValid,
            canResend,
            remainingTime,
            error
        } = this.state;

        if (!theme) {
            throw new Error('ActivationFormContainer requires a theme prop');
        }

        return (
            <ActivationForm
                theme={theme}
                formData={formData}
                isLoading={isLoading}
                isValid={isValid}
                canResend={canResend}
                remainingTime={remainingTime}
                error={error}
                onInputChange={this.handleInputChange}
                onSubmit={this.handleSubmit}
                onResendCode={this.handleResendCode}
                onClearError={this.clearError}
                title={this.props.title}
                submitText={this.props.submitText}
                resendText={this.props.resendText}
                resendButtonText="Resend Code"
                codeLength={this.props.codeLength}
                inputType={this.props.inputType}
                className={this.props.className}
            />
        );
    }
}

export default ActivationFormContainer;
