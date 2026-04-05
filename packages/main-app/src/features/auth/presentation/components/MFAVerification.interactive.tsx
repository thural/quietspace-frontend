/**
 * Interactive MFAVerification Component
 * 
 * Extends base MFA verification with comprehensive interaction patterns
 * for maximum reusability across different authentication contexts.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import React, { PureComponent, ReactNode } from 'react';
import BaseMFAVerification from './MFAVerification.base';
import type { 
    IInteractiveMFAVerificationProps, 
    MFAMethod, 
    MFAMethodConfig,
    IMFAVerificationRequest,
    IMFAVerificationResponse 
} from './interfaces/IMFAVerification.base';

/**
 * Interactive MFAVerification class component
 * Extends base verification with interaction handlers
 */
class InteractiveMFAVerification extends PureComponent<IInteractiveMFAVerificationProps, {
    currentMethod: MFAMethod | null;
    verificationCode: string;
    backupCode: string;
    verificationAttempts: number;
    isVerifying: boolean;
    canResend: boolean;
    resendTimer: number;
    resendInterval: NodeJS.Timeout | null;
}> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IInteractiveMFAVerificationProps> = {
        maxAttempts: 3,
        resendTimeout: 60,
        className: '',
        testId: 'mfa-verification'
    };

    /**
     * Constructor with proper initialization
     * @param {IInteractiveMFAVerificationProps} props - Component props
     */
    constructor(props: IInteractiveMFAVerificationProps) {
        super(props);

        this.state = {
            currentMethod: props.currentMethod || null,
            verificationCode: props.verificationCode || '',
            backupCode: props.backupCode || '',
            verificationAttempts: props.verificationAttempts || 0,
            isVerifying: props.isVerifying || false,
            canResend: props.canResend !== false,
            resendTimer: props.resendTimer || 0,
            resendInterval: null
        };
    }

    /**
     * Component lifecycle - setup timers
     */
    public override componentDidMount(): void {
        const { resendTimer } = this.state;
        
        if (resendTimer > 0) {
            this.startResendTimer();
        }
    }

    /**
     * Component lifecycle - cleanup timers
     */
    public override componentWillUnmount(): void {
        this.clearResendTimer();
    }

    /**
     * Component lifecycle - handle prop changes
     */
    public override componentDidUpdate(prevProps: IInteractiveMFAVerificationProps): void {
        if (prevProps.currentMethod !== this.props.currentMethod) {
            this.setState({ currentMethod: this.props.currentMethod || null });
        }
        
        if (prevProps.verificationCode !== this.props.verificationCode) {
            this.setState({ verificationCode: this.props.verificationCode || '' });
        }
        
        if (prevProps.backupCode !== this.props.backupCode) {
            this.setState({ backupCode: this.props.backupCode || '' });
        }
    }

    /**
     * Starts resend countdown timer
     */
    private startResendTimer = (): void => {
        const { resendTimeout } = this.props;
        
        this.clearResendTimer();
        
        const interval = setInterval(() => {
            this.setState(prevState => {
                if (prevState.resendTimer <= 1) {
                    this.clearResendTimer();
                    return { resendTimer: 0, canResend: true };
                }
                return { resendTimer: prevState.resendTimer - 1 };
            });
        }, 1000);
        
        this.setState({ resendInterval: interval });
    };

    /**
     * Clears resend timer
     */
    private clearResendTimer = (): void => {
        if (this.state.resendInterval) {
            clearInterval(this.state.resendInterval);
            this.setState({ resendInterval: null });
        }
    };

    /**
     * Handles verification code change
     * @param {string} code - New verification code
     */
    protected handleCodeChange = (code: string): void => {
        const { onCodeChange } = this.props;
        
        this.setState({ verificationCode: code });
        
        if (onCodeChange) {
            onCodeChange(code);
        }
    };

    /**
     * Handles backup code change
     * @param {string} code - New backup code
     */
    protected handleBackupCodeChange = (code: string): void => {
        const { onBackupCodeChange } = this.props;
        
        this.setState({ backupCode: code });
        
        if (onBackupCodeChange) {
            onBackupCodeChange(code);
        }
    };

    /**
     * Handles method selection
     * @param {MFAMethod} method - Selected method
     */
    protected handleMethodSelect = (method: MFAMethod): void => {
        const { onMethodSelect, verificationService, userId, onVerificationAttempt } = this.props;
        
        this.setState({
            currentMethod: method,
            verificationCode: '',
            backupCode: '',
            verificationAttempts: 0,
            isVerifying: false,
            canResend: true,
            resendTimer: 0
        });
        
        // Clear existing timer
        this.clearResendTimer();
        
        if (onMethodSelect) {
            onMethodSelect(method);
        }
        
        // Initiate verification if service is available
        if (verificationService) {
            verificationService.initiateVerification(userId, method)
                .catch(error => {
                    console.error('Failed to initiate verification:', error);
                });
        }
        
        if (onVerificationAttempt) {
            onVerificationAttempt(0);
        }
    };

    /**
     * Handles verification submission
     * @param {string} code - Verification code
     */
    protected handleVerify = async (code: string): Promise<void> => {
        const { 
            userId, 
            verificationService, 
            onVerify, 
            onVerificationComplete, 
            onVerificationError,
            maxAttempts,
            onVerificationAttempt
        } = this.props;
        const { currentMethod, verificationAttempts } = this.state;
        
        if (!currentMethod) {
            return;
        }
        
        try {
            this.setState({ isVerifying: true, error: null });
            
            // Call external verify handler if provided
            if (onVerify) {
                await onVerify(code, currentMethod);
                return;
            }
            
            // Verify using service or mock
            let response: IMFAVerificationResponse;
            
            if (verificationService) {
                const request: IMFAVerificationRequest = {
                    userId,
                    method: currentMethod,
                    code
                };
                response = await verificationService.verify(request);
            } else {
                response = await this.mockVerification(code, currentMethod);
            }
            
            if (response.success) {
                // Verification successful
                if (onVerificationComplete) {
                    onVerificationComplete(response);
                }
            } else {
                // Verification failed
                const newAttempts = verificationAttempts + 1;
                this.setState({ 
                    verificationAttempts: newAttempts,
                    isVerifying: false,
                    error: response.error || 'Invalid verification code'
                });
                
                if (onVerificationAttempt) {
                    onVerificationAttempt(newAttempts);
                }
                
                // Check max attempts
                if (maxAttempts && newAttempts >= maxAttempts) {
                    if (onVerificationError) {
                        onVerificationError(new Error('Maximum verification attempts exceeded'));
                    }
                }
            }
            
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Verification failed';
            this.setState({
                isVerifying: false,
                error: errorMessage
            });
            
            if (onVerificationError && error instanceof Error) {
                onVerificationError(error);
            }
        }
    };

    /**
     * Mock verification for development
     * @param {string} code - Verification code
     * @param {MFAMethod} method - Verification method
     * @returns {Promise<IMFAVerificationResponse>} Verification response
     */
    private mockVerification = async (code: string, method: MFAMethod): Promise<IMFAVerificationResponse> => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Mock validation
        if (code === '123456' || code === '654321') {
            return {
                success: true,
                token: 'mock-verification-token',
                data: { method, verifiedAt: new Date().toISOString() }
            };
        }
        
        return {
            success: false,
            error: 'Invalid verification code'
        };
    };

    /**
     * Handles resend code
     */
    protected handleResend = (): void => {
        const { userId, verificationService, onResend, resendTimeout } = this.props;
        const { currentMethod } = this.state;
        
        if (!currentMethod) {
            return;
        }
        
        this.setState({ canResend: false, resendTimer: resendTimeout });
        this.startResendTimer();
        
        if (onResend) {
            onResend();
        }
        
        // Resend code using service
        if (verificationService) {
            verificationService.resendCode(userId, currentMethod)
                .catch(error => {
                    console.error('Failed to resend code:', error);
                });
        }
    };

    /**
     * Handles back to method selection
     */
    protected handleBack = (): void => {
        const { onBack } = this.props;
        
        this.clearResendTimer();
        this.setState({
            currentMethod: null,
            verificationCode: '',
            backupCode: '',
            verificationAttempts: 0,
            isVerifying: false,
            canResend: true,
            resendTimer: 0
        });
        
        if (onBack) {
            onBack();
        }
    };

    /**
     * Renders verification interface for specific method
     * @param {MFAMethod} method - Verification method
     * @returns {ReactNode} Verification UI
     */
    protected renderVerificationInterface = (method: MFAMethod): ReactNode => {
        const { verificationCode, backupCode, isVerifying, error, verificationAttempts, canResend, resendTimer } = this.state;
        const { maxAttempts } = this.props;
        
        const containerStyles = `
            display: flex;
            flex-direction: column;
            gap: 16px;
            padding: 24px;
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            max-width: 400px;
            margin: 0 auto;
        `;

        const inputStyles = `
            padding: 12px;
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            font-size: 16px;
            outline: none;
            transition: border-color 0.2s ease;
            width: 100%;
        `;

        const buttonStyles = `
            background: #007bff;
            color: #ffffff;
            border: none;
            padding: 12px 24px;
            border-radius: 8px;
            font-size: 16px;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.2s ease;
        `;

        const disabledButtonStyles = `
            background: #6c757d;
            cursor: not-allowed;
        `;

        const backButtonStyles = `
            background: transparent;
            color: #007bff;
            border: 1px solid #007bff;
            padding: 8px 16px;
            border-radius: 8px;
            font-size: 14px;
            cursor: pointer;
            transition: all 0.2s ease;
        `;

        const errorStyles = `
            color: #dc3545;
            font-size: 14px;
            text-align: center;
        `;

        const attemptsStyles = `
            color: #6c757d;
            font-size: 12px;
            text-align: center;
        `;

        return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <input
                    type="text"
                    placeholder="Enter verification code"
                    value={verificationCode}
                    onChange={(e) => this.handleCodeChange(e.target.value)}
                    style={inputStyles}
                    aria-label="Verification code"
                    disabled={isVerifying}
                />

                {method === 'backup_code' && (
                    <input
                        type="text"
                        placeholder="Enter backup code"
                        value={backupCode}
                        onChange={(e) => this.handleBackupCodeChange(e.target.value)}
                        style={inputStyles}
                        aria-label="Backup code"
                        disabled={isVerifying}
                    />
                )}

                {error && (
                    <div style={errorStyles}>{error}</div>
                )}

                {maxAttempts && (
                    <div style={attemptsStyles}>
                        Attempts: {verificationAttempts} / {maxAttempts}
                    </div>
                )}

                <button
                    style={{
                        ...buttonStyles,
                        ...(isVerifying || !verificationCode.trim() ? disabledButtonStyles : {})
                    }}
                    onClick={() => this.handleVerify(verificationCode)}
                    disabled={isVerifying || !verificationCode.trim()}
                    type="button"
                >
                    {isVerifying ? 'Verifying...' : 'Verify'}
                </button>

                {(method === 'sms' || method === 'totp') && (
                    <button
                        style={backButtonStyles}
                        onClick={this.handleResend}
                        disabled={!canResend}
                        type="button"
                    >
                        {canResend ? 'Resend Code' : `Resend in ${resendTimer}s`}
                    </button>
                )}

                <button
                    style={backButtonStyles}
                    onClick={this.handleBack}
                    type="button"
                >
                    ← Back to methods
                </button>
            </div>
        );
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public override render(): ReactNode {
        const { className, testId, showMethodSelection } = this.props;
        const { currentMethod } = this.state;

        return (
            <div className={className} data-testid={testId}>
                <BaseMFAVerification
                    {...this.props}
                    showMethodSelection={showMethodSelection && !currentMethod}
                    onMethodSelect={this.handleMethodSelect}
                />
                
                {currentMethod && this.renderVerificationInterface(currentMethod)}
            </div>
        );
    }
}

export default InteractiveMFAVerification;
