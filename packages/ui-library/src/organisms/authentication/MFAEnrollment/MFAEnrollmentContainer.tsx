import React, { PureComponent, ReactNode } from 'react';
import { IMFAEnrollmentData, IMFAEnrollmentProps, MFAMethod } from './interfaces/IMFAEnrollment';
import MFAEnrollment from '../MFAEnrollment';

/**
 * MFA Enrollment Container State
 */
interface IMFAEnrollmentContainerState {
    selectedMethod?: MFAMethod | null;
    currentStep?: 'selection' | 'setup' | 'verification' | 'complete';
    enrollmentData?: IMFAEnrollmentData;
    isLoading?: boolean;
    error?: string | null;
}

/**
 * MFA Enrollment Container Component
 * 
 * Container component that manages all business logic for MFA enrollment,
 * including method selection, setup, verification, and completion.
 * Follows enterprise PureComponent pattern with state management.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class MFAEnrollmentContainer extends PureComponent<IMFAEnrollmentProps, IMFAEnrollmentContainerState> {
    static displayName = 'MFAEnrollmentContainer';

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
     * Get initial state for component
     */
    state: IMFAEnrollmentContainerState = {
        selectedMethod: 'totp' as MFAMethod, // Default to first available method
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

    /**
     * Handle method selection
     */
    private handleMethodSelect = (method: MFAMethod): void => {
        this.setState({ selectedMethod: method, currentStep: 'setup' });

        if (this.props.onMethodSelect) {
            this.props.onMethodSelect(method);
        }
    };

    /**
     * Handle enrollment data change
     */
    private handleEnrollmentDataChange = (field: keyof IMFAEnrollmentData, value: any): void => {
        this.setState(prevState => ({
            enrollmentData: {
                ...prevState.enrollmentData!,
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

        this.setState({ isLoading: true, error: null });

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));

            if (selectedMethod === 'backup_codes' && enrollmentData) {
                // Generate backup codes
                const codes = Array.from({ length: 10 }, () =>
                    Math.random().toString(36).substring(2, 10).toUpperCase()
                );
                this.setState(prevState => ({
                    enrollmentData: {
                        ...prevState.enrollmentData!,
                        backupCodes: codes
                    }
                }));
            }

            this.setState({ currentStep: 'verification' });
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Enrollment failed';
            this.setState({ error: errorMessage });
            if (onError) {
                onError(err instanceof Error ? err : new Error(errorMessage));
            }
        } finally {
            this.setState({ isLoading: false });
        }
    };

    /**
     * Handle verification submission
     */
    private handleVerificationSubmit = async (): Promise<void> => {
        const { onEnrollmentComplete, onError } = this.props;
        const { selectedMethod, enrollmentData } = this.state;

        this.setState({ isLoading: true, error: null });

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

            this.setState({ currentStep: 'complete' });
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Verification failed';
            this.setState({ error: errorMessage });
            if (onError) {
                onError(err instanceof Error ? err : new Error(errorMessage));
            }
        } finally {
            this.setState({ isLoading: false });
        }
    };

    /**
     * Clear error
     */
    private clearError = (): void => {
        this.setState({ error: null });
    };

    /**
     * Main render method
     */
    render(): ReactNode {
        const { theme, availableMethods = ['totp', 'sms', 'backup_codes'], showBackupCodes = true, requireVerification = true } = this.props;
        const { selectedMethod, currentStep, enrollmentData, isLoading, error } = this.state;

        if (!theme) {
            throw new Error('MFAEnrollmentContainer requires a theme prop');
        }

        const filteredMethods = this.mfaMethods.filter(method =>
            availableMethods.includes(method.id) &&
            (method.id !== 'backup_codes' || showBackupCodes)
        );

        return (
            <MFAEnrollment
                theme={theme}
                availableMethods={availableMethods}
                showBackupCodes={showBackupCodes}
                requireVerification={requireVerification}
                currentStep={currentStep}
                enrollmentData={enrollmentData}
                isLoading={isLoading}
                error={error}
                onMethodSelect={this.handleMethodSelect}
                onEnrollmentDataChange={this.handleEnrollmentDataChange}
                onEnrollmentSubmit={this.handleEnrollmentSubmit}
                onVerificationSubmit={this.handleVerificationSubmit}
                userId={this.props.userId}
                onEnrollmentComplete={this.props.onEnrollmentComplete}
                onError={this.props.onError}
            />
        );
    }
}

export default MFAEnrollmentContainer;
