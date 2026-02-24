import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import React, { PureComponent, ReactNode } from 'react';

/**
 * MFA Method interface
 */
export interface IMFAMethod {
    type: string;
    name: string;
    description: string;
    icon: string;
}

/**
 * MFA Enrollment interface
 */
export interface IMFAEnrollment {
    id: string;
    method: IMFAMethod;
    status: 'active' | 'inactive' | 'disabled';
    metadata: {
        enrolledAt: string;
        lastUsed?: string;
    };
}

/**
 * Props for MFAVerification component
 */
export interface IMFAVerificationProps {
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;
    
    /** User ID for verification */
    userId: string;
    
    /** Required verification methods */
    requiredMethods?: string[];
    
    /** Available MFA methods */
    availableMethods?: IMFAMethod[];
    
    /** Current challenge data */
    currentChallenge?: any;
    
    /** Current verification method */
    currentMethod?: IMFAMethod;
    
    /** Loading state */
    isLoading?: boolean;
    
    /** Error state */
    error?: string;
    
    /** Verification attempts */
    verificationAttempts?: number;
    
    /** Success callback */
    onVerificationComplete?: (success: boolean) => void;
    
    /** Method selection callback */
    onMethodSelect?: (method: IMFAMethod) => void;
    
    /** Verification attempt callback */
    onVerifyAttempt?: (code: string) => Promise<boolean>;
    
    /** Resend code callback */
    onResendCode?: () => Promise<void>;
    
    /** Additional CSS class name */
    className?: string;
    
    /** Test ID for testing */
    testId?: string;
}

/**
 * State for MFAVerification component
 */
interface IMFAVerificationState {
    verificationCode: string;
    backupCode: string;
    isVerifying: boolean;
    isResending: boolean;
    canResend: boolean;
    resendTimer: number;
    resendInterval: NodeJS.Timeout | null;
}

