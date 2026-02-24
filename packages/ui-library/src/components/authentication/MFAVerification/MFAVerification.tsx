import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';
import React, { PureComponent, ReactNode } from 'react';
import { IMFAMethod, IMFAVerificationData, IMFAVerificationProps } from './interfaces/IMFAVerification';
import {
    createMFAVerificationContainerStyles,
    createMFAVerificationTitleStyles,
    createMFAVerificationDescriptionStyles,
    createMethodOptionStyles,
    createMethodIconStyles,
    createMethodNameStyles,
    createMethodDescriptionStyles,
    createBackButtonStyles,
    createInputStyles,
    createButtonStyles,
    createWarningTextStyles,
    createInfoContainerStyles,
    createInfoIconStyles,
    createInfoTitleStyles,
    createInfoMessageStyles,
    createSuccessContainerStyles,
    createSuccessIconStyles,
    createSuccessTitleStyles,
    createSuccessMessageStyles,
    createAlertContainerStyles,
    createAlertTitleStyles,
    createAlertMessageStyles,
    createLoadingStyles,
    createLoadingIconStyles
} from './styles/MFAVerification.styles';

/**
 * Extended props for MFAVerification presentational component
 */
interface IMFAVerificationPresentationalProps extends IMFAVerificationProps {
    theme: ThemeTokens;
    selectedMethod?: IMFAMethod | null;
    currentStep?: string;
    verificationData?: IMFAVerificationData;
    isLoading?: boolean;
    isVerifying?: boolean;
    hasError?: boolean;
    error?: Error | null;
    verificationAttempts?: number;
    availableMethods?: IMFAMethod[];
    allowMethodSelection?: boolean;
    onMethodSelect?: (method: IMFAMethod) => void;
    onVerificationDataChange?: (field: keyof IMFAVerificationData, value: any) => void;
    onVerificationAttempt?: () => Promise<void>;
    onClearError?: () => void;
}

/**
 * MFAVerification presentational component for multi-factor authentication verification.
 * 
 * Pure component that handles only UI rendering without business logic.
 * All state and business logic is managed by MFAVerificationContainer.
 */
export class MFAVerification extends PureComponent<IMFAVerificationPresentationalProps> {
    static displayName = 'MFAVerification';

    /**
     * Render loading state
     */
    private renderLoadingState = (): ReactNode => {
        const { theme } = this.props;

        if (!theme) {
            throw new Error('MFAVerification requires a theme prop');
        }

        return (
            <div className={cx(createLoadingStyles(theme))}>
                <div>⏳</div>
                <p>Preparing verification...</p>
            </div>
        );
    };

    /**
     * Render error state
     */
    private renderErrorState = (): ReactNode => {
        const { theme, error, onClearError } = this.props;

        if (!theme || !error) {
            return null;
        }

        return (
            <div className={cx(createAlertContainerStyles(theme))}>
                <p className={cx(createAlertTitleStyles(theme))}>❌ {error.message || 'An error occurred'}</p>
                {onClearError && (
                    <button onClick={onClearError} className={cx(createButtonStyles(theme))}>
                        Dismiss
                    </button>
                )}
            </div>
        );
    };

    /**
     * Render method selection
     */
    private renderMethodSelection = (): ReactNode => {
        const { theme, availableMethods = [], onMethodSelect } = this.props;

        if (!theme) {
            throw new Error('MFAVerification requires a theme prop');
        }

        return (
            <div className={cx(createMFAVerificationContainerStyles(theme))}>
                <h2 className={cx(createMFAVerificationTitleStyles(theme))}>
                    🔐 Verify Your Identity
                </h2>
                <p className={cx(createMFAVerificationDescriptionStyles(theme))}>
                    Choose a method to verify your identity:
                </p>

                <div className={cx(createMethodOptionStyles(theme))}>
                    {availableMethods.map((method) => (
                        <button
                            key={method.type}
                            onClick={() => onMethodSelect?.(method)}
                            className={cx(createMethodOptionStyles(theme))}
                            type="button"
                        >
                            <div className={cx(createMethodIconStyles(theme))}>{method.icon}</div>
                            <div className={cx(createMethodNameStyles(theme))}>
                                <h3>{method.name}</h3>
                                <p className={cx(createMethodDescriptionStyles(theme))}>
                                    {method.description}
                                </p>
                            </div>
                            <div>→</div>
                        </button>
                    ))}
                </div>
            </div>
        );
    };

