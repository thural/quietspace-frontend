/** @jsx jsx */
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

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
  isVerifying: boolean;
  currentMethod: string | null;
  availableMethods: any[];
  isLoading: boolean;
  error: string | null;
  verificationAttempts: number;
  canResend: boolean;
  resendTimer: number;
}

/**
 * MFA Verification Component
 * 
 * Simplified class component version that follows enterprise patterns
 * without complex hook dependencies
 */
export class MFAVerification extends PureComponent<IMFAVerificationProps, IMFAVerificationState> {
  private resendTimerInterval: NodeJS.Timeout | null = null;

  constructor(props: IMFAVerificationProps) {
    super(props);
    
    this.state = {
      verificationCode: '',
      backupCode: '',
      isVerifying: false,
      currentMethod: null,
      availableMethods: [],
      isLoading: false,
      error: null,
      verificationAttempts: 0,
      canResend: true,
      resendTimer: 0
    };

    // Bind methods
    this.handleVerification = this.handleVerification.bind(this);
    this.handleMethodSelect = this.handleMethodSelect.bind(this);
    this.handleCodeChange = this.handleCodeChange.bind(this);
    this.handleBackupCodeChange = this.handleBackupCodeChange.bind(this);
    this.handleResend = this.handleResend.bind(this);
    this.handleBack = this.handleBack.bind(this);
  }

  public override componentDidMount(): void {
    this.loadAvailableMethods();
  }

  public override componentWillUnmount(): void {
    this.clearResendTimer();
  }

  public override render(): ReactNode {
    const { currentMethod, availableMethods, isLoading, error, verificationAttempts } = this.state;

    if (isLoading) {
      return this.renderLoadingState();
    }

    if (error) {
      return this.renderErrorState(error);
    }

    // Method Selection
    if (!currentMethod && availableMethods.length > 0) {
      return this.renderMethodSelection(availableMethods);
    }

    // Verification Interface
    if (currentMethod) {
      return this.renderVerificationInterface(currentMethod, verificationAttempts);
    }

    return null;
  }

  private loadAvailableMethods(): void {
    // Simulate loading available methods
    this.setState({ isLoading: true });

    // Mock available methods - in real implementation, this would come from API
    const mockMethods = [
      {
        type: 'totp',
        name: 'Authenticator App',
        description: 'Use a code from your authenticator app',
        icon: '📱'
      },
      {
        type: 'sms',
        name: 'SMS Verification',
        description: 'Receive a code via text message',
        icon: '💬'
      },
      {
        type: 'backup-codes',
        name: 'Backup Codes',
        description: 'Use one of your backup codes',
        icon: '🔑'
      },
      {
        type: 'biometric',
        name: 'Biometric',
        description: 'Use fingerprint or face recognition',
        icon: '👆'
      },
      {
        type: 'security-key',
        name: 'Security Key',
        description: 'Use a physical security key',
        icon: '🔐'
      }
    ];

    setTimeout(() => {
      this.setState({ 
        availableMethods: mockMethods, 
        isLoading: false 
      });
    }, 1000);
  }

  private async handleVerification(code: string): Promise<void> {
    const { onVerificationComplete } = this.props;

    this.setState({ isVerifying: true });

    try {
      // Simulate verification - in real implementation, this would call API
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock successful verification
      const success = code.length >= 4; // Simple mock validation
      
      if (success) {
        onVerificationComplete(true);
      } else {
        this.setState(prev => ({ 
          verificationAttempts: prev.verificationAttempts + 1 
        }));
        
        if (this.state.verificationAttempts >= 2) {
          onVerificationComplete(false);
        }
      }
    } catch (err) {
      this.setState({ error: 'Verification failed. Please try again.' });
    } finally {
      this.setState({ isVerifying: false });
    }
  }

  private handleMethodSelect = (method: any): void => {
    this.setState({ currentMethod: method.type });
  };