/**
 * Creates styles for MFAVerification component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
const createMFAVerificationStyles = (theme: ThemeTokens): { [key: string]: string } => {
    return {
        container: css`
            font-family: ${theme.typography.fontFamily.sans[0]};
            background: ${theme.colors.background.primary};
            color: ${theme.colors.text.primary};
            max-width: 500px;
            margin: 0 auto;
        `,
        
        header: css`
            display: flex;
            align-items: center;
            gap: ${theme.spacing.sm};
            margin-bottom: ${theme.spacing.lg};
        `,
        
        backButton: css`
            background: none;
            border: none;
            font-size: ${theme.typography.fontSize.lg};
            cursor: pointer;
            color: ${theme.colors.text.secondary};
            padding: ${theme.spacing.xs};
            border-radius: ${theme.radius.sm};
            transition: color 0.2s ease-in-out;
            
            &:hover {
                color: ${theme.colors.text.primary};
            }
        `,
        
        title: css`
            font-size: ${theme.typography.fontSize.xl};
            font-weight: ${theme.typography.fontWeight.bold};
            margin: 0;
            color: ${theme.colors.text.primary};
        `,
        
        subtitle: css`
            color: ${theme.colors.text.secondary};
            margin-bottom: ${theme.spacing.lg};
        `,
        
        methodGrid: css`
            display: grid;
            gap: ${theme.spacing.sm};
        `,
        
        methodButton: css`
            border: 2px solid ${theme.colors.border.light};
            border-radius: ${theme.radius.lg};
            padding: ${theme.spacing.lg};
            cursor: pointer;
            transition: all 0.2s ease-in-out;
            background: ${theme.colors.background.primary};
            text-align: left;
            width: 100%;
            
            &:hover {
                border-color: ${theme.colors.brand[500]};
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            }
        `,
        
        methodContent: css`
            display: flex;
            align-items: center;
            gap: ${theme.spacing.md};
        `,
        
        methodIcon: css`
            font-size: 32px;
        `,
        
        methodInfo: css`
            flex: 1;
        `,
        
        methodName: css`
            margin: 0 0 4px 0;
            font-size: ${theme.typography.fontSize.lg};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${theme.colors.text.primary};
        `,
        
        methodDescription: css`
            margin: 0;
            color: ${theme.colors.text.secondary};
            font-size: ${theme.typography.fontSize.sm};
        `,
        
        methodArrow: css`
            font-size: ${theme.typography.fontSize.lg};
            color: ${theme.colors.text.secondary};
        `,
        
        input: css`
            width: 100%;
            padding: ${theme.spacing.md};
            border: 2px solid ${theme.colors.border.light};
            border-radius: ${theme.radius.md};
            font-size: ${theme.typography.fontSize.xl};
            text-align: center;
            letter-spacing: 0.5em;
            font-family: monospace;
            font-weight: ${theme.typography.fontWeight.semibold};
            background: ${theme.colors.background.secondary};
            color: ${theme.colors.text.primary};
            box-sizing: border-box;
            
            &:focus {
                outline: 2px solid ${theme.colors.brand[500]};
                outline-offset: 2px;
            }
        `,
        
        warningText: css`
            color: ${theme.colors.semantic.warning};
            font-size: ${theme.typography.fontSize.sm};
            margin-top: ${theme.spacing.xs};
        `,
        
        buttonContainer: css`
            display: flex;
            gap: ${theme.spacing.sm};
        `,
        
        primaryButton: css`
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            border: none;
            border-radius: ${theme.radius.md};
            padding: ${theme.spacing.md} ${theme.spacing.lg};
            font-size: ${theme.typography.fontSize.base};
            font-weight: ${theme.typography.fontWeight.medium};
            cursor: pointer;
            transition: all 0.2s ease-in-out;
            
            &:hover:not(:disabled) {
                background: ${theme.colors.brand[600]};
                transform: translateY(-1px);
            }
            
            &:disabled {
                background: ${theme.colors.text.secondary};
                cursor: not-allowed;
                transform: none;
            }
        `,
        
        secondaryButton: css`
            background: transparent;
            color: ${theme.colors.brand[500]};
            border: 1px solid ${theme.colors.brand[500]};
            border-radius: ${theme.radius.md};
            padding: ${theme.spacing.md} ${theme.spacing.lg};
            font-size: ${theme.typography.fontSize.base};
            font-weight: ${theme.typography.fontWeight.medium};
            cursor: pointer;
            transition: all 0.2s ease-in-out;
            
            &:hover:not(:disabled) {
                background: ${theme.colors.brand[100]};
            }
            
            &:disabled {
                background: ${theme.colors.border.light};
                color: ${theme.colors.text.secondary};
                border-color: ${theme.colors.border.light};
                cursor: not-allowed;
            }
        `,
        
        alertBox: css`
            background: ${theme.colors.semantic.warning}20;
            border: 1px solid ${theme.colors.semantic.warning};
            border-radius: ${theme.radius.md};
            padding: ${theme.spacing.md};
            margin-bottom: ${theme.spacing.lg};
        `,
        
        alertTitle: css`
            margin: 0 0 8px 0;
            font-size: ${theme.typography.fontSize.sm};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${theme.colors.semantic.warning};
        `,
        
        alertText: css`
            margin: 0;
            color: ${theme.colors.semantic.warning};
            font-size: ${theme.typography.fontSize.sm};
        `,
        
        loadingSpinner: css`
            display: flex;
            justify-content: center;
            align-items: center;
            height: 400px;
            gap: ${theme.spacing.sm};
        `,
        
        spinner: css`
            width: 40px;
            height: 40px;
            border: 3px solid ${theme.colors.border.light};
            border-top: 3px solid ${theme.colors.brand[500]};
            border-radius: 50%;
            animation: spin 1s linear infinite;
        `,
        
        errorBox: css`
            background: ${theme.colors.semantic.error}20;
            border: 1px solid ${theme.colors.semantic.error};
            border-radius: ${theme.radius.md};
            padding: ${theme.spacing.md};
            margin-bottom: ${theme.spacing.lg};
        `,
        
        errorText: css`
            color: ${theme.colors.semantic.error};
            margin: 0;
        `
    };
};

/**
 * MFAVerification Component - Enterprise Class-Based Implementation
 * 
 * MFAVerification component for multi-factor authentication with enterprise patterns,
 * proper state management, lifecycle handling, and theme integration.
 * Uses direct theme access pattern for maximum performance.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */
class MFAVerification extends PureComponent<IMFAVerificationProps, IMFAVerificationState> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IMFAVerificationProps> = {
        verificationAttempts: 0,
        className: '',
        testId: 'mfa-verification'
    };

    /**
     * Constructor with proper initialization
     * @param {IMFAVerificationProps} props - Component props
     */
    constructor(props: IMFAVerificationProps) {
        super(props);

        this.state = {
            verificationCode: '',
            backupCode: '',
            isVerifying: false,
            isResending: false,
            canResend: true,
            resendTimer: 0,
            resendInterval: null
        };

        // Explicit method binding for enterprise patterns
        this.handleCodeChange = this.handleCodeChange.bind(this);
        this.handleBackupCodeChange = this.handleBackupCodeChange.bind(this);
        this.handleVerify = this.handleVerify.bind(this);
        this.handleResend = this.handleResend.bind(this);
        this.handleMethodSelect = this.handleMethodSelect.bind(this);
        this.handleBack = this.handleBack.bind(this);
    }

    /**
     * Component did mount lifecycle
     */
    public componentDidMount(): void {
        this.validateProps();
    }

    /**
     * Component will unmount lifecycle
     */
    public componentWillUnmount(): void {
        if (this.state.resendInterval) {
            clearInterval(this.state.resendInterval);
        }
    }

    /**
     * Validates component props
     * @throws {Error} When required props are missing
     */
    private validateProps(): void {
        const { theme, userId } = this.props;

        if (!theme) {
            throw new Error('MFAVerification: theme prop is required for enterprise consistency');
        }

        if (!userId) {
            throw new Error('MFAVerification: userId prop is required');
        }
    }

    /**
     * Handles verification code input changes
     * @param {React.ChangeEvent<HTMLInputElement>} event - Input change event
     */
    private handleCodeChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
        const value = event.target.value.replace(/\D/g, ''); // Only allow digits
        this.setState({ verificationCode: value });
    };

    /**
     * Handles backup code input changes
     * @param {React.ChangeEvent<HTMLInputElement>} event - Input change event
     */
    private handleBackupCodeChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
        const value = event.target.value.toUpperCase();
        this.setState({ backupCode: value });
    };

    /**
     * Handles verification attempt
     */
    private handleVerify = async (): Promise<void> => {
        const { currentMethod, onVerifyAttempt, onVerificationComplete, verificationAttempts } = this.props;
        const { verificationCode, backupCode } = this.state;

        if (!currentMethod) return;

        // Validate code length based on method
        let code = '';
        if (currentMethod.type === 'backup-codes') {
            if (backupCode.length !== 8) return;
            code = backupCode;
        } else {
            if (verificationCode.length !== 6) return;
            code = verificationCode;
        }

        this.setState({ isVerifying: true });

        try {
            const success = await (onVerifyAttempt || this.mockVerification)(code);

            if (success) {
                if (onVerificationComplete) {
                    onVerificationComplete(true);
                }
            } else {
                // Check if max attempts reached
                if ((verificationAttempts || 0) >= 2) {
                    if (onVerificationComplete) {
                        onVerificationComplete(false);
                    }
                }
            }
        } catch (error) {
            console.error('Verification failed:', error);
        } finally {
            this.setState({ isVerifying: false });
        }
    };

    /**
     * Handles resend code
     */
    private handleResend = async (): Promise<void> => {
        const { onResendCode } = this.props;

        this.setState({ isResending: true, canResend: false, resendTimer: 60 });

        try {
            if (onResendCode) {
                await onResendCode();
            } else {
                await this.mockResendCode();
            }

            // Start countdown timer
            const interval = setInterval(() => {
                this.setState(prevState => {
                    if (prevState.resendTimer <= 1) {
                        if (prevState.resendInterval) {
                            clearInterval(prevState.resendInterval);
                        }
                        return { resendTimer: 0, canResend: true, resendInterval: null };
                    }
                    return { resendTimer: prevState.resendTimer - 1 };
                });
            }, 1000);

            this.setState({ resendInterval: interval });
        } catch (error) {
            console.error('Resend failed:', error);
            this.setState({ isResending: false, canResend: true });
        } finally {
            this.setState({ isResending: false });
        }
    };

    /**
     * Handles method selection
     * @param {IMFAMethod} method - Selected method
     */
    private handleMethodSelect = (method: IMFAMethod): void => {
        const { onMethodSelect } = this.props;

        if (onMethodSelect) {
            onMethodSelect(method);
        }
    };

    /**
     * Handles back button click
     */
    private handleBack = (): void => {
        // Reset state and notify parent to go back to method selection
        this.setState({
            verificationCode: '',
            backupCode: '',
            isVerifying: false
        });

        // In a real implementation, this would call a parent callback
        console.log('Back to method selection');
    };

    /**
     * Mock verification for development
     * @param {string} code - Verification code
     * @returns {Promise<boolean>} Verification result
     */
    private mockVerification = async (code: string): Promise<boolean> => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Mock verification logic
        return code === '123456' || code === 'BACKUP123';
    };

    /**
     * Mock resend code for development
     * @returns {Promise<void>} Promise that resolves on success
     */
    private mockResendCode = async (): Promise<void> => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));
        console.log('Mock code resent');
    };

    /**
     * Renders loading state
     * @returns {ReactNode} Loading component
     */
    private renderLoading(): ReactNode {
        const styles = createMFAVerificationStyles(this.props.theme);

        return (
            <div className={styles.loadingSpinner}>
                <div className={styles.spinner} />
                <span>Preparing verification...</span>
            </div>
        );
    }

    /**
     * Renders error state
     * @returns {ReactNode} Error component
     */
    private renderError(): ReactNode {
        const { error } = this.props;
        const styles = createMFAVerificationStyles(this.props.theme);

        if (!error) return null;

        return (
            <div className={styles.errorBox}>
                <p className={styles.errorText}>❌ {error}</p>
            </div>
        );
    }

    /**
     * Renders method selection interface
     * @returns {ReactNode} Method selection component
     */
    private renderMethodSelection(): ReactNode {
        const { availableMethods = [] } = this.props;
        const styles = createMFAVerificationStyles(this.props.theme);

        return (
            <div className={styles.container}>
                <h2 className={styles.title}>🔐 Verify Your Identity</h2>
                <p className={styles.subtitle}>
                    Choose a method to verify your identity:
                </p>

                <div className={styles.methodGrid}>
                    {availableMethods.map((method) => (
                        <button
                            key={method.type}
                            className={styles.methodButton}
                            onClick={() => this.handleMethodSelect(method)}
                        >
                            <div className={styles.methodContent}>
                                <div className={styles.methodIcon}>{method.icon}</div>
                                <div className={styles.methodInfo}>
                                    <h3 className={styles.methodName}>{method.name}</h3>
                                    <p className={styles.methodDescription}>{method.description}</p>
                                </div>
                                <div className={styles.methodArrow}>→</div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        );
    }

    /**
     * Renders verification interface
     * @returns {ReactNode} Verification component
     */
    private renderVerification(): ReactNode {
        const { currentMethod, verificationAttempts = 0 } = this.props;
        const { verificationCode, backupCode, isVerifying, isResending, canResend, resendTimer } = this.state;
        const styles = createMFAVerificationStyles(this.props.theme);

        if (!currentMethod) return null;

        const isBackupCode = currentMethod.type === 'backup-codes';
        const currentCode = isBackupCode ? backupCode : verificationCode;
        const requiredLength = isBackupCode ? 8 : 6;

        return (
            <div className={styles.container}>
                <div className={styles.header}>
                    <button className={styles.backButton} onClick={this.handleBack}>
                        ←
                    </button>
                    <h2 className={styles.title}>Verify with {currentMethod.name}</h2>
                </div>

                <form onSubmit={(e) => { e.preventDefault(); this.handleVerify(); }}>
                    <div style={{ marginBottom: this.props.theme.spacing.lg }}>
                        <p className={styles.subtitle}>
                            {isBackupCode 
                                ? 'Enter your 8-character backup code:'
                                : `Enter the 6-digit code sent to your ${currentMethod.type === 'sms' ? 'phone' : 'email'}:`
                            }
                        </p>

                        {isBackupCode && (
                            <div className={styles.alertBox}>
                                <h4 className={styles.alertTitle}>⚠️ Use Backup Code</h4>
                                <p className={styles.alertText}>
                                    Backup codes can only be used once. Each code is 8 characters long.
                                </p>
                            </div>
                        )}

                        <input
                            type="text"
                            value={currentCode}
                            onChange={isBackupCode ? this.handleBackupCodeChange : this.handleCodeChange}
                            placeholder={isBackupCode ? 'XXXXXXXX' : '000000'}
                            maxLength={requiredLength}
                            autoFocus
                            className={styles.input}
                        />

                        {verificationAttempts > 0 && (
                            <p className={styles.warningText}>
                                ⚠️ Attempts remaining: {3 - verificationAttempts}
                            </p>
                        )}
                    </div>

                    <div className={styles.buttonContainer}>
                        <button
                            type="submit"
                            disabled={isVerifying || currentCode.length !== requiredLength}
                            className={styles.primaryButton}
                        >
                            {isVerifying ? 'Verifying...' : 'Verify Code'}
                        </button>

                        {!isBackupCode && (
                            <button
                                type="button"
                                onClick={this.handleResend}
                                disabled={!canResend || isResending}
                                className={styles.secondaryButton}
                            >
                                {isResending ? 'Sending...' : (canResend ? 'Resend' : `${resendTimer}s`)}
                            </button>
                        )}
                    </div>
                </form>
            </div>
        );
    }

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public render(): ReactNode {
        const { isLoading, currentMethod, className, testId } = this.props;
        const styles = createMFAVerificationStyles(this.props.theme);

        if (isLoading) {
            return this.renderLoading();
        }

        return (
            <div className={css(styles.container, className)} data-testid={testId}>
                {this.renderError()}
                {!currentMethod ? this.renderMethodSelection() : this.renderVerification()}
            </div>
        );
    }
}

export default MFAVerification;
