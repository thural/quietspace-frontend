import { cx } from '@emotion/css';
import { PureComponent, ReactNode } from 'react';
import { IMFAEnrollmentData, IMFAEnrollmentProps, MFAMethod } from './interfaces/IMFAEnrollment';
import {
    createButtonStyles,
    createCompleteStyles,
    createEnrollmentFormStyles,
    createErrorStyles,
    createInputStyles,
    createLoadingStyles,
    createMFAEnrollmentContainerStyles,
    createMFAEnrollmentDescriptionStyles,
    createMFAEnrollmentTitleStyles,
    createMethodIconStyles,
    createMethodNameStyles,
    createMethodOptionStyles,
    createMethodSelectionStyles,
    createSelectedMethodStyles,
    createSuccessIconStyles,
    createSuccessMessageStyles,
    createSuccessTitleStyles
} from "./styles/MFAEnrollment.styles";

/**
 * Extended props for MFAEnrollment presentational component
 */
interface IMFAEnrollmentPresentationalProps extends IMFAEnrollmentProps {
    selectedMethod?: MFAMethod | null;
    currentStep?: 'selection' | 'setup' | 'verification' | 'complete';
    enrollmentData?: IMFAEnrollmentData;
    isLoading?: boolean;
    error?: string | null;
    onMethodSelect?: (method: MFAMethod) => void;
    onEnrollmentDataChange?: (field: keyof IMFAEnrollmentData, value: any) => void;
    onEnrollmentSubmit?: () => Promise<void>;
    onVerificationSubmit?: () => Promise<void>;
}

/**
 * MFAEnrollment presentational component for multi-factor authentication setup.
 * 
 * Pure component that handles only UI rendering without business logic.
 * All state and business logic is managed by MFAEnrollmentContainer.
 */
export class MFAEnrollment extends PureComponent<IMFAEnrollmentPresentationalProps> {
    static displayName = 'MFAEnrollment';

    /**
     * MFA methods configuration
     */
    private readonly mfaMethods = [
        {
            id: 'totp' as MFAMethod,
            name: 'Authenticator App',
            description: 'Use TOTP app like Google Authenticator',
            icon: '📱'
        },
        {
            id: 'sms' as MFAMethod,
            name: 'SMS Verification',
            description: 'Receive verification codes via SMS',
            icon: '💬'
        },
        {
            id: 'backup_codes' as MFAMethod,
            name: 'Backup Codes',
            description: 'Generate one-time backup codes',
            icon: '🔑'
        },
        {
            id: 'biometric' as MFAMethod,
            name: 'Biometric',
            description: 'Use fingerprint or face recognition',
            icon: '👆'
        },
        {
            id: 'security_key' as MFAMethod,
            name: 'Security Key',
            description: 'Use hardware security key like YubiKey',
            icon: '🔐'
        }
    ];

