import { cx } from '@emotion/css';
import React, { ReactNode } from 'react';
import { BaseClassComponent } from "../../base/BaseClassComponent";
import { PinInput } from "../../interactive";
import ErrorComponent from "../../shared/errors/ErrorComponent";
import withErrorBoundary from "../../shared/hoc/withErrorBoundary";
import { Text, Title } from "../../typography";
import CountdownTimer from "../../utility/CountdownTimer";
import { IActivationFormData, IActivationFormProps, IActivationFormState } from "./interfaces/IActivationForm";
import {
    createActivationButtonStyles,
    createActivationContainerStyles,
    createActivationFormStyles,
    createActivationTextStyles,
    createActivationTitleStyles,
    createButtonContainerStyles,
    createEmailTextStyles,
    createResendButtonStyles,
    createResendSectionStyles
} from "./styles/ActivationForm.styles";

/**
 * ActivationForm Component
 * 
 * Enterprise-grade activation form component with class-based architecture
 * and comprehensive theme integration.
 * 
 * @example
 * ```tsx
 * <ActivationForm 
 *   onSubmit={handleSubmit}
 *   theme={theme}
 * />
 * ```
 */
class ActivationForm extends BaseClassComponent<IActivationFormProps, IActivationFormState> {
    private inputRef = React.createRef<HTMLInputElement>();

    protected override getInitialState(): Partial<IActivationFormState> {
        return {
            formData: {
                email: '',
                activationCode: ''
            },
            isLoading: false,
            isValid: true,
            canResend: true,
            remainingTime: 60000,
            mounted: false
        };
    }

    protected override onMount(): void {
        super.onMount();
        this.safeSetState({ mounted: true });
    }

    /**
     * Handle input change
     */
    private handleInputChange = (field: keyof IActivationFormData, value: string): void => {
        this.safeSetState(prev => ({
            formData: {
                ...prev.formData,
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

        this.safeSetState({ isLoading: true });

        try {
            await onSubmit?.(formData.email, formData.activationCode);
        } catch (error) {
            console.error('Activation failed:', error);
        } finally {
            this.safeSetState({ isLoading: false });
        }
    };

    /**
     * Handle code resend
     */
    private handleResendCode = (): void => {
        const { onResendCode } = this.props;
        const { formData } = this.state;

        this.safeSetState({ canResend: false, remainingTime: 60000 });
        onResendCode?.(formData.email);

        // Simulate countdown
        const interval = setInterval(() => {
            this.safeSetState(prev => {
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

    protected override renderContent(): ReactNode {
        const {
            title = 'Account Activation',
            submitText = 'Activate Account',
            resendText = "haven't received a code?",
            resendButtonText = 'Resend Code',
            className,
            theme
        } = this.props;

        const {
            formData,
            isLoading,
            isValid,
            canResend,
            remainingTime
        } = this.state;

        if (!isValid) {
            const errorMessage = 'Activation form initialization failed';
            return <ErrorComponent message={errorMessage} />;
        }

        return (
            <div className={createActivationContainerStyles(theme)}>
                <Title variant="h2" className={createActivationTitleStyles(theme)}>{title}</Title>
                <Text size="md" className={createActivationTextStyles(theme)} theme={theme}>Enter the activation code sent to your email: </Text>
                <Text size="md" className={createEmailTextStyles(theme)} theme={theme}>{formData.email || 'your email'}</Text>

                <div className={cx(createActivationFormStyles(theme), 'activation-form')}>
                    <PinInput
                        ref={this.inputRef}
                        length={6}
                        type="number"
                        value={formData.activationCode}
                        onChange={(value) => this.handleInputChange('activationCode', value)}
                        disabled={isLoading}
                        theme={theme}
                    />

                    <CountdownTimer
                        period={remainingTime}
                        timeUpMessage="Code has expired, get a new code"
                        theme={theme}
                    />

                    <div className={createButtonContainerStyles(theme)}>
                        <button
                            onClick={this.handleSubmit}
                            disabled={isLoading || !this.validateForm()}
                            className={cx(
                                'btn btn-primary',
                                isLoading ? 'loading' : ''
                            )}
                            style={createActivationButtonStyles(theme, isLoading, isLoading || !this.validateForm())}
                        >
                            {isLoading ? 'Activating...' : submitText}
                        </button>
                    </div>
                </div>

                <div className={createResendSectionStyles(theme)}>
                    <Text size="md" theme={theme}>{resendText}</Text>
                    <button
                        onClick={this.handleResendCode}
                        disabled={!canResend}
                        className={cx(
                            'btn btn-secondary',
                            !canResend ? 'disabled' : ''
                        )}
                        style={createResendButtonStyles(theme, canResend)}
                    >
                        {resendButtonText}
                    </button>
                </div>
            </div>
        );
    }
}

export default withErrorBoundary(ActivationForm);