/**
 * MFA Enrollment Component - Pure UI Component
 * 
 * Pure MFA enrollment component that renders UI without internal state management.
 * All business logic is handled by MFAEnrollmentContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * MFA method types
 */
export type MFAMethod = 'totp' | 'sms' | 'backup_codes' | 'biometric' | 'security_key';

/**
 * MFA enrollment data interface
 */
export interface IMFAEnrollmentData {
    /** Phone number for SMS */
    phoneNumber?: string;
    /** TOTP code */
    totpCode?: string;
    /** SMS verification code */
    smsCode?: string;
    /** Generated backup codes */
    backupCodes?: string[];
    /** Biometric data */
    biometricData?: any;
    /** Security key data */
    securityKeyData?: any;
}

/**
 * MFA enrollment component props interface
 */
export interface IMFAEnrollmentProps {
    /** Available MFA methods */
    availableMethods?: MFAMethod[];
    /** Show backup codes option */
    showBackupCodes?: boolean;
    /** Currently selected method */
    selectedMethod?: MFAMethod | null;
    /** Current enrollment step */
    currentStep?: 'selection' | 'setup' | 'verification' | 'complete';
    /** Enrollment data */
    enrollmentData?: IMFAEnrollmentData;
    /** Loading state */
    isLoading?: boolean;
    /** Error message */
    error?: string | null;
    /** Method selection handler */
    onMethodSelect?: (method: MFAMethod) => void;
    /** Enrollment data change handler */
    onEnrollmentDataChange?: (field: keyof IMFAEnrollmentData, value: any) => void;
    /** Enrollment submit handler */
    onEnrollmentSubmit?: () => Promise<void>;
    /** Verification submit handler */
    onVerificationSubmit?: () => Promise<void>;
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;
    /** Additional CSS class name */
    className?: string;
    /** Test ID for testing */
    testId?: string;
}

/**
 * MFA Enrollment Pure Component
 * 
 * Renders MFA enrollment without internal state management.
 * All business logic is handled by container component.
 */
export class MFAEnrollment extends PureComponent<IMFAEnrollmentProps> {
    static displayName = 'MFAEnrollment';

    static defaultProps: Partial<IMFAEnrollmentProps> = {
        availableMethods: ['totp', 'sms', 'backup_codes'],
        showBackupCodes: true,
        currentStep: 'selection',
        isLoading: false
    };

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
        const {
            theme,
            availableMethods = ['totp', 'sms', 'backup_codes'],
            showBackupCodes = true,
            onMethodSelect
        } = this.props;

        const selectionStyles = css`
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.lg};
      padding: ${theme.spacing.xl};
    `;

        const titleStyles = css`
      font-size: ${theme.typography.fontSize.xl};
      font-weight: ${theme.typography.fontWeightBold};
      color: ${theme.colors.text.primary};
      margin-bottom: ${theme.spacing.sm};
    `;

        const descriptionStyles = css`
      font-size: ${theme.typography.fontSize.md};
      color: ${theme.colors.text.secondary};
      margin-bottom: ${theme.spacing.lg};
    `;

        const methodGridStyles = css`
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: ${theme.spacing.md};
    `;

        const methodOptionStyles = css`
      display: flex;
      align-items: flex-start;
      gap: ${theme.spacing.md};
      padding: ${theme.spacing.lg};
      border: 1px solid ${theme.colors.border.light};
      border-radius: ${theme.radius.md};
      background: ${theme.colors.background.primary};
      cursor: pointer;
      transition: ${theme.transitions.fast};

      &:hover {
        border-color: ${theme.colors.brand[500]};
        background: ${theme.colors.background.secondary};
      }
    `;

        const iconStyles = css`
      font-size: ${theme.typography.fontSize.xxl};
      line-height: 1;
    `;

        const methodNameStyles = css`
      font-size: ${theme.typography.fontSize.lg};
      font-weight: ${theme.typography.fontWeightMedium};
      color: ${theme.colors.text.primary};
      margin-bottom: ${theme.spacing.xs};
    `;

        const methodDescriptionStyles = css`
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.secondary};
      line-height: 1.4;
    `;

        const filteredMethods = this.mfaMethods.filter(method =>
            availableMethods.includes(method.id) &&
            (method.id !== 'backup_codes' || showBackupCodes)
        );

