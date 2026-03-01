/** @jsx jsx */
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import { withMFA } from '@shared/hocs/withMFA';
import { withMFAVerification } from '@shared/hocs/withMFAVerification';

/**
 * Interface for MFAVerification component props
 */
interface IMFAVerificationProps {
  userId: string;
  onVerificationComplete: (success: boolean) => void;
  requiredMethods?: string[];
}

/**
 * Interface for MFAVerification component state
 */
interface IMFAVerificationState {
  verificationCode: string;
  backupCode: string;
  isVerifyingTOTP: boolean;
  isVerifyingSMS: boolean;
  isVerifyingBackup: boolean;
  isVerifyingBiometric: boolean;
  isVerifyingSecurityKey: boolean;
  isVerifyingEmail: boolean;
  canResendSMS: boolean;
  resendTimerSMS: number;
  resendTimerEmail: number;
  showDisableConfirm: string | null;
}

/**
 * Interface for TOTP Verification component props
 */
interface ITOTPVerificationProps {
  code: string;
  onCodeChange: (code: string) => void;
  onVerify: () => void;
  attempts: number;
}

/**
 * Interface for SMS Verification component props
 */
interface ISMSVerificationProps {
  code: string;
  onCodeChange: (code: string) => void;
  onVerify: () => void;
  attempts: number;
  onResend: () => void;
  canResend: boolean;
  resendTimer: number;
}

/**
 * Interface for Backup Code Verification component props
 */
interface IBackupCodeVerificationProps {
  code: string;
  onCodeChange: (code: string) => void;
  onVerify: () => void;
  attempts: number;
}

/**
 * Interface for Biometric Verification component props
 */
interface IBiometricVerificationProps {
  onVerify: () => void;
  attempts: number;
}

/**
 * Interface for Security Key Verification component props
 */
interface ISecurityKeyVerificationProps {
  onVerify: () => void;
  attempts: number;
}

/**
 * Interface for Email Verification component props
 */
interface IEmailVerificationProps {
  code: string;
  onCodeChange: (code: string) => void;
  onVerify: () => void;
  attempts: number;
}

/**
 * Interface for MFA Management component props
 */
interface IMFAManagementProps {
  userId: string;
}

/**
 * MFA Verification Component
 * 
 * Provides a complete MFA verification flow with:
 * - Method selection for verification
 * - TOTP code verification
 * - SMS code verification
 * - Backup code verification
 * - Biometric authentication
 * - Security key verification
 */
export class MFAVerification extends PureComponent<IMFAVerificationProps, IMFAVerificationState> {
  private resendTimerInterval: NodeJS.Timeout | null = null;

  constructor(props: IMFAVerificationProps) {
    super(props);

    this.state = {
      verificationCode: '',
      backupCode: '',
      isVerifyingTOTP: false,
      isVerifyingSMS: false,
      isVerifyingBackup: false,
      isVerifyingBiometric: false,
      isVerifyingSecurityKey: false,
      isVerifyingEmail: false,
      canResendSMS: true,
      resendTimerSMS: 0,
      resendTimerEmail: 0,
      showDisableConfirm: null
    };

    // Bind methods
    this.handleVerification = this.handleVerification.bind(this);
    this.handleTOTPVerification = this.handleTOTPVerification.bind(this);
    this.handleSMSVerification = this.handleSMSVerification.bind(this);
    this.handleBackupVerification = this.handleBackupVerification.bind(this);
    this.handleBiometricVerification = this.handleBiometricVerification.bind(this);
    this.handleSecurityKeyVerification = this.handleSecurityKeyVerification.bind(this);
    this.handleEmailVerification = this.handleEmailVerification.bind(this);
    this.handleSMSResend = this.handleSMSResend.bind(this);
    this.handleEmailResend = this.handleEmailResend.bind(this);
  }

  public override componentDidMount(): void {
    this.initializeChallenge();
  }

  public override componentWillUnmount(): void {
    this.clearResendTimer();
  }

  public override render(): ReactNode {
    const { userId } = this.props;
    const mfaProps = withMFA(userId);
    const mfaVerificationProps = withMFAVerification(userId);

    const {
      availableMethods,
      currentChallenge,
      isLoading,
      error
    } = mfaProps;

    const {
      currentMethod,
      verificationAttempts
    } = mfaVerificationProps;

    if (isLoading) {
      return this.renderLoadingState();
    }

    if (error) {
      return this.renderErrorState(error);
    }

    // Method Selection
    if (!currentMethod && availableMethods.length > 0) {
      return this.renderMethodSelection(availableMethods, mfaVerificationProps.startVerification);
    }

    // Verification Interface
    if (currentMethod) {
      return this.renderVerificationInterface(currentMethod, verificationAttempts);
    }

    return null;
  }

  private async initializeChallenge(): Promise<void> {
    const { userId, requiredMethods } = this.props;
    const mfaVerificationProps = withMFAVerification(userId);

    try {
      await mfaVerificationProps.createChallenge(requiredMethods);
    } catch (err) {
      console.error('Failed to create challenge:', err);
    }
  }

  private async handleVerification(code: string): Promise<void> {
    const { onVerificationComplete } = this.props;
    const mfaVerificationProps = withMFAVerification(this.props.userId);

    if (!mfaVerificationProps.currentChallenge || !mfaVerificationProps.currentMethod) return;

    try {
      const success = await mfaVerificationProps.attemptVerification(code);

      if (success) {
        onVerificationComplete(true);
      } else if (mfaVerificationProps.verificationAttempts >= 2) {
        onVerificationComplete(false);
      }
    } catch (err) {
      console.error('Verification failed:', err);
    }
  }