    /**
     * Render verification interface
     */
    private renderVerificationInterface = (): ReactNode => {
        const {
            theme,
            selectedMethod,
            verificationData,
            verificationAttempts = 0,
            onVerificationDataChange,
            onVerificationAttempt
        } = this.props;

        if (!theme || !selectedMethod || !verificationData) {
            return null;
        }

        return (
            <div className={cx(createMFAVerificationContainerStyles(theme))}>
                <div className={cx(createBackButtonStyles(theme))}>
                    <button onClick={() => { }} className={cx(createButtonStyles(theme))} type="button">
                        ← Back
                    </button>
                    <h2 className={cx(createMFAVerificationTitleStyles(theme))}>
                        Verify with {selectedMethod.name}
                    </h2>
                </div>

                {selectedMethod.type === 'totp' && (
                    <div>
                        <p className={cx(createMFAVerificationDescriptionStyles(theme))}>
                            Enter 6-digit code from your authenticator app:
                        </p>
                        <input
                            type="text"
                            value={verificationData.totpCode}
                            onChange={(e) => onVerificationDataChange?.('totpCode', e.target.value.replace(/\D/g, ''))}
                            placeholder="000000"
                            maxLength={6}
                            autoFocus
                            className={cx(createInputStyles(theme))}
                        />
                        {verificationAttempts > 0 && (
                            <p className={cx(createWarningTextStyles(theme))}>
                                ⚠️ Attempts remaining: {3 - verificationAttempts}
                            </p>
                        )}
                        <button
                            onClick={onVerificationAttempt}
                            disabled={verificationData.totpCode.length !== 6}
                            className={cx(createButtonStyles(theme))}
                            type="button"
                        >
                            Verify Code
                        </button>
                    </div>
                )}

                {selectedMethod.type === 'sms' && (
                    <div>
                        <p className={cx(createMFAVerificationDescriptionStyles(theme))}>
                            Enter 6-digit code sent to your phone:
                        </p>
                        <input
                            type="text"
                            value={verificationData.smsCode}
                            onChange={(e) => onVerificationDataChange?.('smsCode', e.target.value.replace(/\D/g, ''))}
                            placeholder="000000"
                            maxLength={6}
                            autoFocus
                            className={cx(createInputStyles(theme))}
                        />
                        {verificationAttempts > 0 && (
                            <p className={cx(createWarningTextStyles(theme))}>
                                ⚠️ Attempts remaining: {3 - verificationAttempts}
                            </p>
                        )}
                        <button
                            onClick={onVerificationAttempt}
                            disabled={verificationData.smsCode.length !== 6}
                            className={cx(createButtonStyles(theme))}
                            type="button"
                        >
                            Verify Code
                        </button>
                    </div>
                )}

                {selectedMethod.type === 'backup_code' && (
                    <div>
                        <div className={cx(createWarningTextStyles(theme))}>
                            <h4>⚠️ Use Backup Code</h4>
                            <p>
                                Backup codes can only be used once. Each code is 8 characters long.
                            </p>
                        </div>
                        <input
                            type="text"
                            value={verificationData.backupCode}
                            onChange={(e) => onVerificationDataChange?.('backupCode', e.target.value.toUpperCase())}
                            placeholder="XXXXXXXX"
                            maxLength={8}
                            autoFocus
                            className={cx(createInputStyles(theme))}
                        />
                        {verificationAttempts > 0 && (
                            <p className={cx(createWarningTextStyles(theme))}>
                                ⚠️ Attempts remaining: {3 - verificationAttempts}
                            </p>
                        )}
                        <button
                            onClick={onVerificationAttempt}
                            disabled={verificationData.backupCode.length !== 8}
                            className={cx(createButtonStyles(theme))}
                            type="button"
                        >
                            Use Backup Code
                        </button>
                    </div>
                )}

                {selectedMethod.type === 'biometric' && (
                    <div>
                        <div className={cx(createInfoContainerStyles(theme))}>
                            <div className={cx(createInfoIconStyles(theme))}>👆</div>
                            <h3 className={cx(createInfoTitleStyles(theme))}>Biometric Authentication</h3>
                            <p className={cx(createInfoMessageStyles(theme))}>
                                Place your finger on sensor or look at your camera
                            </p>
                        </div>
                        {verificationAttempts > 0 && (
                            <p className={cx(createWarningTextStyles(theme))}>
                                ⚠️ Attempts remaining: {3 - verificationAttempts}
                            </p>
                        )}
                        <button
                            onClick={onVerificationAttempt}
                            className={cx(createButtonStyles(theme))}
                            type="button"
                        >
                            Start Biometric Scan
                        </button>
                    </div>
                )}

                {selectedMethod.type === 'security_key' && (
                    <div>
                        <div className={cx(createSuccessContainerStyles(theme))}>
                            <div className={cx(createSuccessIconStyles(theme))}>🔐</div>
                            <h3 className={cx(createSuccessTitleStyles(theme))}>Security Key Authentication</h3>
                            <p className={cx(createSuccessMessageStyles(theme))}>
                                Insert your security key and touch it when prompted
                            </p>
                        </div>
                        {verificationAttempts > 0 && (
                            <p className={cx(createWarningTextStyles(theme))}>
                                ⚠️ Attempts remaining: {3 - verificationAttempts}
                            </p>
                        )}
                        <button
                            onClick={onVerificationAttempt}
                            className={cx(createButtonStyles(theme))}
                            type="button"
                        >
                            Use Security Key
                        </button>
                    </div>
                )}

                {selectedMethod.type === 'email' && (
                    <div>
                        <p className={cx(createMFAVerificationDescriptionStyles(theme))}>
                            Enter 6-digit code sent to your email:
                        </p>
                        <input
                            type="text"
                            value={verificationData.emailCode}
                            onChange={(e) => onVerificationDataChange?.('emailCode', e.target.value.replace(/\D/g, ''))}
                            placeholder="000000"
                            maxLength={6}
                            autoFocus
                            className={cx(createInputStyles(theme))}
                        />
                        {verificationAttempts > 0 && (
                            <p className={cx(createWarningTextStyles(theme))}>
                                ⚠️ Attempts remaining: {3 - verificationAttempts}
                            </p>
                        )}
                        <button
                            onClick={onVerificationAttempt}
                            disabled={verificationData.emailCode.length !== 6}
                            className={cx(createButtonStyles(theme))}
                            type="button"
                        >
                            Verify Code
                        </button>
                    </div>
                )}
            </div>
        );
    };

    /**
     * Main render method
     */
    render(): ReactNode {
        const { theme, testId, className, isLoading, hasError, currentStep } = this.props;

        if (!theme) {
            throw new Error('MFAVerification requires a theme prop');
        }

        return (
            <div
                data-testid={testId}
                className={className}
            >
                {isLoading && this.renderLoadingState()}
                {hasError && this.renderErrorState()}
                {!isLoading && !hasError && currentStep === 'method-selection' && this.renderMethodSelection()}
                {!isLoading && !hasError && currentStep === 'verification' && this.renderVerificationInterface()}
            </div>
        );
    }
}

export default MFAVerification;
