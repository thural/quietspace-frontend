import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import React from 'react';
import { getColor, getRadius, getSpacing, getTypography } from '../../../utils';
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
    createSelectedMethodStyles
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
     * Create theme object for styles
     */
    private createTheme = (): ThemeTokens => {
        return {
            colors: {
                brand: {
                    50: '#eff6ff',
                    100: '#dbeafe',
                    200: '#bfdbfe',
                    300: '#93c5fd',
                    400: '#60a5fa',
                    500: '#3b82f6',
                    600: '#2563eb',
                    700: '#1d4ed8',
                    800: '#1e40af',
                    900: '#172554',
                    950: '#172554'
                },
                semantic: {
                    success: '#28a745',
                    warning: '#ffc107',
                    error: '#dc3545',
                    info: '#17a2b8',
                    error20: '#fee2e2',
                    error60: '#fca5a5',
                    error80: '#b91c1c'
                },
                neutral: {
                    50: '#f8fafc',
                    100: '#f1f5f9',
                    200: '#e2e8f0',
                    300: '#cbd5e1',
                    400: '#94a3b8',
                    500: '#64748b',
                    600: '#475569',
                    700: '#374151',
                    800: '#1f2937',
                    900: '#111827',
                    950: '#111827'
                },
                background: {
                    primary: '#ffffff',
                    secondary: '#f8f9fa',
                    tertiary: '#f1f3f4'
                },
                text: {
                    primary: '#212529',
                    secondary: '#6c757d',
                    tertiary: '#868e96',
                    inverse: '#ffffff'
                },
                border: {
                    light: '#e5e7eb',
                    medium: '#d1d5db',
                    dark: '#4b5563'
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
                },
                lineHeight: {
                    tight: '1.25',
                    normal: '1.5',
                    relaxed: '1.75'
                },
                letterSpacing: {
                    tight: '-0.025em',
                    normal: '0',
                    wide: '0.025em'
                }
            },
            radius: {
                none: '0',
                sm: '0.125rem',
                md: '0.375rem',
                lg: '0.5rem',
                xl: '0.75rem',
                full: '9999px'
            },
            shadows: {
                sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                md: '0 4px 6px -1px rgba(0, 0, 0, 0.07), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.04)',
                xl: '0 20px 25px -5px rgba(0, 0, 0, 0.15), 0 10px 15px -4px rgba(0, 0, 0, 0.06)'
            },
            breakpoints: {
                xs: '0px',
                sm: '640px',
                md: '768px',
                lg: '1024px',
                xl: '1280px'
            },
            border: {
                light: '#dee2e6',
                medium: '#ced4da',
                dark: '#495057'
            },
            size: {
                xs: '0.75rem',
                sm: '0.875rem',
                md: '1rem',
                lg: '1.125rem',
                xl: '1.25rem'
            },
            animation: {
                duration: {
                    fast: '150ms',
                    normal: '200ms',
                    slow: '300ms'
                },
                easing: {
                    ease: 'ease-in-out',
                    easeIn: 'ease-in',
                    easeOut: 'ease-out'
                }
            }
        } as unknown as ThemeTokens;
    };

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

        const inputStyles = `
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

        const buttonStyles = `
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
                            onChange={(e) => this.handleEnrollmentDataChange('totpCode', e.target.value)}
                            className={inputStyles}
                            maxLength={6}
                        />
                        <button
                            onClick={this.handleEnrollmentSubmit}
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
                                onChange={(e) => this.handleEnrollmentDataChange('countryCode', e.target.value)}
                                className={inputStyles}
                                style={{ flex: 0.3 }}
                            />
                            <input
                                type="tel"
                                placeholder="Phone number"
                                value={enrollmentData.phoneNumber}
                                onChange={(e) => this.handleEnrollmentDataChange('phoneNumber', e.target.value)}
                                className={inputStyles}
                                style={{ flex: 1 }}
                            />
                        </div>
                        <button
                            onClick={this.handleEnrollmentSubmit}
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
                            onClick={this.handleEnrollmentSubmit}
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
                            onClick={this.handleEnrollmentSubmit}
                            disabled={isLoading}
                            className={buttonStyles}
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

        const inputStyles = `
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

        const buttonStyles = `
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
                        onClick={this.handleVerificationSubmit}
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
                <p>Enter verification code to complete setup:</p>
                <input
                    type="text"
                    placeholder="Enter verification code"
                    value={selectedMethod === 'sms' ? enrollmentData.smsCode : enrollmentData.totpCode}
                    onChange={(e) => this.handleEnrollmentDataChange(
                        selectedMethod === 'sms' ? 'smsCode' : 'totpCode',
                        e.target.value
                    )}
                    className={inputStyles}
                    maxLength={6}
                />
                <button
                    onClick={this.handleVerificationSubmit}
                    disabled={isLoading}
                    className={buttonStyles}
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
            <div style={{ textAlign: 'center', padding: getSpacing(theme, 'xl') }}>
                <div style={{ fontSize: '3rem', marginBottom: getSpacing(theme, 'md') }}>✅</div>
                <h3>MFA Enrollment Complete!</h3>
                <p>Your account is now protected with {selectedMethod}.</p>
            </div>
        );
    };

    /**
     * Main render method using BaseClassComponent pattern
     */
    protected renderContent(): React.ReactNode {
        const { currentStep, error, isLoading } = this.state;
        const theme = this.createTheme();

        if (error) {
            return (
                <div className={createMFAEnrollmentContainerStyles(theme)}>
                    <div className={createErrorStyles(theme)}>
                        <h3>Error</h3>
                        <p>{error}</p>
                        <button onClick={() => this.safeSetState({ error: null })} style={{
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

                {currentStep === 'selection' && this.renderMethodSelection(theme)}
                {currentStep === 'setup' && this.renderSetupForm(theme)}
                {currentStep === 'verification' && this.renderVerification(theme)}
                {currentStep === 'complete' && this.renderComplete(theme)}
            </div>
        );
    }
}

export default MFAEnrollment;