  private renderLoadingState(): ReactNode {
    return (
      <div className={this.getLoadingStyles()}>
        <div className={this.getLoadingIconStyles()}>⏳</div>
        <p>Preparing verification...</p>
      </div>
    );
  }

  private renderErrorState(error: string): ReactNode {
    return (
      <div className={this.getErrorStyles()}>
        <p className={this.getErrorTextStyles()}>❌ {error}</p>
      </div>
    );
  }

  private renderMethodSelection(availableMethods: any[], startVerification: (method: any) => void): ReactNode {
    return (
      <div className={this.getContainerStyles()}>
        <h2 className={this.getTitleStyles()}>
          🔐 Verify Your Identity
        </h2>
        <p className={this.getSubtitleStyles()}>
          Choose a method to verify your identity:
        </p>

        <div className={this.getMethodsGridStyles()}>
          {availableMethods.map((method) => (
            <button
              key={method.type}
              onClick={() => startVerification(method)}
              className={this.getMethodButtonStyles()}
            >
              <div className={this.getMethodContentStyles()}>
                <div className={this.getMethodIconStyles()}>{method.icon}</div>
                <div className={this.getMethodInfoStyles()}>
                  <h3 className={this.getMethodNameStyles()}>
                    {method.name}
                  </h3>
                  <p className={this.getMethodDescriptionStyles()}>
                    {method.description}
                  </p>
                </div>
                <div className={this.getMethodArrowStyles()}>
                  →
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  private renderVerificationInterface(currentMethod: any, verificationAttempts: number): ReactNode {
    return (
      <div className={this.getContainerStyles()}>
        <div className={this.getVerificationHeaderStyles()}>
          <button
            onClick={() => {
              const mfaVerificationProps = withMFAVerification(this.props.userId);
              mfaVerificationProps.completeVerification();
            }}
            className={this.getBackButtonStyles()}
          >
            ←
          </button>
          <h2 className={this.getTitleStyles()}>
            Verify with {currentMethod.name}
          </h2>
        </div>

        {currentMethod.type === 'totp' && (
          <TOTPVerificationClass
            code={this.state.verificationCode}
            onCodeChange={(code) => this.setState({ verificationCode: code })}
            onVerify={() => this.handleVerification(this.state.verificationCode)}
            attempts={verificationAttempts}
            isVerifying={this.state.isVerifyingTOTP}
            onVerifyingChange={(isVerifying) => this.setState({ isVerifyingTOTP: isVerifying })}
          />
        )}

        {currentMethod.type === 'sms' && (
          <SMSVerificationClass
            code={this.state.verificationCode}
            onCodeChange={(code) => this.setState({ verificationCode: code })}
            onVerify={() => this.handleVerification(this.state.verificationCode)}
            attempts={verificationAttempts}
            isVerifying={this.state.isVerifyingSMS}
            onVerifyingChange={(isVerifying) => this.setState({ isVerifyingSMS: isVerifying })}
            onResend={this.handleSMSResend}
            canResend={this.state.canResendSMS}
            resendTimer={this.state.resendTimerSMS}
          />
        )}

        {currentMethod.type === 'backup-codes' && (
          <BackupCodeVerificationClass
            code={this.state.backupCode}
            onCodeChange={(code) => this.setState({ backupCode: code })}
            onVerify={() => this.handleVerification(this.state.backupCode)}
            attempts={verificationAttempts}
            isVerifying={this.state.isVerifyingBackup}
            onVerifyingChange={(isVerifying) => this.setState({ isVerifyingBackup: isVerifying })}
          />
        )}

        {currentMethod.type === 'biometric' && (
          <BiometricVerificationClass
            onVerify={() => this.handleVerification('biometric')}
            attempts={verificationAttempts}
            isVerifying={this.state.isVerifyingBiometric}
            onVerifyingChange={(isVerifying) => this.setState({ isVerifyingBiometric: isVerifying })}
          />
        )}

        {currentMethod.type === 'security-key' && (
          <SecurityKeyVerificationClass
            onVerify={() => this.handleVerification('security-key')}
            attempts={verificationAttempts}
            isVerifying={this.state.isVerifyingSecurityKey}
            onVerifyingChange={(isVerifying) => this.setState({ isVerifyingSecurityKey: isVerifying })}
          />
        )}

        {currentMethod.type === 'email' && (
          <EmailVerificationClass
            code={this.state.verificationCode}
            onCodeChange={(code) => this.setState({ verificationCode: code })}
            onVerify={() => this.handleVerification(this.state.verificationCode)}
            attempts={verificationAttempts}
            isVerifying={this.state.isVerifyingEmail}
            onVerifyingChange={(isVerifying) => this.setState({ isVerifyingEmail: isVerifying })}
            onResend={this.handleEmailResend}
            canResend={this.state.canResendSMS}
            resendTimer={this.state.resendTimerEmail}
          />
        )}
      </div>
    );
  }

  private handleTOTPVerification = async (): Promise<void> => {
    this.setState({ isVerifyingTOTP: true });
    try {
      await this.handleVerification(this.state.verificationCode);
    } finally {
      this.setState({ isVerifyingTOTP: false });
    }
  };

  private handleSMSVerification = async (): Promise<void> => {
    this.setState({ isVerifyingSMS: true });
    try {
      await this.handleVerification(this.state.verificationCode);
    } finally {
      this.setState({ isVerifyingSMS: false });
    }
  };

  private handleBackupVerification = async (): Promise<void> => {
    this.setState({ isVerifyingBackup: true });
    try {
      await this.handleVerification(this.state.backupCode);
    } finally {
      this.setState({ isVerifyingBackup: false });
    }
  };

  private handleBiometricVerification = async (): Promise<void> => {
    this.setState({ isVerifyingBiometric: true });
    try {
      // In a real implementation, this would use WebAuthn API
      await new Promise(resolve => setTimeout(resolve, 2000));
      await this.handleVerification('biometric');
    } finally {
      this.setState({ isVerifyingBiometric: false });
    }
  };

  private handleSecurityKeyVerification = async (): Promise<void> => {
    this.setState({ isVerifyingSecurityKey: true });
    try {
      // In a real implementation, this would use WebAuthn API
      await new Promise(resolve => setTimeout(resolve, 2000));
      await this.handleVerification('security-key');
    } finally {
      this.setState({ isVerifyingSecurityKey: false });
    }
  };

  private handleEmailVerification = async (): Promise<void> => {
    this.setState({ isVerifyingEmail: true });
    try {
      await this.handleVerification(this.state.verificationCode);
    } finally {
      this.setState({ isVerifyingEmail: false });
    }
  };

  private handleSMSResend = (): void => {
    this.setState({ canResendSMS: false, resendTimerSMS: 60 });

    this.resendTimerInterval = setInterval(() => {
      this.setState(prev => {
        if (prev.resendTimerSMS <= 1) {
          this.clearResendTimer();
          return { canResendSMS: true, resendTimerSMS: 0 };
        }
        return { resendTimerSMS: prev.resendTimerSMS - 1 };
      });
    }, 1000);
  };

  private handleEmailResend = (): void => {
    this.setState({ canResendSMS: false, resendTimerEmail: 60 });

    this.resendTimerInterval = setInterval(() => {
      this.setState(prev => {
        if (prev.resendTimerEmail <= 1) {
          this.clearResendTimer();
          return { canResendSMS: true, resendTimerEmail: 0 };
        }
        return { resendTimerEmail: prev.resendTimerEmail - 1 };
      });
    }, 1000);
  };

  private clearResendTimer = (): void => {
    if (this.resendTimerInterval) {
      clearInterval(this.resendTimerInterval);
      this.resendTimerInterval = null;
    }
  };

  // Style methods
  private getLoadingStyles = (): string => css`
    text-align: center;
    padding: 40px;
  `;

  private getLoadingIconStyles = (): string => css`
    font-size: 24px;
    margin-bottom: 16px;
  `;

  private getErrorStyles = (): string => css`
    background-color: #fee2e2;
    border: 1px solid #fecaca;
    border-radius: 8px;
    padding: 16px;
    margin-bottom: 20px;
  `;

  private getErrorTextStyles = (): string => css`
    color: #dc2626;
    margin: 0;
  `;

  private getContainerStyles = (): string => css`
    max-width: 500px;
    margin: 0 auto;
  `;

  private getTitleStyles = (): string => css`
    font-size: 24px;
    font-weight: 600;
    margin-bottom: 16px;
  `;

  private getSubtitleStyles = (): string => css`
    color: #6b7280;
    margin-bottom: 24px;
  `;

  private getMethodsGridStyles = (): string => css`
    display: grid;
    gap: 12px;
  `;

  private getMethodButtonStyles = (): string => css`
    border: 2px solid #e5e7eb;
    border-radius: 12px;
    padding: 20px;
    cursor: pointer;
    transition: all 0.2s ease-in-out;
    background-color: white;
    text-align: left;
    width: 100%;

    &:hover {
      border-color: #3b82f6;
      transform: translateY(-2px);
    }
  `;

  private getMethodContentStyles = (): string => css`
    display: flex;
    align-items: center;
    gap: 16px;
  `;

  private getMethodIconStyles = (): string => css`
    font-size: 32px;
  `;

  private getMethodInfoStyles = (): string => css`
    flex: 1;
  `;

  private getMethodNameStyles = (): string => css`
    margin: 0 0 4px 0;
    font-size: 18px;
    font-weight: 600;
  `;

  private getMethodDescriptionStyles = (): string => css`
    margin: 0;
    color: #6b7280;
    font-size: 14px;
  `;

  private getMethodArrowStyles = (): string => css`
    font-size: 20px;
    color: #6b7280;
  `;

  private getVerificationHeaderStyles = (): string => css`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 24px;
  `;

  private getBackButtonStyles = (): string => css`
    background: none;
    border: none;
    font-size: 20px;
    cursor: pointer;
    color: #6b7280;
  `;
}

/**
 * TOTP Verification Component Class
 */
class TOTPVerificationClass extends PureComponent<ITOTPVerificationProps, { isVerifying: boolean }> {
  constructor(props: ITOTPVerificationProps) {
    super(props);
    this.state = { isVerifying: false };
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  public override render(): ReactNode {
    const { code, onCodeChange, onVerify, attempts } = this.props;
    const { isVerifying } = this.state;

    return (
      <form onSubmit={this.handleSubmit}>
        <div className={this.getFormSectionStyles()}>
          <p className={this.getInstructionStyles()}>
            Enter 6-digit code from your authenticator app:
          </p>

          <input
            type="text"
            value={code}
            onChange={(e) => onCodeChange(e.target.value.replace(/\D/g, ''))}
            placeholder="000000"
            maxLength={6}
            autoFocus
            className={this.getCodeInputStyles()}
          />

          {attempts > 0 && (
            <p className={this.getAttemptsStyles()}>
              ⚠️ Attempts remaining: {3 - attempts}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isVerifying || code.length !== 6}
          className={this.getSubmitButtonStyles(isVerifying || code.length !== 6)}
        >
          {isVerifying ? 'Verifying...' : 'Verify Code'}
        </button>
      </form>
    );
  }

  private async handleSubmit(e: React.FormEvent): Promise<void> {
    e.preventDefault();
    const { code, onVerify } = this.props;

    if (code.length !== 6) return;

    this.setState({ isVerifying: true });
    try {
      await onVerify();
    } finally {
      this.setState({ isVerifying: false });
    }
  }

  private getFormSectionStyles = (): string => css`
    margin-bottom: 24px;
  `;

  private getInstructionStyles = (): string => css`
    color: #6b7280;
    margin-bottom: 16px;
  `;

  private getCodeInputStyles = (): string => css`
    width: 100%;
    padding: 16px;
    border: 2px solid #e5e7eb;
    border-radius: 8px;
    font-size: 24px;
    text-align: center;
    letter-spacing: 8px;
    font-family: monospace;
    font-weight: 600;
  `;

  private getAttemptsStyles = (): string => css`
    color: #f59e0b;
    font-size: 14px;
    margin-top: 8px;
  `;

  private getSubmitButtonStyles = (disabled: boolean): string => css`
    background-color: ${disabled ? '#9ca3af' : '#3b82f6'};
    color: white;
    border: none;
    border-radius: 8px;
    padding: 16px 24px;
    font-size: 16px;
    font-weight: 500;
    cursor: ${disabled ? 'not-allowed' : 'pointer'};
    width: 100%;
  `;
}

/**
 * SMS Verification Component Class
 */
class SMSVerificationClass extends PureComponent<ISMSVerificationProps, { isVerifying: boolean }> {
  constructor(props: ISMSVerificationProps) {
    super(props);
    this.state = { isVerifying: false };
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  public override render(): ReactNode {
    const { code, onCodeChange, onVerify, attempts, onResend, canResend, resendTimer } = this.props;
    const { isVerifying } = this.state;

    return (
      <form onSubmit={this.handleSubmit}>
        <div className={this.getFormSectionStyles()}>
          <p className={this.getInstructionStyles()}>
            Enter 6-digit code sent to your phone:
          </p>

          <input
            type="text"
            value={code}
            onChange={(e) => onCodeChange(e.target.value.replace(/\D/g, ''))}
            placeholder="000000"
            maxLength={6}
            autoFocus
            className={this.getCodeInputStyles()}
          />

          {attempts > 0 && (
            <p className={this.getAttemptsStyles()}>
              ⚠️ Attempts remaining: {3 - attempts}
            </p>
          )}
        </div>

        <div className={this.getButtonGroupStyles()}>
          <button
            type="submit"
            disabled={isVerifying || code.length !== 6}
            className={this.getSubmitButtonStyles(isVerifying || code.length !== 6)}
          >
            {isVerifying ? 'Verifying...' : 'Verify Code'}
          </button>

          <button
            type="button"
            onClick={onResend}
            disabled={!canResend}
            className={this.getResendButtonStyles(canResend)}
          >
            {canResend ? 'Resend' : `${resendTimer}s`}
          </button>
        </div>
      </form>
    );
  }

  private async handleSubmit(e: React.FormEvent): Promise<void> {
    e.preventDefault();
    const { code, onVerify } = this.props;

    if (code.length !== 6) return;

    this.setState({ isVerifying: true });
    try {
      await onVerify();
    } finally {
      this.setState({ isVerifying: false });
    }
  }

  private getFormSectionStyles = (): string => css`
    margin-bottom: 24px;
  `;

  private getInstructionStyles = (): string => css`
    color: #6b7280;
    margin-bottom: 16px;
  `;

  private getCodeInputStyles = (): string => css`
    width: 100%;
    padding: 16px;
    border: 2px solid #e5e7eb;
    border-radius: 8px;
    font-size: 24px;
    text-align: center;
    letter-spacing: 8px;
    font-family: monospace;
    font-weight: 600;
  `;

  private getAttemptsStyles = (): string => css`
    color: #f59e0b;
    font-size: 14px;
    margin-top: 8px;
  `;

  private getButtonGroupStyles = (): string => css`
    display: flex;
    gap: 12px;
  `;

  private getSubmitButtonStyles = (disabled: boolean): string => css`
    background-color: ${disabled ? '#9ca3af' : '#3b82f6'};
    color: white;
    border: none;
    border-radius: 8px;
    padding: 16px 24px;
    font-size: 16px;
    font-weight: 500;
    cursor: ${disabled ? 'not-allowed' : 'pointer'};
    flex: 1;
  `;

  private getResendButtonStyles = (canResend: boolean): string => css`
    background-color: ${canResend ? '#6b7280' : '#e5e7eb'};
    color: white;
    border: none;
    border-radius: 8px;
    padding: 16px 24px;
    font-size: 16px;
    font-weight: 500;
    cursor: ${canResend ? 'pointer' : 'not-allowed'};
  `;
}

/**
 * Backup Code Verification Component Class
 */
class BackupCodeVerificationClass extends PureComponent<IBackupCodeVerificationProps, { isVerifying: boolean }> {
  constructor(props: IBackupCodeVerificationProps) {
    super(props);
    this.state = { isVerifying: false };
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  public override render(): ReactNode {
    const { code, onCodeChange, onVerify, attempts } = this.props;
    const { isVerifying } = this.state;

    return (
      <form onSubmit={this.handleSubmit}>
        <div className={this.getFormSectionStyles()}>
          <div className={this.getWarningStyles()}>
            <h4 className={this.getWarningTitleStyles()}>
              ⚠️ Use Backup Code
            </h4>
            <p className={this.getWarningTextStyles()}>
              Backup codes can only be used once. Each code is 8 characters long.
            </p>
          </div>

          <input
            type="text"
            value={code}
            onChange={(e) => onCodeChange(e.target.value.toUpperCase())}
            placeholder="XXXXXXXX"
            maxLength={8}
            autoFocus
            className={this.getCodeInputStyles()}
          />

          {attempts > 0 && (
            <p className={this.getAttemptsStyles()}>
              ⚠️ Attempts remaining: {3 - attempts}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isVerifying || code.length !== 8}
          className={this.getSubmitButtonStyles(isVerifying || code.length !== 8)}
        >
          {isVerifying ? 'Verifying...' : 'Use Backup Code'}
        </button>
      </form>
    );
  }

  private async handleSubmit(e: React.FormEvent): Promise<void> {
    e.preventDefault();
    const { code, onVerify } = this.props;

    if (code.length !== 8) return;

    this.setState({ isVerifying: true });
    try {
      await onVerify();
    } finally {
      this.setState({ isVerifying: false });
    }
  }

  private getFormSectionStyles = (): string => css`
    margin-bottom: 24px;
  `;

  private getWarningStyles = (): string => css`
    background-color: #fef3c7;
    border: 1px solid #fde68a;
    border-radius: 8px;
    padding: 16px;
    margin-bottom: 16px;
  `;

  private getWarningTitleStyles = (): string => css`
    margin: 0 0 8px 0;
    font-size: 14px;
    font-weight: 600;
    color: #92400e;
  `;

  private getWarningTextStyles = (): string => css`
    margin: 0;
    color: #92400e;
    font-size: 14px;
  `;

  private getCodeInputStyles = (): string => css`
    width: 100%;
    padding: 16px;
    border: 2px solid #e5e7eb;
    border-radius: 8px;
    font-size: 20px;
    text-align: center;
    letter-spacing: 4px;
    font-family: monospace;
    font-weight: 600;
    text-transform: uppercase;
  `;

  private getAttemptsStyles = (): string => css`
    color: #f59e0b;
    font-size: 14px;
    margin-top: 8px;
  `;

  private getSubmitButtonStyles = (disabled: boolean): string => css`
    background-color: ${disabled ? '#9ca3af' : '#dc2626'};
    color: white;
    border: none;
    border-radius: 8px;
    padding: 16px 24px;
    font-size: 16px;
    font-weight: 500;
    cursor: ${disabled ? 'not-allowed' : 'pointer'};
    width: 100%;
  `;
}

/**
 * Biometric Verification Component Class
 */
class BiometricVerificationClass extends PureComponent<IBiometricVerificationProps, { isVerifying: boolean }> {
  constructor(props: IBiometricVerificationProps) {
    super(props);
    this.state = { isVerifying: false };
    this.handleVerify = this.handleVerify.bind(this);
  }

  public override render(): ReactNode {
    const { onVerify, attempts } = this.props;
    const { isVerifying } = this.state;

    return (
      <div>
        <div className={this.getBiometricSectionStyles()}>
          <div className={this.getBiometricCardStyles()}>
            <div className={this.getBiometricIconStyles()}>👆</div>
            <h3 className={this.getBiometricTitleStyles()}>
              Biometric Authentication
            </h3>
            <p className={this.getBiometricDescriptionStyles()}>
              Place your finger on the sensor or look at your camera
            </p>

            {isVerifying && (
              <div className={this.getVerifyingStyles()}>
                <div className={this.getPulseStyles()} />
                <span className={this.getVerifyingTextStyles()}>
                  Verifying biometric...
                </span>
              </div>
            )}
          </div>

          {attempts > 0 && (
            <p className={this.getAttemptsStyles()}>
              ⚠️ Attempts remaining: {3 - attempts}
            </p>
          )}
        </div>

        <button
          onClick={this.handleVerify}
          disabled={isVerifying}
          className={this.getSubmitButtonStyles(isVerifying)}
        >
          {isVerifying ? 'Verifying...' : 'Start Biometric Scan'}
        </button>

        <style jsx>{`
          @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.2); opacity: 0.7; }
          }
        `}</style>
      </div>
    );
  }

  private async handleVerify(): Promise<void> {
    this.setState({ isVerifying: true });
    try {
      await this.props.onVerify();
    } finally {
      this.setState({ isVerifying: false });
    }
  }

  private getBiometricSectionStyles = (): string => css`
    margin-bottom: 24px;
  `;

  private getBiometricCardStyles = (): string => css`
    background-color: #f0f9ff;
    border: 1px solid #bae6fd;
    border-radius: 8px;
    padding: 24px;
    text-align: center;
  `;

  private getBiometricIconStyles = (): string => css`
    font-size: 48px;
    margin-bottom: 16px;
  `;

  private getBiometricTitleStyles = (): string => css`
    margin: 0 0 8px 0;
    font-size: 18px;
    font-weight: 600;
    color: #0369a1;
  `;

  private getBiometricDescriptionStyles = (): string => css`
    margin: 0 0 16px 0;
    color: #0369a1;
    font-size: 14px;
  `;

  private getVerifyingStyles = (): string => css`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  `;

  private getPulseStyles = (): string => css`
    width: 8px;
    height: 8px;
    background-color: #0369a1;
    border-radius: 50%;
    animation: pulse 1s infinite;
  `;

  private getVerifyingTextStyles = (): string => css`
    color: #0369a1;
    font-size: 14px;
  `;

  private getAttemptsStyles = (): string => css`
    color: #f59e0b;
    font-size: 14px;
    margin-top: 8px;
    text-align: center;
  `;

  private getSubmitButtonStyles = (disabled: boolean): string => css`
    background-color: ${disabled ? '#9ca3af' : '#3b82f6'};
    color: white;
    border: none;
    border-radius: 8px;
    padding: 16px 24px;
    font-size: 16px;
    font-weight: 500;
    cursor: ${disabled ? 'not-allowed' : 'pointer'};
    width: 100%;
  `;
}

/**
 * Security Key Verification Component Class
 */
class SecurityKeyVerificationClass extends PureComponent<ISecurityKeyVerificationProps, { isVerifying: boolean }> {
  constructor(props: ISecurityKeyVerificationProps) {
    super(props);
    this.state = { isVerifying: false };
    this.handleVerify = this.handleVerify.bind(this);
  }

  public override render(): ReactNode {
    const { onVerify, attempts } = this.props;
    const { isVerifying } = this.state;

    return (
      <div>
        <div className={this.getSecuritySectionStyles()}>
          <div className={this.getSecurityCardStyles()}>
            <div className={this.getSecurityIconStyles()}>🔐</div>
            <h3 className={this.getSecurityTitleStyles()}>
              Security Key Authentication
            </h3>
            <p className={this.getSecurityDescriptionStyles()}>
              Insert your security key and touch it when prompted
            </p>

            {isVerifying && (
              <div className={this.getVerifyingStyles()}>
                <div className={this.getPulseStyles()} />
                <span className={this.getVerifyingTextStyles()}>
                  Waiting for security key...
                </span>
              </div>
            )}
          </div>

          {attempts > 0 && (
            <p className={this.getAttemptsStyles()}>
              ⚠️ Attempts remaining: {3 - attempts}
            </p>
          )}
        </div>

        <button
          onClick={this.handleVerify}
          disabled={isVerifying}
          className={this.getSubmitButtonStyles(isVerifying)}
        >
          {isVerifying ? 'Waiting for Key...' : 'Use Security Key'}
        </button>

        <style jsx>{`
          @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.2); opacity: 0.7; }
          }
        `}</style>
      </div>
    );
  }

  private async handleVerify(): Promise<void> {
    this.setState({ isVerifying: true });
    try {
      await this.props.onVerify();
    } finally {
      this.setState({ isVerifying: false });
    }
  }

  private getSecuritySectionStyles = (): string => css`
    margin-bottom: 24px;
  `;

  private getSecurityCardStyles = (): string => css`
    background-color: #f0fdf4;
    border: 1px solid #bbf7d0;
    border-radius: 8px;
    padding: 24px;
    text-align: center;
  `;

  private getSecurityIconStyles = (): string => css`
    font-size: 48px;
    margin-bottom: 16px;
  `;

  private getSecurityTitleStyles = (): string => css`
    margin: 0 0 8px 0;
    font-size: 18px;
    font-weight: 600;
    color: #166534;
  `;

  private getSecurityDescriptionStyles = (): string => css`
    margin: 0 0 16px 0;
    color: #166534;
    font-size: 14px;
  `;

  private getVerifyingStyles = (): string => css`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  `;

  private getPulseStyles = (): string => css`
    width: 8px;
    height: 8px;
    background-color: #166534;
    border-radius: 50%;
    animation: pulse 1s infinite;
  `;

  private getVerifyingTextStyles = (): string => css`
    color: #166534;
    font-size: 14px;
  `;

  private getAttemptsStyles = (): string => css`
    color: #f59e0b;
    font-size: 14px;
    margin-top: 8px;
    text-align: center;
  `;

  private getSubmitButtonStyles = (disabled: boolean): string => css`
    background-color: ${disabled ? '#9ca3af' : '#3b82f6'};
    color: white;
    border: none;
    border-radius: 8px;
    padding: 16px 24px;
    font-size: 16px;
    font-weight: 500;
    cursor: ${disabled ? 'not-allowed' : 'pointer'};
    width: 100%;
  `;
}

/**
 * Email Verification Component Class
 */
class EmailVerificationClass extends PureComponent<IEmailVerificationProps, { isVerifying: boolean }> {
  constructor(props: IEmailVerificationProps) {
    super(props);
    this.state = { isVerifying: false };
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  public override render(): ReactNode {
    const { code, onCodeChange, onVerify, attempts } = this.props;
    const { isVerifying } = this.state;

    return (
      <form onSubmit={this.handleSubmit}>
        <div className={this.getFormSectionStyles()}>
          <p className={this.getInstructionStyles()}>
            Enter 6-digit code sent to your email:
          </p>

          <input
            type="text"
            value={code}
            onChange={(e) => onCodeChange(e.target.value.replace(/\D/g, ''))}
            placeholder="000000"
            maxLength={6}
            autoFocus
            className={this.getCodeInputStyles()}
          />

          {attempts > 0 && (
            <p className={this.getAttemptsStyles()}>
              ⚠️ Attempts remaining: {3 - attempts}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isVerifying || code.length !== 6}
          className={this.getSubmitButtonStyles(isVerifying || code.length !== 6)}
        >
          {isVerifying ? 'Verifying...' : 'Verify Code'}
        </button>
      </form>
    );
  }

  private async handleSubmit(e: React.FormEvent): Promise<void> {
    e.preventDefault();
    const { code, onVerify } = this.props;

    if (code.length !== 6) return;

    this.setState({ isVerifying: true });
    try {
      await onVerify();
    } finally {
      this.setState({ isVerifying: false });
    }
  }

  private getFormSectionStyles = (): string => css`
    margin-bottom: 24px;
  `;

  private getInstructionStyles = (): string => css`
    color: #6b7280;
    margin-bottom: 16px;
  `;

  private getCodeInputStyles = (): string => css`
    width: 100%;
    padding: 16px;
    border: 2px solid #e5e7eb;
    border-radius: 8px;
    font-size: 24px;
    text-align: center;
    letter-spacing: 8px;
    font-family: monospace;
    font-weight: 600;
  `;

  private getAttemptsStyles = (): string => css`
    color: #f59e0b;
    font-size: 14px;
    margin-top: 8px;
  `;

  private getSubmitButtonStyles = (disabled: boolean): string => css`
    background-color: ${disabled ? '#9ca3af' : '#3b82f6'};
    color: white;
    border: none;
    border-radius: 8px;
    padding: 16px 24px;
    font-size: 16px;
    font-weight: 500;
    cursor: ${disabled ? 'not-allowed' : 'pointer'};
    width: 100%;
  `;
}

/**
 * MFA Management Component Class
 * 
 * Displays and manages existing MFA enrollments
 */
export class MFAManagement extends PureComponent<IMFAManagementProps, { showDisableConfirm: string | null }> {
  constructor(props: IMFAManagementProps) {
    super(props);
    this.state = { showDisableConfirm: null };
    this.handleDisableMFA = this.handleDisableMFA.bind(this);
  }

  public override render(): ReactNode {
    const { userId } = this.props;
    const { showDisableConfirm } = this.state;
    const mfaProps = withMFA(userId);

    const {
      enrollments,
      availableMethods,
      isLoading,
      error,
      getMethodStatus
    } = mfaProps;

    if (isLoading) {
      return (
        <div className={this.getLoadingStyles()}>
          <div className={this.getLoadingIconStyles()}>⏳</div>
          <p>Loading MFA settings...</p>
        </div>
      );
    }

    return (
      <div className={this.getContainerStyles()}>
        <h2 className={this.getTitleStyles()}>
          🔐 Multi-Factor Authentication
        </h2>
        <p className={this.getSubtitleStyles()}>
          Manage your multi-factor authentication methods.
        </p>

        {error && (
          <div className={this.getErrorStyles()}>
            <p className={this.getErrorTextStyles()}>❌ {error}</p>
          </div>
        )}

        {/* Active Methods */}
        <div className={this.getSectionStyles()}>
          <h3 className={this.getSectionTitleStyles()}>
            Active Methods
          </h3>

          {enrollments.filter((e: any) => e.status === 'active').length === 0 ? (
            <div className={this.getEmptyStateStyles()}>
              <div className={this.getEmptyIconStyles()}>🔒</div>
              <p className={this.getEmptyTextStyles()}>
                No MFA methods are currently enabled
              </p>
            </div>
          ) : (
            <div className={this.getMethodsGridStyles()}>
              {enrollments
                .filter((e: any) => e.status === 'active')
                .map((enrollment: any) => (
                  <div
                    key={enrollment.id}
                    className={this.getMethodCardStyles()}
                  >
                    <div className={this.getMethodContentStyles()}>
                      <div className={this.getMethodIconStyles()}>{enrollment.method.icon}</div>
                      <div className={this.getMethodInfoStyles()}>
                        <h4 className={this.getMethodNameStyles()}>
                          {enrollment.method.name}
                        </h4>
                        <p className={this.getMethodDescriptionStyles()}>
                          {enrollment.method.description}
                        </p>
                        <div className={this.getMethodMetadataStyles()}>
                          Added: {new Date(enrollment.metadata.enrolledAt).toLocaleDateString()}
                          {enrollment.metadata.lastUsed && (
                            <span> • Last used: {new Date(enrollment.metadata.lastUsed).toLocaleDateString()}</span>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => this.setState({ showDisableConfirm: enrollment.id })}
                        className={this.getDisableButtonStyles()}
                      >
                        Disable
                      </button>
                    </div>

                    {showDisableConfirm === enrollment.id && (
                      <div className={this.getConfirmDialogStyles()}>
                        <p className={this.getConfirmTextStyles()}>
                          Are you sure you want to disable {enrollment.method.name}? This will reduce your account security.
                        </p>
                        <div className={this.getConfirmButtonsStyles()}>
                          <button
                            onClick={() => this.handleDisableMFA(enrollment.id)}
                            className={this.getConfirmButtonStyles()}
                          >
                            Yes, Disable
                          </button>
                          <button
                            onClick={() => this.setState({ showDisableConfirm: null })}
                            className={this.getCancelButtonStyles()}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* Available Methods */}
        <div>
          <h3 className={this.getSectionTitleStyles()}>
            Available Methods
          </h3>

          <div className={this.getMethodsGridStyles()}>
            {availableMethods
              .filter((method: any) => getMethodStatus(method.type) === 'not-enrolled')
              .map((method: any) => (
                <div
                  key={method.type}
                  className={this.getAvailableMethodStyles()}
                >
                  <div className={this.getMethodContentStyles()}>
                    <div className={this.getMethodIconStyles()}>{method.icon}</div>
                    <div className={this.getMethodInfoStyles()}>
                      <h4 className={this.getMethodNameStyles()}>
                        {method.name}
                      </h4>
                      <p className={this.getMethodDescriptionStyles()}>
                        {method.description}
                      </p>
                    </div>
                    <button className={this.getSetupButtonStyles()}>
                      Set Up
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    );
  }

  private async handleDisableMFA(enrollmentId: string): Promise<void> {
    const { userId } = this.props;
    const mfaProps = withMFA(userId);

    try {
      await mfaProps.disableMFA(enrollmentId);
      this.setState({ showDisableConfirm: null });
      await mfaProps.refreshMethods();
    } catch (err) {
      console.error('Failed to disable MFA:', err);
    }
  }

  private getMethodStatus = (methodType: string): string => {
    const { userId } = this.props;
    const mfaProps = withMFA(userId);
    return mfaProps.getMethodStatus(methodType);
  };

  // Style methods
  private getLoadingStyles = (): string => css`
    text-align: center;
    padding: 40px;
  `;

  private getLoadingIconStyles = (): string => css`
    font-size: 24px;
    margin-bottom: 16px;
  `;

  private getContainerStyles = (): string => css`
    max-width: 800px;
    margin: 0 auto;
  `;

  private getTitleStyles = (): string => css`
    font-size: 24px;
    font-weight: 600;
    margin-bottom: 16px;
  `;

  private getSubtitleStyles = (): string => css`
    color: #6b7280;
    margin-bottom: 24px;
  `;

  private getErrorStyles = (): string => css`
    background-color: #fee2e2;
    border: 1px solid #fecaca;
    border-radius: 8px;
    padding: 16px;
    margin-bottom: 20px;
  `;

  private getErrorTextStyles = (): string => css`
    color: #dc2626;
    margin: 0;
  `;

  private getSectionStyles = (): string => css`
    margin-bottom: 32px;
  `;

  private getSectionTitleStyles = (): string => css`
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 16px;
  `;

  private getMethodsGridStyles = (): string => css`
    display: grid;
    gap: 12px;
  `;

  private getEmptyStateStyles = (): string => css`
    background-color: #f3f4f6;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    padding: 24px;
    text-align: center;
  `;

  private getEmptyIconStyles = (): string => css`
    font-size: 32px;
    margin-bottom: 8px;
  `;

  private getEmptyTextStyles = (): string => css`
    color: #6b7280;
    margin: 0;
  `;

  private getMethodCardStyles = (): string => css`
    border: 2px solid #10b981;
    border-radius: 12px;
    padding: 20px;
    background-color: #f0fdf4;
  `;

  private getMethodContentStyles = (): string => css`
    display: flex;
    align-items: center;
    gap: 16px;
  `;

  private getMethodIconStyles = (): string => css`
    font-size: 32px;
  `;

  private getMethodInfoStyles = (): string => css`
    flex: 1;
  `;

  private getMethodNameStyles = (): string => css`
    margin: 0 0 4px 0;
    font-size: 16px;
    font-weight: 600;
  `;

  private getMethodDescriptionStyles = (): string => css`
    margin: 0 0 8px 0;
    color: #6b7280;
    font-size: 14px;
  `;

  private getMethodMetadataStyles = (): string => css`
    font-size: 12px;
    color: #059669;
  `;

  private getDisableButtonStyles = (): string => css`
    background-color: #dc2626;
    color: white;
    border: none;
    border-radius: 6px;
    padding: 8px 16px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
  `;

  private getConfirmDialogStyles = (): string => css`
    margin-top: 16px;
    padding: 12px;
    background-color: #fef2f2;
    border: 1px solid #fecaca;
    border-radius: 6px;
  `;

  private getConfirmTextStyles = (): string => css`
    margin: 0 0 12px 0;
    color: #991b1b;
    font-size: 14px;
  `;

  private getConfirmButtonsStyles = (): string => css`
    display: flex;
    gap: 8px;
  `;

  private getConfirmButtonStyles = (): string => css`
    background-color: #dc2626;
    color: white;
    border: none;
    border-radius: 4px;
    padding: 6px 12px;
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
  `;

  private getCancelButtonStyles = (): string => css`
    background-color: #6b7280;
    color: white;
    border: none;
    border-radius: 4px;
    padding: 6px 12px;
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
  `;

  private getAvailableMethodStyles = (): string => css`
    border: 2px solid #e5e7eb;
    border-radius: 12px;
    padding: 20px;
    background-color: white;
  `;

  private getSetupButtonStyles = (): string => css`
    background-color: #3b82f6;
    color: white;
    border: none;
    border-radius: 6px;
    padding: 8px 16px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
  `;
}

export default MFAVerification;
