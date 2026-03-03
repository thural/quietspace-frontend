/** @jsx jsx */
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import {
  TOTPVerification,
  SMSVerification,
  BackupCodeVerification,
  BiometricVerification,
  SecurityKeyVerification
} from '@quiet-space/ui-library';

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
          <TOTPVerification
            code={verificationCode}
            onCodeChange={this.handleCodeChange}
            onVerify={() => this.handleVerification(verificationCode)}
            attempts={verificationAttempts}
            isVerifying={isVerifying}
            theme={{
              colors: {
                brand: { 500: '#3b82f6' },
                text: { primary: '#1f2937', secondary: '#6b7280' },
                semantic: { error: '#dc2626' },
                border: { light: '#e5e7eb' }
              }
            }}
          />
        )}

        {currentMethod === 'sms' && (
          <SMSVerification
            code={verificationCode}
            onCodeChange={this.handleCodeChange}
            onVerify={() => this.handleVerification(verificationCode)}
            attempts={verificationAttempts}
            isVerifying={isVerifying}
            onResend={this.handleResend}
            canResend={canResend}
            resendTimer={resendTimer}
            theme={{
              colors: {
                brand: { 500: '#3b82f6' },
                text: { primary: '#1f2937', secondary: '#6b7280' },
                semantic: { error: '#dc2626' },
                border: { light: '#e5e7eb' }
              }
            }}
          />
        )}

        {currentMethod === 'backup-codes' && (
          <BackupCodeVerification
            code={backupCode}
            onCodeChange={this.handleBackupCodeChange}
            onVerify={() => this.handleVerification(backupCode)}
            attempts={verificationAttempts}
            isVerifying={isVerifying}
            theme={{
              colors: {
                brand: { 500: '#dc2626' },
                text: { primary: '#1f2937', secondary: '#6b7280' },
                semantic: { warning: '#f59e0b' },
                border: { light: '#e5e7eb' }
              }
            }}
          />
        )}

        {currentMethod === 'biometric' && (
          <BiometricVerification
            onVerify={() => this.handleVerification('biometric')}
            attempts={verificationAttempts}
            isVerifying={isVerifying}
            theme={{
              colors: {
                brand: { 500: '#3b82f6' },
                text: { primary: '#1f2937', secondary: '#6b7280' },
                semantic: { warning: '#f59e0b' },
                background: { primary: '#ffffff' },
                border: { light: '#e5e7eb' }
              }
            }}
          />
        )}

        {currentMethod === 'security-key' && (
          <SecurityKeyVerification
            onVerify={() => this.handleVerification('security-key')}
            attempts={verificationAttempts}
            isVerifying={isVerifying}
            theme={{
              colors: {
                brand: { 500: '#3b82f6' },
                text: { primary: '#1f2937', secondary: '#6b7280' },
                semantic: { warning: '#f59e0b', success: '#10b981' },
                background: { primary: '#ffffff' },
                border: { light: '#e5e7eb' }
              }
            }}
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

export default MFAVerification;