    /**
     * Render method selection step
     */
    private renderMethodSelection = (): ReactNode => {
        const { theme, availableMethods = ['totp', 'sms', 'backup_codes'], showBackupCodes = true, onMethodSelect } = this.props;

        if (!theme) {
            throw new Error('MFAEnrollment requires a theme prop');
        }

        const filteredMethods = this.mfaMethods.filter(method =>
            availableMethods.includes(method.id) &&
            (method.id !== 'backup_codes' || showBackupCodes)
        );

        return (
            <div className={cx(createMethodSelectionStyles(theme))}>
                <h2 className={cx(createMFAEnrollmentTitleStyles(theme))}>
                    Choose Authentication Method
                </h2>
                <p className={cx(createMFAEnrollmentDescriptionStyles(theme))}>
                    Select how you want to verify your identity
                </p>
                <div className={cx(createMethodOptionStyles(theme))}>
                    {filteredMethods.map(method => (
                        <button
                            key={method.id}
                            className={cx(createSelectedMethodStyles(theme))}
                            onClick={() => onMethodSelect?.(method.id)}
                            type="button"
                        >
                            <span className={cx(createMethodIconStyles(theme))}>{method.icon}</span>
                            <div>
                                <div className={cx(createMethodNameStyles(theme))}>{method.name}</div>
                                <div className={cx(createMFAEnrollmentDescriptionStyles(theme))}>
                                    {method.description}
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        );
    };

    /**
     * Render setup form step
     */
    private renderSetupForm = (): ReactNode => {
        const { theme, selectedMethod, enrollmentData, onEnrollmentDataChange, onEnrollmentSubmit } = this.props;

        if (!theme || !selectedMethod || !enrollmentData) {
            return null;
        }

        return (
            <div className={cx(createEnrollmentFormStyles(theme))}>
                <h2 className={cx(createMFAEnrollmentTitleStyles(theme))}>
                    Setup {this.mfaMethods.find(m => m.id === selectedMethod)?.name}
                </h2>

                {selectedMethod === 'sms' && (
                    <div className={cx(createInputStyles(theme))}>
                        <label>Phone Number</label>
                        <input
                            type="tel"
                            value={enrollmentData.phoneNumber}
                            onChange={(e) => onEnrollmentDataChange?.('phoneNumber', e.target.value)}
                            placeholder="+1 (555) 123-4567"
                        />
                    </div>
                )}

                {selectedMethod === 'totp' && (
                    <div className={cx(createInputStyles(theme))}>
                        <label>Enter TOTP Code</label>
                        <input
                            type="text"
                            value={enrollmentData.totpCode}
                            onChange={(e) => onEnrollmentDataChange?.('totpCode', e.target.value)}
                            placeholder="000000"
                            maxLength={6}
                        />
                    </div>
                )}

                <button
                    className={cx(createButtonStyles(theme))}
                    onClick={onEnrollmentSubmit}
                    type="button"
                >
                    Continue
                </button>
            </div>
        );
    };

    /**
     * Render verification step
     */
    private renderVerification = (): ReactNode => {
        const { theme, selectedMethod, enrollmentData, onEnrollmentDataChange, onVerificationSubmit } = this.props;

        if (!theme || !selectedMethod || !enrollmentData) {
            return null;
        }

        return (
            <div className={cx(createEnrollmentFormStyles(theme))}>
                <h2 className={cx(createMFAEnrollmentTitleStyles(theme))}>
                    Verify {this.mfaMethods.find(m => m.id === selectedMethod)?.name}
                </h2>

                {selectedMethod === 'sms' && (
                    <div className={cx(createInputStyles(theme))}>
                        <label>Enter SMS Code</label>
                        <input
                            type="text"
                            value={enrollmentData.smsCode}
                            onChange={(e) => onEnrollmentDataChange?.('smsCode', e.target.value)}
                            placeholder="Enter 6-digit code"
                            maxLength={6}
                        />
                    </div>
                )}

                {selectedMethod === 'backup_codes' && (
                    <div className={cx(createCompleteStyles(theme))}>
                        <div className={cx(createSuccessIconStyles(theme))}>✓</div>
                        <h3 className={cx(createSuccessTitleStyles(theme))}>Backup Codes Generated</h3>
                        <p className={cx(createSuccessMessageStyles(theme))}>
                            Save these codes in a secure location:
                        </p>
                        <div className={cx(createInputStyles(theme))}>
                            {enrollmentData.backupCodes.map((code, index) => (
                                <div key={index}>{code}</div>
                            ))}
                        </div>
                    </div>
                )}

                <button
                    className={cx(createButtonStyles(theme))}
                    onClick={onVerificationSubmit}
                    type="button"
                >
                    Verify
                </button>
            </div>
        );
    };

    /**
     * Render completion step
     */
    private renderComplete = (): ReactNode => {
        const { theme } = this.props;

        if (!theme) {
            return null;
        }

        return (
            <div className={cx(createCompleteStyles(theme))}>
                <div className={cx(createSuccessIconStyles(theme))}>✓</div>
                <h2 className={cx(createSuccessTitleStyles(theme))}>Setup Complete</h2>
                <p className={cx(createSuccessMessageStyles(theme))}>
                    Your MFA method has been successfully configured.
                </p>
            </div>
        );
    };

    /**
     * Render loading state
     */
    private renderLoading = (): ReactNode => {
        const { theme } = this.props;

        if (!theme) {
            return null;
        }

        return (
            <div className={cx(createLoadingStyles(theme))}>
                <div>Loading...</div>
            </div>
        );
    };

    /**
     * Render error state
     */
    private renderError = (): ReactNode => {
        const { theme, error } = this.props;

        if (!theme || !error) {
            return null;
        }

        return (
            <div className={cx(createErrorStyles(theme))}>
                <div>Error: {error}</div>
            </div>
        );
    };

    /**
     * Main render method
     */
    render(): ReactNode {
        const { theme, currentStep = 'selection', isLoading, error } = this.props;

        if (!theme) {
            throw new Error('MFAEnrollment requires a theme prop');
        }

        return (
            <div className={cx(createMFAEnrollmentContainerStyles(theme))}>
                {error && this.renderError()}
                {isLoading ? this.renderLoading() : (
                    <>
                        {currentStep === 'selection' && this.renderMethodSelection()}
                        {currentStep === 'setup' && this.renderSetupForm()}
                        {currentStep === 'verification' && this.renderVerification()}
                        {currentStep === 'complete' && this.renderComplete()}
                    </>
                )}
            </div>
        );
    }
}

export default MFAEnrollment;
