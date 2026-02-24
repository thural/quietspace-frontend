import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';
import React from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../base/BaseClassComponent';
import { IMFAEnrollmentData, IMFAEnrollmentProps, MFAMethod } from './interfaces/IMFAEnrollment';
import {
    createEnrollmentFormStyles,
    createErrorStyles,
    createLoadingStyles,
    createMFAEnrollmentContainerStyles,
    createMFAEnrollmentDescriptionStyles,
    createMFAEnrollmentTitleStyles,
    createMethodIconStyles,
    createMethodNameStyles,
    createMethodOptionStyles,
    createMethodSelectionStyles,
    createSelectedMethodStyles,
    createInputStyles,
    createButtonStyles,
    createCompleteStyles,
    createSuccessIconStyles,
    createSuccessTitleStyles,
    createSuccessMessageStyles
} from "./styles/MFAEnrollment.styles";

/**
 * MFA Enrollment Component State
 */
interface IMFAEnrollmentComponentState extends IBaseComponentState {
    selectedMethod?: MFAMethod | null;
    currentStep?: 'selection' | 'setup' | 'verification' | 'complete';
    enrollmentData?: IMFAEnrollmentData;
    isLoading?: boolean;
    error?: string | null;
}

/**
 * MFAEnrollment component for multi-factor authentication setup.
 * 
 * Converted to class-based architecture following enterprise patterns with proper
 * interface/style separation and theme integration.
 */
export class MFAEnrollment extends BaseClassComponent<IMFAEnrollmentProps, IMFAEnrollmentComponentState> {
    static displayName = 'MFAEnrollment';

    static defaultProps: Partial<IMFAEnrollmentProps> = {
        availableMethods: ['totp', 'sms', 'backup_codes'],
        showBackupCodes: true,
        requireVerification: true
    };

    /**
     * Get initial state for component
     */
    protected getInitialState(): Partial<IMFAEnrollmentComponentState> {
        return {
            selectedMethod: null,
            currentStep: 'selection',
            enrollmentData: {
                totpCode: '',
                smsCode: '',
                phoneNumber: '',
                countryCode: '+1',
                backupCodes: [],
                biometricData: null,
                securityKeyData: null
            },
            isLoading: false,
            error: null
        };
    }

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
     * Handle method selection
     */
    private handleMethodSelect = (method: MFAMethod): void => {
        this.safeSetState({ selectedMethod: method, currentStep: 'setup' });
        if (this.props.onMethodSelect) {
            this.props.onMethodSelect(method);
        }
    };

    /**
     * Handle enrollment data change
     */
    private handleEnrollmentDataChange = (field: keyof IMFAEnrollmentData, value: any): void => {
        this.safeSetState(prev => ({
            enrollmentData: {
                ...prev.enrollmentData!,
                [field]: value
            }
        }));
    };

