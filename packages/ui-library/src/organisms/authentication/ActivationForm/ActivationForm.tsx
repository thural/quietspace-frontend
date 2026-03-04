import { cx } from '@emotion/css';
import React, { PureComponent, ReactNode } from 'react';
import { PinInput } from "../../interactive";
import ErrorComponent from "../../shared/errors/ErrorComponent";
import { Text, Title } from "../../typography";
import CountdownTimer from "../../utility/CountdownTimer";
import { IActivationFormData, IActivationFormProps } from "./interfaces/IActivationForm";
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
 * Extended props for ActivationForm presentational component
 */
interface IActivationFormPresentationalProps extends IActivationFormProps {
    formData?: IActivationFormData;
    isLoading?: boolean;
    isValid?: boolean;
    canResend?: boolean;
    remainingTime?: number;
    error?: Error | null;
    onInputChange?: (field: keyof IActivationFormData, value: string) => void;
    onSubmit?: () => Promise<void>;
    onResendCode?: () => Promise<void>;
    onClearError?: () => void;
    resendButtonText?: string;
}

/**
 * ActivationForm presentational component for account activation.
 * 
 * Pure component that handles only UI rendering without business logic.
 * All state and business logic is managed by ActivationFormContainer.
 */
export class ActivationForm extends PureComponent<IActivationFormPresentationalProps> {
    static displayName = 'ActivationForm';

    /**
     * Main render method
     */
    render(): ReactNode {
        const {
            title = 'Account Activation',
            submitText = 'Activate Account',
            resendText = "haven't received a code?",
            resendButtonText = 'Resend Code',
            codeLength = 6,
            inputType = 'number',
            className,
            theme,
            formData,
            isLoading,
            isValid,
            canResend,
            remainingTime,
            error,
            onInputChange,
            onSubmit,
            onResendCode
        } = this.props;

        if (!theme) {
            throw new Error('ActivationForm requires a theme prop');
        }

        if (!isValid) {
            const errorMessage = 'Activation form initialization failed';
            return <ErrorComponent message={errorMessage} />;
        }

        return (
            <div className={cx(createActivationContainerStyles(theme), className)}>
                {error && (
                    <div className={cx(createButtonContainerStyles(theme))}>
                        <p>❌ {error.message}</p>
                    </div>
                )}

                <Title variant="h2" className={cx(createActivationTitleStyles(theme))}>{title}</Title>
                <Text size="md" className={cx(createActivationTextStyles(theme))}>
                    Enter activation code sent to your email:
                </Text>
                <Text size="md" className={cx(createEmailTextStyles(theme))}>
                    {formData?.email || 'your email'}
                </Text>

                <div className={cx(createActivationFormStyles(theme), 'activation-form')}>
                    <PinInput
                        length={codeLength}
                        type={inputType}
                        value={formData?.activationCode || ''}
                        onChange={(value) => onInputChange?.('activationCode', value)}
                        disabled={isLoading}
                        theme={theme}
                    />

                    <CountdownTimer
                        period={remainingTime || 60000}
                        timeUpMessage="Code has expired, get a new code"
                    />

                    <div className={cx(createButtonContainerStyles(theme))}>
                        <button
                            onClick={onSubmit}
                            disabled={isLoading || !formData?.activationCode || formData.activationCode.length !== codeLength}
                            className={cx(
                                'btn btn-primary',
                                isLoading ? 'loading' : ''
                            )}
                        >
                            {isLoading ? 'Activating...' : submitText}
                        </button>
                    </div>
                </div>

                <div className={cx(createResendSectionStyles(theme))}>
                    <Text size="md">{resendText}</Text>
                    <button
                        onClick={onResendCode}
                        disabled={!canResend}
                        className={cx(
                            'btn btn-secondary',
                            !canResend ? 'disabled' : ''
                        )}
                    >
                        {resendButtonText}
                    </button>
                </div>
            </div>
        );
    }
}

export default ActivationForm;
