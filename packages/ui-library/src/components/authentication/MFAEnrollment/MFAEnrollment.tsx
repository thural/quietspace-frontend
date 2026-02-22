import React from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius } from '../../../utils';
import { IMFAEnrollmentProps, IMFAEnrollmentState, MFAMethod, IMFAEnrollmentData } from './interfaces/IMFAEnrollment';
import {
    createMFAEnrollmentContainerStyles,
    createMFAEnrollmentTitleStyles,
    createMFAEnrollmentDescriptionStyles,
    createMethodSelectionStyles,
    createMethodOptionStyles,
    createSelectedMethodStyles,
    createMethodIconStyles,
    createMethodNameStyles,
    createEnrollmentFormStyles,
    createLoadingStyles,
    createErrorStyles
} from "./styles/MFAEnrollment.styles";

/**
 * MFAEnrollment component for multi-factor authentication setup.
 * 
 * Converted to functional component following enterprise patterns with proper
 * interface/style separation and theme integration.
 */
const MFAEnrollment: React.FC<IMFAEnrollmentProps> = (props) => {
    const {
        userId,
        availableMethods = ['totp', 'sms', 'backup_codes'],
        showBackupCodes = true,
        requireVerification = true,
        onMethodSelect,
        onEnrollmentComplete,
        onError
    } = props;

    const [selectedMethod, setSelectedMethod] = React.useState<MFAMethod | null>(null);
    const [currentStep, setCurrentStep] = React.useState<'selection' | 'setup' | 'verification' | 'complete'>('selection');
    const [enrollmentData, setEnrollmentData] = React.useState<IMFAEnrollmentData>({
        totpCode: '',
        smsCode: '',
        phoneNumber: '',
        countryCode: '+1',
        backupCodes: [],
        biometricData: null,
        securityKeyData: null
    });
    const [isLoading, setIsLoading] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);

    // Create theme object for styles
    const theme: ThemeTokens = {
        colors: {
            primary: '#007bff',
            secondary: '#6c757d',
            success: '#28a745',
            warning: '#ffc107',
            danger: '#dc3545',
            info: '#17a2b8',
            light: '#f8f9fa',
            dark: '#343a40',
            background: {
                primary: '#ffffff',
                secondary: '#f8f9fa'
            },
            text: {
                primary: '#212529',
                secondary: '#6c757d',
                inverse: '#ffffff'
            },
            border: {
                primary: '#dee2e6',
                secondary: '#ced4da'
            },
            error: {
                primary: '#dc3545'
            }
        },
        spacing: {
            xs: '0.25rem',
            sm: '0.5rem',
            md: '1rem',
            lg: '1.5rem',
            xl: '2rem'
        },
        typography: {
            fontFamily: {
                primary: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
            },
            fontSize: {
                h2: '1.5rem',
                md: '1rem'
            },
            fontWeight: {
                bold: '600',
                medium: '500',
                regular: '400'
            }
        },
        radius: {
            lg: '0.5rem',
            md: '0.375rem'
        }
    } as ThemeTokens;

    const mfaMethods = [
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

    const handleMethodSelect = (method: MFAMethod) => {
        setSelectedMethod(method);
        setCurrentStep('setup');
        if (onMethodSelect) {
            onMethodSelect(method);
        }
    };

    const handleEnrollmentDataChange = (field: keyof IMFAEnrollmentData, value: any) => {
        setEnrollmentData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleEnrollmentSubmit = async () => {
        setIsLoading(true);
        setError(null);

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));

            if (selectedMethod === 'backup_codes') {
                // Generate backup codes
                const codes = Array.from({ length: 10 }, () =>
                    Math.random().toString(36).substring(2, 10).toUpperCase()
                );
                setEnrollmentData(prev => ({ ...prev, backupCodes: codes }));
            }

            setCurrentStep('verification');
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Enrollment failed';
            setError(errorMessage);
            if (onError) {
                onError(err instanceof Error ? err : new Error(errorMessage));
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleVerificationSubmit = async () => {
        setIsLoading(true);
        setError(null);

        try {
            // Simulate verification
            await new Promise(resolve => setTimeout(resolve, 1000));

            if (onEnrollmentComplete) {
                await onEnrollmentComplete({
                    method: selectedMethod,
                    userId,
                    enrollmentData
                });
            }

            setCurrentStep('complete');
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Verification failed';
            setError(errorMessage);
            if (onError) {
                onError(err instanceof Error ? err : new Error(errorMessage));
            }
        } finally {
            setIsLoading(false);
        }
    };

    const renderMethodSelection = () => {
        const filteredMethods = mfaMethods.filter(method =>
            availableMethods.includes(method.id) &&
            (method.id !== 'backup_codes' || showBackupCodes)
        );

        return (
            <div className={createMethodSelectionStyles(theme)}>
                {filteredMethods.map(method => (
                    <div
                        key={method.id}
                        className={`${createMethodOptionStyles(theme)} ${selectedMethod === method.id ? createSelectedMethodStyles(theme) : ''
                            }`}
                        onClick={() => handleMethodSelect(method.id)}
                        style={{ cursor: 'pointer' }}
                    >
                        <div className={createMethodIconStyles(theme)}>{method.icon}</div>
                        <div className={createMethodNameStyles(theme)}>{method.name}</div>
                    </div>
                ))}
            </div>
        );
    };

    const renderSetupForm = () => {
        if (!selectedMethod) return null;

        const inputStyles = css`
            width: 100%;
            padding: ${getSpacing(theme, 'md')};
            border: 1px solid ${getColor(theme, 'border.primary')};
            border-radius: ${getRadius(theme, 'md')};
            font-size: ${getTypography(theme, 'fontSize.md')};

            &:focus {
                outline: none;
                border-color: ${getColor(theme, 'primary')};
                box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
            }
        `;

        const buttonStyles = css`
            width: 100%;
            padding: ${getSpacing(theme, 'md')};
            background-color: ${getColor(theme, 'primary')};
            color: white;
            border: none;
            border-radius: ${getRadius(theme, 'md')};
            font-size: ${getTypography(theme, 'fontSize.md')};
            font-weight: ${getTypography(theme, 'fontWeight.medium')};
            cursor: pointer;
            transition: background-color 0.2s ease;

            &:hover:not(:disabled) {
                background-color: #0056b3;
            }

            &:disabled {
                background-color: ${getColor(theme, 'secondary')};
                cursor: not-allowed;
            }
        `;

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
                            onChange={(e) => handleEnrollmentDataChange('totpCode', e.target.value)}
                            className={inputStyles}
                            maxLength={6}
                        />
                        <button
                            onClick={handleEnrollmentSubmit}
                            disabled={isLoading || !enrollmentData.totpCode}
                            className={buttonStyles}
                        >
                            {isLoading ? 'Setting up...' : 'Setup TOTP'}
                        </button>
                    </div>
                );

            case 'sms':
                return (
                    <div className={createEnrollmentFormStyles(theme)}>
                        <h3>Setup SMS Verification</h3>
                        <div style={{ display: 'flex', gap: getSpacing(theme, 'sm') }}>
                            <input
                                type="text"
                                placeholder="Country code"
                                value={enrollmentData.countryCode}
                                onChange={(e) => handleEnrollmentDataChange('countryCode', e.target.value)}
                                className={inputStyles}
                                style={{ flex: 0.3 }}
                            />
                            <input
                                type="tel"
                                placeholder="Phone number"
                                value={enrollmentData.phoneNumber}
                                onChange={(e) => handleEnrollmentDataChange('phoneNumber', e.target.value)}
                                className={inputStyles}
                                style={{ flex: 1 }}
                            />
                        </div>
                        <button
                            onClick={handleEnrollmentSubmit}
                            disabled={isLoading || !enrollmentData.phoneNumber}
                            className={buttonStyles}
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
                            onClick={handleEnrollmentSubmit}
                            disabled={isLoading}
                            className={buttonStyles}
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
                            onClick={handleEnrollmentSubmit}
                            disabled={isLoading}
                            className={buttonStyles}
                        >
                            {isLoading ? 'Setting up...' : 'Setup'}
                        </button>
                    </div>
                );
        }
    };

    const renderVerification = () => {
        const inputStyles = css`
            width: 100%;
            padding: ${getSpacing(theme, 'md')};
            border: 1px solid ${getColor(theme, 'border.primary')};
            border-radius: ${getRadius(theme, 'md')};
            font-size: ${getTypography(theme, 'fontSize.md')};

            &:focus {
                outline: none;
                border-color: ${getColor(theme, 'primary')};
                box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
            }
        `;

        const buttonStyles = css`
            width: 100%;
            padding: ${getSpacing(theme, 'md')};
            background-color: ${getColor(theme, 'primary')};
            color: white;
            border: none;
            border-radius: ${getRadius(theme, 'md')};
            font-size: ${getTypography(theme, 'fontSize.md')};
            font-weight: ${getTypography(theme, 'fontWeight.medium')};
            cursor: pointer;
            transition: background-color 0.2s ease;

            &:hover:not(:disabled) {
                background-color: #0056b3;
            }

            &:disabled {
                background-color: ${getColor(theme, 'secondary')};
                cursor: not-allowed;
            }
        `;

        if (selectedMethod === 'backup_codes' && enrollmentData.backupCodes.length > 0) {
            return (
                <div className={createEnrollmentFormStyles(theme)}>
                    <h3>Save Your Backup Codes</h3>
                    <p>Save these codes in a secure location. Each code can only be used once.</p>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: getSpacing(theme, 'sm'),
                        backgroundColor: getColor(theme, 'background.secondary'),
                        padding: getSpacing(theme, 'md'),
                        borderRadius: getRadius(theme, 'md'),
                        fontFamily: 'monospace',
                        fontSize: '0.9rem'
                    }}>
                        {enrollmentData.backupCodes.map((code, index) => (
                            <div key={index}>{code}</div>
                        ))}
                    </div>
                    <button
                        onClick={handleVerificationSubmit}
                        disabled={isLoading}
                        className={buttonStyles}
                    >
                        {isLoading ? 'Saving...' : 'I Have Saved These Codes'}
                    </button>
                </div>
            );
        }

        return (
            <div className={createEnrollmentFormStyles(theme)}>
                <h3>Verify {selectedMethod}</h3>
                <p>Enter the verification code to complete setup:</p>
                <input
                    type="text"
                    placeholder="Enter verification code"
                    value={selectedMethod === 'sms' ? enrollmentData.smsCode : enrollmentData.totpCode}
                    onChange={(e) => handleEnrollmentDataChange(
                        selectedMethod === 'sms' ? 'smsCode' : 'totpCode',
                        e.target.value
                    )}
                    className={inputStyles}
                    maxLength={6}
                />
                <button
                    onClick={handleVerificationSubmit}
                    disabled={isLoading}
                    className={buttonStyles}
                >
                    {isLoading ? 'Verifying...' : 'Verify'}
                </button>
            </div>
        );
    };

    const renderComplete = () => {
        return (
            <div style={{ textAlign: 'center', padding: getSpacing(theme, 'xl') }}>
                <div style={{ fontSize: '3rem', marginBottom: getSpacing(theme, 'md') }}>✅</div>
                <h3>MFA Enrollment Complete!</h3>
                <p>Your account is now protected with {selectedMethod}.</p>
            </div>
        );
    };

    if (error) {
        return (
            <div className={createMFAEnrollmentContainerStyles(theme)}>
                <div className={createErrorStyles(theme)}>
                    <h3>Error</h3>
                    <p>{error}</p>
                    <button onClick={() => setError(null)} style={{
                        padding: `${getSpacing(theme, 'sm')} ${getSpacing(theme, 'md')}`,
                        backgroundColor: getColor(theme, 'primary'),
                        color: 'white',
                        border: 'none',
                        borderRadius: getRadius(theme, 'md'),
                        cursor: 'pointer'
                    }}>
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
                    <div style={{ fontSize: '2rem', marginBottom: getSpacing(theme, 'md') }}>⏳</div>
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

            {currentStep === 'selection' && renderMethodSelection()}
            {currentStep === 'setup' && renderSetupForm()}
            {currentStep === 'verification' && renderVerification()}
            {currentStep === 'complete' && renderComplete()}
        </div>
    );
};

export default MFAEnrollment;