    /**
     * Handle enrollment submission
     */
    private handleEnrollmentSubmit = async (): Promise<void> => {
        const { onEnrollmentComplete, onError } = this.props;
        const { selectedMethod, enrollmentData } = this.state;

        this.safeSetState({ isLoading: true, error: null });

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));

            if (selectedMethod === 'backup_codes' && enrollmentData) {
                // Generate backup codes
                const codes = Array.from({ length: 10 }, () =>
                    Math.random().toString(36).substring(2, 10).toUpperCase()
                );
                this.safeSetState(prev => ({
                    enrollmentData: {
                        ...prev.enrollmentData!,
                        backupCodes: codes
                    }
                }));
            }

            this.safeSetState({ currentStep: 'verification' });
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Enrollment failed';
            this.safeSetState({ error: errorMessage });
            if (onError) {
                onError(err instanceof Error ? err : new Error(errorMessage));
            }
        } finally {
            this.safeSetState({ isLoading: false });
        }
    };

    /**
     * Handle verification submission
     */
    private handleVerificationSubmit = async (): Promise<void> => {
        const { onEnrollmentComplete, onError } = this.props;
        const { selectedMethod, enrollmentData } = this.state;

        this.safeSetState({ isLoading: true, error: null });

        try {
            // Simulate verification
            await new Promise(resolve => setTimeout(resolve, 1000));

            if (onEnrollmentComplete) {
                await onEnrollmentComplete({
                    method: selectedMethod!,
                    userId: this.props.userId,
                    enrollmentData: enrollmentData!
                });
            }

            this.safeSetState({ currentStep: 'complete' });
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Verification failed';
            this.safeSetState({ error: errorMessage });
            if (onError) {
                onError(err instanceof Error ? err : new Error(errorMessage));
            }
        } finally {
            this.safeSetState({ isLoading: false });
        }
    };

    /**
     * Render method selection
     */
    private renderMethodSelection = (theme: ThemeTokens): React.ReactNode => {
        const { availableMethods = ['totp', 'sms', 'backup_codes'], showBackupCodes = true } = this.props;
        const { selectedMethod } = this.state;

        const filteredMethods = this.mfaMethods.filter(method =>
            availableMethods.includes(method.id) &&
            (method.id !== 'backup_codes' || showBackupCodes)
        );

        return (
            <div className={createMethodSelectionStyles(theme)}>
                {filteredMethods.map(method => (
                    <div
                        key={method.id}
                        className={cx(
                            createMethodOptionStyles(theme),
                            selectedMethod === method.id ? createSelectedMethodStyles(theme) : ''
                        )}
                        onClick={() => this.handleMethodSelect(method.id)}
                        style={{ cursor: 'pointer' }}
                    >
                        <div className={createMethodIconStyles(theme)}>{method.icon}</div>
                        <div className={createMethodNameStyles(theme)}>{method.name}</div>
                    </div>
                ))}
            </div>
        );
    };

    /**
     * Render setup form
     */
    private renderSetupForm = (theme: ThemeTokens): React.ReactNode => {
        const { selectedMethod, enrollmentData, isLoading } = this.state;

        if (!selectedMethod || !enrollmentData) return null;

        switch (selectedMethod) {
            case 'totp':
                return (
                    <div className={createEnrollmentFormStyles(theme)}>
                        <h3>Setup Authenticator App</h3>
                        <p>Scan this QR code with your authenticator app:</p>
                        <div style={{
                            width: '200px',
                            height: '200px',
                            backgroundColor: '#f0f0f0',
                            margin: '20px auto',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: '2px dashed #ccc'
                        }}>
                            QR Code Placeholder
                        </div>
                        <input
                            type="text"
                            placeholder="Enter 6-digit code"
                            value={enrollmentData.totpCode}
                            onChange={(e) => this.handleEnrollmentDataChange('totpCode', e.target.value)}
                            className={createInputStyles(theme)}
                            maxLength={6}
                        />
                        <button
                            onClick={this.handleEnrollmentSubmit}
                            disabled={isLoading || !enrollmentData.totpCode}
                            className={createButtonStyles(theme)}
                        >
                            {isLoading ? 'Setting up...' : 'Setup TOTP'}
                        </button>
                    </div>
                );

            case 'sms':
                return (
                    <div className={createEnrollmentFormStyles(theme)}>
                        <h3>Setup SMS Verification</h3>
                        <div style={{ display: 'flex', gap: theme.spacing.sm }}>
                            <input
                                type="text"
                                placeholder="Country code"
                                value={enrollmentData.countryCode}
                                onChange={(e) => this.handleEnrollmentDataChange('countryCode', e.target.value)}
                                className={createInputStyles(theme)}
                                style={{ flex: 0.3 }}
                            />
                            <input
                                type="tel"
                                placeholder="Phone number"
                                value={enrollmentData.phoneNumber}
                                onChange={(e) => this.handleEnrollmentDataChange('phoneNumber', e.target.value)}
                                className={createInputStyles(theme)}
                                style={{ flex: 1 }}
                            />
                        </div>
                        <button
                            onClick={this.handleEnrollmentSubmit}
                            disabled={isLoading || !enrollmentData.phoneNumber}
                            className={createButtonStyles(theme)}
                        >
                            {isLoading ? 'Sending code...' : 'Send SMS Code'}
                        </button>
                    </div>
                );

            case 'backup_codes':
                return (
                    <div className={createEnrollmentFormStyles(theme)}>
                        <h3>Generate Backup Codes</h3>
                        <p>Generate 10 one-time backup codes for account recovery.</p>
                        <button
                            onClick={this.handleEnrollmentSubmit}
                            disabled={isLoading}
                            className={createButtonStyles(theme)}
                        >
                            {isLoading ? 'Generating...' : 'Generate Codes'}
                        </button>
                    </div>
                );

            default:
                return (
                    <div className={createEnrollmentFormStyles(theme)}>
                        <h3>Setup {selectedMethod}</h3>
                        <p>This MFA method setup will be implemented soon.</p>
                        <button
                            onClick={this.handleEnrollmentSubmit}
                            disabled={isLoading}
                            className={createButtonStyles(theme)}
                        >
                            {isLoading ? 'Setting up...' : 'Setup'}
                        </button>
                    </div>
                );
        }
    };

    /**
     * Render verification
     */
    private renderVerification = (theme: ThemeTokens): React.ReactNode => {
        const { selectedMethod, enrollmentData, isLoading } = this.state;

        if (!selectedMethod || !enrollmentData) return null;

        if (selectedMethod === 'backup_codes' && enrollmentData.backupCodes.length > 0) {
            return (
                <div className={createEnrollmentFormStyles(theme)}>
                    <h3>Save Your Backup Codes</h3>
                    <p>Save these codes in a secure location. Each code can only be used once.</p>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: theme.spacing.sm,
                        backgroundColor: theme.colors.background.secondary,
                        padding: theme.spacing.md,
                        borderRadius: theme.radius.md,
                        fontFamily: 'monospace',
                        fontSize: '0.9rem'
                    }}>
                        {enrollmentData.backupCodes.map((code, index) => (
                            <div key={index}>{code}</div>
                        ))}
                    </div>
                    <button
                        onClick={this.handleVerificationSubmit}
                        disabled={isLoading}
                        className={createButtonStyles(theme)}
                    >
                        {isLoading ? 'Saving...' : 'I Have Saved These Codes'}
                    </button>
                </div>
            );
        }

        return (
            <div className={createEnrollmentFormStyles(theme)}>
                <h3>Verify {selectedMethod}</h3>
                <p>Enter verification code to complete setup:</p>
                <input
                    type="text"
                    placeholder="Enter verification code"
                    value={selectedMethod === 'sms' ? enrollmentData.smsCode : enrollmentData.totpCode}
                    onChange={(e) => this.handleEnrollmentDataChange(
                        selectedMethod === 'sms' ? 'smsCode' : 'totpCode',
                        e.target.value
                    )}
                    className={createInputStyles(theme)}
                    maxLength={6}
                />
                <button
                    onClick={this.handleVerificationSubmit}
                    disabled={isLoading}
                    className={createButtonStyles(theme)}
                >
                    {isLoading ? 'Verifying...' : 'Verify'}
                </button>
            </div>
        );
    };

    /**
     * Render complete state
     */
    private renderComplete = (theme: ThemeTokens): React.ReactNode => {
        const { selectedMethod } = this.state;

        return (
            <div className={createCompleteStyles(theme)}>
                <div className={createSuccessIconStyles(theme)}>✅</div>
                <h3 className={createSuccessTitleStyles(theme)}>MFA Enrollment Complete!</h3>
                <p className={createSuccessMessageStyles(theme)}>Your account is now protected with {selectedMethod}.</p>
            </div>
        );
    };

    /**
     * Main render method using BaseClassComponent pattern
     */
    protected renderContent(): React.ReactNode {
        const { currentStep, error, isLoading } = this.state;
        const theme = this.props.theme;

        if (error) {
            return (
                <div className={createMFAEnrollmentContainerStyles(theme)}>
                    <div className={createErrorStyles(theme)}>
                        <h3>Error</h3>
                        <p>{error}</p>
                        <button onClick={() => this.safeSetState({ error: null })} className={createButtonStyles(theme, 'secondary')}>
                            Try Again
                        </button>
                    </div>
                </div>
            );
        }

        if (isLoading) {
            return (
                <div className={createMFAEnrollmentContainerStyles(theme)}>
                    <div className={createLoadingStyles(theme)}>
                        <div style={{ fontSize: '2rem', marginBottom: theme.spacing.md }}>⏳</div>
                        <p>Loading...</p>
                    </div>
                </div>
            );
        }

        return (
            <div className={createMFAEnrollmentContainerStyles(theme)}>
                <h2 className={createMFAEnrollmentTitleStyles(theme)}>
                    {currentStep === 'selection' && 'Choose MFA Method'}
                    {currentStep === 'setup' && 'Setup MFA'}
                    {currentStep === 'verification' && 'Verify MFA'}
                    {currentStep === 'complete' && 'MFA Complete'}
                </h2>

                {currentStep === 'selection' && (
                    <p className={createMFAEnrollmentDescriptionStyles(theme)}>
                        Select a multi-factor authentication method to secure your account.
                    </p>
                )}

                {currentStep === 'selection' && this.renderMethodSelection(theme)}
                {currentStep === 'setup' && this.renderSetupForm(theme)}
                {currentStep === 'verification' && this.renderVerification(theme)}
                {currentStep === 'complete' && this.renderComplete(theme)}
            </div>
        );
    }
}

export default MFAEnrollment;