        return (
            <div className={selectionStyles}>
                <h2 className={titleStyles}>
                    Choose Authentication Method
                </h2>
                <p className={descriptionStyles}>
                    Select how you want to verify your identity
                </p>
                <div className={methodGridStyles}>
                    {filteredMethods.map(method => (
                        <button
                            key={method.id}
                            className={methodOptionStyles}
                            onClick={() => onMethodSelect?.(method.id)}
                            type="button"
                        >
                            <span className={iconStyles}>{method.icon}</span>
                            <div>
                                <div className={methodNameStyles}>{method.name}</div>
                                <div className={methodDescriptionStyles}>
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
        const {
            theme,
            selectedMethod,
            enrollmentData,
            onEnrollmentDataChange,
            onEnrollmentSubmit
        } = this.props;

        if (!theme || !selectedMethod || !enrollmentData) {
            return null;
        }

        const formStyles = css`
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.lg};
      padding: ${theme.spacing.xl};
    `;

        const titleStyles = css`
      font-size: ${theme.typography.fontSize.xl};
      font-weight: ${theme.typography.fontWeightBold};
      color: ${theme.colors.text.primary};
      margin-bottom: ${theme.spacing.lg};
    `;

        const inputGroupStyles = css`
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.sm};
    `;

        const labelStyles = css`
      font-size: ${theme.typography.fontSize.md};
      font-weight: ${theme.typography.fontWeightMedium};
      color: ${theme.colors.text.primary};
      margin-bottom: ${theme.spacing.xs};
    `;

        const inputStyles = css`
      padding: ${theme.spacing.md};
      border: 1px solid ${theme.colors.border.light};
      border-radius: ${theme.radius.md};
      font-size: ${theme.typography.fontSize.md};
      color: ${theme.colors.text.primary};
      background: ${theme.colors.background.primary};

      &:focus {
        outline: none;
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 2px ${theme.colors.brand[100]};
      }
    `;

        const buttonStyles = css`
      padding: ${theme.spacing.md} ${theme.spacing.xl};
      background: ${theme.colors.brand[500]};
      color: ${theme.colors.white};
      border: none;
      border-radius: ${theme.radius.md};
      font-size: ${theme.typography.fontSize.md};
      font-weight: ${theme.typography.fontWeightMedium};
      cursor: pointer;
      transition: ${theme.transitions.fast};

      &:hover {
        background: ${theme.colors.brand[600]};
      }
    `;

        return (
            <div className={formStyles}>
                <h2 className={titleStyles}>
                    Setup {this.mfaMethods.find(m => m.id === selectedMethod)?.name}
                </h2>

                {selectedMethod === 'sms' && (
                    <div className={inputGroupStyles}>
                        <label className={labelStyles}>Phone Number</label>
                        <input
                            className={inputStyles}
                            type="tel"
                            value={enrollmentData.phoneNumber || ''}
                            onChange={(e) => onEnrollmentDataChange?.('phoneNumber', e.target.value)}
                            placeholder="+1 (555) 123-4567"
                        />
                    </div>
                )}

                {selectedMethod === 'totp' && (
                    <div className={inputGroupStyles}>
                        <label className={labelStyles}>Enter TOTP Code</label>
                        <input
                            className={inputStyles}
                            type="text"
                            value={enrollmentData.totpCode || ''}
                            onChange={(e) => onEnrollmentDataChange?.('totpCode', e.target.value)}
                            placeholder="000000"
                            maxLength={6}
                        />
                    </div>
                )}

                <button className={buttonStyles} onClick={onEnrollmentSubmit} type="button">
                    Continue
                </button>
            </div>
        );
    };

    /**
     * Render verification step
     */
    private renderVerification = (): ReactNode => {
        const {
            theme,
            selectedMethod,
            enrollmentData,
            onEnrollmentDataChange,
            onVerificationSubmit
        } = this.props;

        if (!theme || !selectedMethod || !enrollmentData) {
            return null;
        }

        const formStyles = css`
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.lg};
      padding: ${theme.spacing.xl};
    `;

        const titleStyles = css`
      font-size: ${theme.typography.fontSize.xl};
      font-weight: ${theme.typography.fontWeightBold};
      color: ${theme.colors.text.primary};
      margin-bottom: ${theme.spacing.lg};
    `;

        const inputGroupStyles = css`
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.sm};
    `;

        const labelStyles = css`
      font-size: ${theme.typography.fontSize.md};
      font-weight: ${theme.typography.fontWeightMedium};
      color: ${theme.colors.text.primary};
      margin-bottom: ${theme.spacing.xs};
    `;

        const inputStyles = css`
      padding: ${theme.spacing.md};
      border: 1px solid ${theme.colors.border.light};
      border-radius: ${theme.radius.md};
      font-size: ${theme.typography.fontSize.md};
      color: ${theme.colors.text.primary};
      background: ${theme.colors.background.primary};

      &:focus {
        outline: none;
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 2px ${theme.colors.brand[100]};
      }
    `;

        const buttonStyles = css`
      padding: ${theme.spacing.md} ${theme.spacing.xl};
      background: ${theme.colors.brand[500]};
      color: ${theme.colors.white};
      border: none;
      border-radius: ${theme.radius.md};
      font-size: ${theme.typography.fontSize.md};
      font-weight: ${theme.typography.fontWeightMedium};
      cursor: pointer;
      transition: ${theme.transitions.fast};

      &:hover {
        background: ${theme.colors.brand[600]};
      }
    `;

        return (
            <div className={formStyles}>
                <h2 className={titleStyles}>
                    Verify {this.mfaMethods.find(m => m.id === selectedMethod)?.name}
                </h2>

                {selectedMethod === 'sms' && (
                    <div className={inputGroupStyles}>
                        <label className={labelStyles}>Enter SMS Code</label>
                        <input
                            className={inputStyles}
                            type="text"
                            value={enrollmentData.smsCode || ''}
                            onChange={(e) => onEnrollmentDataChange?.('smsCode', e.target.value)}
                            placeholder="Enter 6-digit code"
                            maxLength={6}
                        />
                    </div>
                )}

                <button className={buttonStyles} onClick={onVerificationSubmit} type="button">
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

        const completeStyles = css`
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: ${theme.spacing.lg};
      padding: ${theme.spacing.xl};
      text-align: center;
    `;

        const successIconStyles = css`
      font-size: ${theme.typography.fontSize['4xl']};
      color: ${theme.colors.semantic.success};
      margin-bottom: ${theme.spacing.md};
    `;

        const successTitleStyles = css`
      font-size: ${theme.typography.fontSize.xl};
      font-weight: ${theme.typography.fontWeightBold};
      color: ${theme.colors.text.primary};
      margin-bottom: ${theme.spacing.sm};
    `;

        const successMessageStyles = css`
      font-size: ${theme.typography.fontSize.md};
      color: ${theme.colors.text.secondary};
      line-height: 1.5;
    `;

        return (
            <div className={completeStyles}>
                <div className={successIconStyles}>✓</div>
                <h2 className={successTitleStyles}>Setup Complete</h2>
                <p className={successMessageStyles}>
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

        const loadingStyles = css`
      display: flex;
      justify-content: center;
      align-items: center;
      padding: ${theme.spacing.xl};
      font-size: ${theme.typography.fontSize.lg};
      color: ${theme.colors.text.secondary};
    `;

        return (
            <div className={loadingStyles}>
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

        const errorStyles = css`
      padding: ${theme.spacing.md};
      background: ${theme.colors.semantic.error}20 || '#fef2f2'};
      border: 1px solid ${theme.colors.semantic.error}40 || '#fca5a5'};
      border-radius: ${theme.radius.md};
      color: ${theme.colors.semantic.error};
      font-size: ${theme.typography.fontSize.md};
      margin-bottom: ${theme.spacing.md};
    `;

        return (
            <div className={errorStyles}>
                <div>Error: {error}</div>
            </div>
        );
    };

    /**
     * Main render method
     */
    override render(): ReactNode {
        const {
            theme,
            className,
            testId,
            currentStep = 'selection',
            isLoading = false,
            error = null
        } = this.props;

        if (!theme) {
            throw new Error('MFAEnrollment component requires a theme prop');
        }

        const containerStyles = css`
      position: relative;
      display: flex;
      flex-direction: column;
      min-height: 400px;
    `;

        return (
            <div
                className={cx(containerStyles, className)}
                data-testid={testId || 'mfa-enrollment'}
            >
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