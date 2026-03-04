import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';
import { IMFAMethod, IMFAVerificationData, IMFAVerificationProps, IMFAVerificationState } from './interfaces/IMFAVerification';
import MFAVerification from './MFAVerification';

/**
 * MFA Verification Container State
 */
interface IMFAVerificationContainerState extends IMFAVerificationState {
    isMounted?: boolean;
    hasError?: boolean;
    error?: Error | null;
}

/**
 * MFA Verification Container Component
 * 
 * Container component that manages all business logic for MFA verification,
 * including method selection, verification attempts, and completion.
 * Follows enterprise PureComponent pattern with state management.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class MFAVerificationContainer extends PureComponent<IMFAVerificationProps & { theme: ThemeTokens }, IMFAVerificationContainerState> {
    static displayName = 'MFAVerificationContainer';

    /**
     * MFA methods configuration
     */
    private readonly availableMethods: IMFAMethod[] = [
        {
            type: 'totp',
            name: 'Authenticator App',
            description: 'Use TOTP app like Google Authenticator',
            icon: '📱'
        },
        {
            type: 'sms',
            name: 'SMS Verification',
            description: 'Receive verification codes via SMS',
            icon: '💬'
        },
        {
            type: 'backup_code',
            name: 'Backup Code',
            description: 'Use one-time backup code',
            icon: '🔑'
        },
        {
            type: 'email',
            name: 'Email Verification',
            description: 'Receive verification codes via email',
            icon: '📧'
        },
        {
            type: 'biometric',
            name: 'Biometric',
            description: 'Use fingerprint or face recognition',
            icon: '👆'
        },
        {
            type: 'security_key',
            name: 'Security Key',
            description: 'Use hardware security key like YubiKey',
            icon: '🔐'
        }
    ];

    /**
     * Get initial state for component
     */
    state: IMFAVerificationContainerState = {
        isMounted: false,
        isLoading: true,
        hasError: false,
        error: null,
        selectedMethod: { type: 'totp', name: 'TOTP', description: 'Time-based one-time password', icon: '🔢' },
        currentStep: 'method-selection',
        verificationData: {
            totpCode: '',
            smsCode: '',
            backupCode: '',
            emailCode: '',
            biometricData: null,
            securityKeyData: null
        },
        verificationAttempts: 0,
        isVerifying: false,
        challengeData: null
    };

    /**
     * Initialize MFA verification
     */
    private initializeMFAVerification = async (): Promise<void> => {
        try {
            this.setState({ isLoading: true, hasError: false, error: null });

            // Simulate API call to create challenge
            await new Promise(resolve => setTimeout(resolve, 1000));

            const currentMethod = this.state.selectedMethod;
            const challengeData = { challengeId: 'temp-challenge', expiresAt: Date.now() + 300000 };

            this.setState({
                selectedMethod: currentMethod,
                challengeData,
                currentStep: currentMethod ? 'verification' : 'method-selection',
                isLoading: false
            });

        } catch (error) {
            this.setState({
                hasError: true,
                error: error as Error,
                isLoading: false
            });
        }
    };

    /**
     * Handle method selection
     */
    private handleMethodSelect = (method: IMFAMethod): void => {
        this.setState({
            selectedMethod: method,
            currentStep: 'verification',
            verificationData: {
                totpCode: '',
                smsCode: '',
                backupCode: '',
                emailCode: '',
                biometricData: null,
                securityKeyData: null
            }
        });

        if (this.props.onMethodSelected) {
            this.props.onMethodSelected(method);
        }
    };

    /**
     * Handle verification data change
     */
    private handleVerificationDataChange = (field: keyof IMFAVerificationData, value: any): void => {
        this.setState(prevState => ({
            verificationData: {
                ...prevState.verificationData,
                [field]: value
            }
        }));
    };

    /**
     * Handle verification attempt
     */
    private handleVerificationAttempt = async (): Promise<void> => {
        const { onVerificationComplete, onError, maxAttempts = 3 } = this.props;
        const { selectedMethod, verificationData, verificationAttempts } = this.state;

        if (verificationAttempts >= maxAttempts) {
            const error = new Error('Maximum verification attempts exceeded');
            this.setState({ hasError: true, error });
            if (onError) {
                onError(error);
            }
            return;
        }

        this.setState({ isVerifying: true, hasError: false, error: null });

        try {
            // Simulate verification API call
            await new Promise(resolve => setTimeout(resolve, 2000));

            let isValid = false;

            // Simulate validation based on method
            switch (selectedMethod?.type) {
                case 'totp':
                    isValid = verificationData.totpCode === '123456';
                    break;
                case 'sms':
                    isValid = verificationData.smsCode === '654321';
                    break;
                case 'backup_code':
                    isValid = verificationData.backupCode === 'BACKUP123';
                    break;
                case 'email':
                    isValid = verificationData.emailCode === 'EMAIL789';
                    break;
                default:
                    isValid = false;
            }

            if (isValid) {
                this.setState({ currentStep: 'complete', isVerifying: false });
                if (onVerificationComplete) {
                    onVerificationComplete(true);
                }
            } else {
                const newAttempts = verificationAttempts + 1;
                const error = new Error(`Invalid verification code. Attempts remaining: ${maxAttempts - newAttempts}`);

                this.setState({
                    verificationAttempts: newAttempts,
                    hasError: true,
                    error,
                    isVerifying: false
                });

                if (onError) {
                    onError(error);
                }
            }

        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Verification failed';
            this.setState({
                hasError: true,
                error: error as Error,
                isVerifying: false
            });
            if (onError) {
                onError(error as Error);
            }
        }
    };

    /**
     * Clear error
     */
    private clearError = (): void => {
        this.setState({ hasError: false, error: null });
    };

    /**
     * Component did mount
     */
    componentDidMount(): void {
        this.setState({ isMounted: true });
        this.initializeMFAVerification();
    }

    /**
     * Component will unmount
     */
    componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Main render method
     */
    render(): ReactNode {
        const {
            testId,
            className,
            theme,
            userId,
            onVerificationComplete,
            allowMethodSelection = true,
            requiredMethods = ['totp', 'sms']
        } = this.props;
        const {
            selectedMethod,
            currentStep,
            verificationData,
            isLoading,
            isVerifying,
            hasError,
            error,
            verificationAttempts
        } = this.state;

        // Filter available methods based on required methods
        const filteredMethods = this.availableMethods.filter(method =>
            requiredMethods.includes(method.type)
        );

        return (
            <MFAVerification
                testId={testId}
                className={className}
                theme={theme}
                userId={userId}
                onVerificationComplete={onVerificationComplete}
                selectedMethod={selectedMethod}
                currentStep={currentStep}
                verificationData={verificationData}
                isLoading={isLoading}
                isVerifying={isVerifying}
                hasError={hasError}
                error={error}
                verificationAttempts={verificationAttempts}
                availableMethods={filteredMethods}
                allowMethodSelection={allowMethodSelection}
                onMethodSelect={this.handleMethodSelect}
                onVerificationDataChange={this.handleVerificationDataChange}
                onVerificationAttempt={this.handleVerificationAttempt}
                onClearError={this.clearError}
            />
        );
    }
}

export default MFAVerificationContainer;