  private handleCodeChange = (code: string): void => {
    this.setState({ verificationCode: code });
  };

  private handleBackupCodeChange = (code: string): void => {
    this.setState({ backupCode: code });
  };

  private handleResend = (): void => {
    this.setState({ canResend: false, resendTimer: 60 });
    
    this.resendTimerInterval = setInterval(() => {
      this.setState(prev => {
        if (prev.resendTimer <= 1) {
          this.clearResendTimer();
          return { canResend: true, resendTimer: 0 };
        }
        return { ...prev, resendTimer: prev.resendTimer - 1 };
      });
    }, 1000);
  };

  private handleBack = (): void => {
    this.setState({ 
      currentMethod: null, 
      verificationCode: '', 
      backupCode: '',
      verificationAttempts: 0 
    });
  };

  private clearResendTimer = (): void => {
    if (this.resendTimerInterval) {
      clearInterval(this.resendTimerInterval);
      this.resendTimerInterval = null;
    }
  };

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

  private renderMethodSelection(availableMethods: any[]): ReactNode {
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
              onClick={() => this.handleMethodSelect(method)}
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

  private renderVerificationInterface(currentMethod: string, verificationAttempts: number): ReactNode {
    const { verificationCode, backupCode, isVerifying, canResend, resendTimer } = this.state;

    return (
      <div className={this.getContainerStyles()}>
        <div className={this.getVerificationHeaderStyles()}>
          <button
            onClick={this.handleBack}
            className={this.getBackButtonStyles()}
          >
            ←
          </button>
          <h2 className={this.getTitleStyles()}>
            Verify with {this.getMethodName(currentMethod)}
          </h2>
        </div>

        {currentMethod === 'totp' && (
          <TOTPVerificationClass
            code={verificationCode}
            onCodeChange={this.handleCodeChange}
            onVerify={() => this.handleVerification(verificationCode)}
            attempts={verificationAttempts}
            isVerifying={isVerifying}
          />
        )}

        {currentMethod === 'sms' && (
          <SMSVerificationClass
            code={verificationCode}
            onCodeChange={this.handleCodeChange}
            onVerify={() => this.handleVerification(verificationCode)}
            attempts={verificationAttempts}
            isVerifying={isVerifying}
            onResend={this.handleResend}
            canResend={canResend}
            resendTimer={resendTimer}
          />
        )}

        {currentMethod === 'backup-codes' && (
          <BackupCodeVerificationClass
            code={backupCode}
            onCodeChange={this.handleBackupCodeChange}
            onVerify={() => this.handleVerification(backupCode)}
            attempts={verificationAttempts}
            isVerifying={isVerifying}
          />
        )}

        {currentMethod === 'biometric' && (
          <BiometricVerificationClass
            onVerify={() => this.handleVerification('biometric')}
            attempts={verificationAttempts}
            isVerifying={isVerifying}
          />
        )}

        {currentMethod === 'security-key' && (
          <SecurityKeyVerificationClass
            onVerify={() => this.handleVerification('security-key')}
            attempts={verificationAttempts}
            isVerifying={isVerifying}
          />
        )}
      </div>
    );
  }

  private getMethodName = (methodType: string): string => {
    const methodNames: Record<string, string> = {
      'totp': 'Authenticator App',
      'sms': 'SMS Verification',
      'backup-codes': 'Backup Codes',
      'biometric': 'Biometric',
      'security-key': 'Security Key'
    };
    return methodNames[methodType] || 'Unknown Method';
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
 * Interface for TOTP Verification component props
 */
interface ITOTPVerificationProps {
  code: string;
  onCodeChange: (code: string) => void;
  onVerify: () => void;
  attempts: number;
  isVerifying: boolean;
}

/**
 * TOTP Verification Component Class
 */
class TOTPVerificationClass extends PureComponent<ITOTPVerificationProps> {
  constructor(props: ITOTPVerificationProps) {
    super(props);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  public override render(): ReactNode {
    const { code, onCodeChange, onVerify, attempts, isVerifying } = this.props;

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

  private handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    const { code, onVerify } = this.props;
    
    if (code.length !== 6) return;

    onVerify();
  };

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
 * Interface for SMS Verification component props
 */
interface ISMSVerificationProps {
  code: string;
  onCodeChange: (code: string) => void;
  onVerify: () => void;
  attempts: number;
  isVerifying: boolean;
  onResend: () => void;
  canResend: boolean;
  resendTimer: number;
}

/**
 * SMS Verification Component Class
 */
class SMSVerificationClass extends PureComponent<ISMSVerificationProps> {
  constructor(props: ISMSVerificationProps) {
    super(props);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  public override render(): ReactNode {
    const { code, onCodeChange, onVerify, attempts, isVerifying, onResend, canResend, resendTimer } = this.props;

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

  private handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    const { code, onVerify } = this.props;
    
    if (code.length !== 6) return;

    onVerify();
  };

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
 * Interface for Backup Code Verification component props
 */
interface IBackupCodeVerificationProps {
  code: string;
  onCodeChange: (code: string) => void;
  onVerify: () => void;
  attempts: number;
  isVerifying: boolean;
}

/**
 * Backup Code Verification Component Class
 */
class BackupCodeVerificationClass extends PureComponent<IBackupCodeVerificationProps> {
  constructor(props: IBackupCodeVerificationProps) {
    super(props);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  public override render(): ReactNode {
    const { code, onCodeChange, onVerify, attempts, isVerifying } = this.props;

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

  private handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    const { code, onVerify } = this.props;
    
    if (code.length !== 8) return;

    onVerify();
  };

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
 * Interface for Biometric Verification component props
 */
interface IBiometricVerificationProps {
  onVerify: () => void;
  attempts: number;
  isVerifying: boolean;
}

/**
 * Biometric Verification Component Class
 */
class BiometricVerificationClass extends PureComponent<IBiometricVerificationProps> {
  constructor(props: IBiometricVerificationProps) {
    super(props);
    this.handleVerify = this.handleVerify.bind(this);
  }

  public override render(): ReactNode {
    const { onVerify, attempts, isVerifying } = this.props;

    return (
      <div>
        <div className={this.getBiometricSectionStyles()}>
          <div className={this.getBiometricCardStyles()}>
            <div className={this.getBiometricIconStyles()}>👆</div>
            <h3 className={this.getBiometricTitleStyles()}>
              Biometric Authentication
            </h3>
            <p className={this.getBiometricDescriptionStyles()}>
              Place your finger on sensor or look at your camera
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
          onClick={onVerify}
          disabled={isVerifying}
          className={this.getSubmitButtonStyles(isVerifying)}
        >
          {isVerifying ? 'Verifying...' : 'Start Biometric Scan'}
        </button>
      </div>
    );
  }

  private handleVerify = (): void => {
    this.props.onVerify();
  };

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
 * Interface for Security Key Verification component props
 */
interface ISecurityKeyVerificationProps {
  onVerify: () => void;
  attempts: number;
  isVerifying: boolean;
}

/**
 * Security Key Verification Component Class
 */
class SecurityKeyVerificationClass extends PureComponent<ISecurityKeyVerificationProps> {
  constructor(props: ISecurityKeyVerificationProps) {
    super(props);
    this.handleVerify = this.handleVerify.bind(this);
  }

  public override render(): ReactNode {
    const { onVerify, attempts, isVerifying } = this.props;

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
          onClick={onVerify}
          disabled={isVerifying}
          className={this.getSubmitButtonStyles(isVerifying)}
        >
          {isVerifying ? 'Waiting for Key...' : 'Use Security Key'}
        </button>
      </div>
    );
  }

  private handleVerify = (): void => {
    this.props.onVerify();
  };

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

export default MFAVerification;
