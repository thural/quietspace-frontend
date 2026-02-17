import { BaseClassComponent } from "@/shared/components/base/BaseClassComponent";
import { useMFAVerification } from '@features/auth/application/hooks/useMFA';
import React from 'react';
import { IMFAMethod, IMFAVerificationProps, IMFAVerificationState } from './interfaces/IMFAVerification';

/**
 * MFA Verification Service - Handles MFA operations and data management
 */
class MFAVerificationService {
  private mfaVerification: any;

  constructor(mfaVerification: any) {
    this.mfaVerification = mfaVerification;
  }

  /**
   * Create MFA challenge
   */
  async createChallenge(requiredMethods?: string[]): Promise<void> {
    try {
      await this.mfaVerification.createChallenge(requiredMethods);
    } catch (error) {
      console.error('Failed to create challenge:', error);
      throw error;
    }
  }

  /**
   * Start verification with method
   */
  async startVerification(method: IMFAMethod): Promise<void> {
    try {
      await this.mfaVerification.startVerification(method.type);
    } catch (error) {
      console.error('Failed to start verification:', error);
      throw error;
    }
  }

  /**
   * Complete verification
   */
  async completeVerification(): Promise<void> {
    try {
      await this.mfaVerification.completeVerification();
    } catch (error) {
      console.error('Failed to complete verification:', error);
      throw error;
    }
  }

  /**
   * Attempt verification
   */
  async attemptVerification(code: string): Promise<boolean> {
    try {
      return await this.mfaVerification.attemptVerification(code);
    } catch (error) {
      console.error('Verification attempt failed:', error);
      throw error;
    }
  }

  /**
   * Get available methods
   */
  getAvailableMethods(): IMFAMethod[] {
    return this.mfaVerification.availableMethods || [];
  }

  /**
   * Get current challenge
   */
  getCurrentChallenge(): any {
    return this.mfaVerification.currentChallenge;
  }

  /**
   * Get current method
   */
  getCurrentMethod(): IMFAMethod | null {
    return this.mfaVerification.currentMethod || null;
  }

  /**
   * Get verification attempts
   */
  getVerificationAttempts(): number {
    return this.mfaVerification.verificationAttempts || 0;
  }

  /**
   * Get loading state
   */
  getLoadingState(): boolean {
    return this.mfaVerification.isLoading || false;
  }

  /**
   * Get error state
   */
  getErrorState(): string | null {
    return this.mfaVerification.error || null;
  }

  /**
   * Get verifying state
   */
  getVerifyingState(): boolean {
    return this.mfaVerification.isVerifying || false;
  }
}

/**
 * MFAVerification Component - Class-based implementation
 * 
 * Provides a complete MFA verification flow with:
 * - Method selection for verification
 * - TOTP code verification
 * - SMS code verification
 * - Backup code verification
 * - Biometric authentication
 * - Security key verification
 * Extends BaseClassComponent for consistent architecture and error handling.
 */
class MFAVerification extends BaseClassComponent<IMFAVerificationProps, IMFAVerificationState> {
  private mfaService: MFAVerificationService;
  private mfaVerification: any;

  constructor(props: IMFAVerificationProps) {
    super(props);

    this.mfaVerification = useMFAVerification(props.userId);
    this.mfaService = new MFAVerificationService(this.mfaVerification);

    this.state = {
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
  }

  override componentDidMount(): void {
    this.setState({ isMounted: true });
    this.initializeMFAVerification();
  }

  override componentDidUpdate(prevProps: IMFAVerificationProps): void {
    if (prevProps.userId !== this.props.userId) {
      this.mfaVerification = useMFAVerification(this.props.userId);
      this.mfaService = new MFAVerificationService(this.mfaVerification);
      this.initializeMFAVerification();
    }
  }

  override componentWillUnmount(): void {
    this.setState({ isMounted: false });
  }

  /**
   * Initialize MFA verification
   */
  private initializeMFAVerification = async (): Promise<void> => {
    try {
      this.setState({ isLoading: true, hasError: false, error: null });

      await this.mfaService.createChallenge(this.props.requiredMethods);

      const currentMethod = this.mfaService.getCurrentMethod();
      const challengeData = this.mfaService.getCurrentChallenge();

      this.setState({
        selectedMethod: currentMethod || { type: 'totp', name: 'TOTP', description: 'Time-based one-time password', icon: '🔢' },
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

      if (this.props.onError) {
        this.props.onError(error as Error);
      }
    }
  };

  /**
   * Handle verification attempt
   */
  private handleVerification = async (code: string): Promise<void> => {
    if (!this.state.challengeData || !this.state.selectedMethod) return;

    try {
      this.setState({ isVerifying: true });

      const success = await this.mfaService.attemptVerification(code);

      if (success) {
        await this.mfaService.completeVerification();
        this.props.onVerificationComplete(true);
      } else {
        const newAttempts = this.state.verificationAttempts + 1;
        this.setState({ verificationAttempts: newAttempts });

        if (newAttempts >= (this.props.maxAttempts || 3)) {
          this.props.onVerificationComplete(false);
        }
      }
    } catch (error) {
      console.error('Verification failed:', error);
    } finally {
      this.setState({ isVerifying: false });
    }
  };

  /**
   * Handle method selection
   */
  private handleMethodSelection = async (method: IMFAMethod): Promise<void> => {
    try {
      this.setState({ isLoading: true });

      await this.mfaService.startVerification(method);

      this.setState({
        selectedMethod: method,
        currentStep: 'verification',
        isLoading: false
      });

      if (this.props.onMethodSelected) {
        this.props.onMethodSelected(method);
      }
    } catch (error) {
      this.setState({
        hasError: true,
        error: error as Error,
        isLoading: false
      });
    }
  };

  /**
   * Handle back to method selection
   */
  private handleBackToMethods = async (): Promise<void> => {
    try {
      await this.mfaService.completeVerification();

      this.setState({
        selectedMethod: null,
        currentStep: 'method-selection',
        verificationData: {
          totpCode: '',
          smsCode: '',
          backupCode: '',
          emailCode: '',
          biometricData: null,
          securityKeyData: null
        }
      });
    } catch (error) {
      console.error('Failed to go back to methods:', error);
    }
  };

  /**
   * Update verification data
   */
  private updateVerificationData = (field: keyof IMFAVerificationState['verificationData'], value: any): void => {
    this.setState({
      verificationData: {
        ...this.state.verificationData,
        [field]: value
      }
    });
  };

  /**
   * Render loading state
   */
  private renderLoadingState = (): React.ReactNode => {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <div style={{ fontSize: '24px', marginBottom: '16px' }}>⏳</div>
        <p>Preparing verification...</p>
      </div>
    );
  };

  /**
   * Render error state
   */
  private renderErrorState = (): React.ReactNode => {
    const { error } = this.state;
    return (
      <div style={{
        backgroundColor: '#fee2e2',
        border: '1px solid #fecaca',
        borderRadius: '8px',
        padding: '16px',
        marginBottom: '20px'
      }}>
        <p style={{ color: '#dc2626', margin: 0 }}>❌ {error?.message || 'An error occurred'}</p>
      </div>
    );
  };

  /**
   * Render method selection
   */
  private renderMethodSelection = (): React.ReactNode => {
    const availableMethods = this.mfaService.getAvailableMethods();

    return (
      <div style={{ maxWidth: '500px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '16px' }}>
          🔐 Verify Your Identity
        </h2>
        <p style={{ color: '#6b7280', marginBottom: '24px' }}>
          Choose a method to verify your identity:
        </p>

        <div style={{ display: 'grid', gap: '12px' }}>
          {availableMethods.map((method) => (
            <button
              key={method.type}
              onClick={() => this.handleMethodSelection(method)}
              style={{
                border: '2px solid #e5e7eb',
                borderRadius: '12px',
                padding: '20px',
                cursor: 'pointer',
                transition: 'all 0.2s ease-in-out',
                backgroundColor: 'white',
                textAlign: 'left',
                width: '100%'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = '#3b82f6';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = '#e5e7eb';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ fontSize: '32px' }}>{method.icon}</div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: '0 0 4px 0', fontSize: '18px', fontWeight: '600' }}>
                    {method.name}
                  </h3>
                  <p style={{ margin: 0, color: '#6b7280', fontSize: '14px' }}>
                    {method.description}
                  </p>
                </div>
                <div style={{ fontSize: '20px', color: '#6b7280' }}>
                  →
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  };

  /**
   * Render verification interface
   */
  private renderVerificationInterface = (): React.ReactNode => {
    const { selectedMethod, verificationData, verificationAttempts } = this.state;

    return (
      <div style={{ maxWidth: '500px', margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <button
            onClick={this.handleBackToMethods}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '20px',
              cursor: 'pointer',
              color: '#6b7280'
            }}
          >
            ←
          </button>
          <h2 style={{ fontSize: '24px', fontWeight: '600', margin: 0 }}>
            Verify with {selectedMethod?.name}
          </h2>
        </div>

        {selectedMethod?.type === 'totp' && (
          <div>
            <p style={{ color: '#6b7280', marginBottom: '16px' }}>
              Enter the 6-digit code from your authenticator app:
            </p>
            <input
              type="text"
              value={verificationData.totpCode}
              onChange={(e) => this.updateVerificationData('totpCode', e.target.value.replace(/\D/g, ''))}
              placeholder="000000"
              maxLength={6}
              autoFocus
              style={{
                width: '100%',
                padding: '16px',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '24px',
                textAlign: 'center',
                letterSpacing: '8px',
                fontFamily: 'monospace',
                fontWeight: '600'
              }}
            />
            {verificationAttempts > 0 && (
              <p style={{ color: '#f59e0b', fontSize: '14px', marginTop: '8px' }}>
                ⚠️ Attempts remaining: {3 - verificationAttempts}
              </p>
            )}
            <button
              onClick={() => this.handleVerification(verificationData.totpCode)}
              disabled={verificationData.totpCode.length !== 6}
              style={{
                backgroundColor: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                padding: '16px 24px',
                fontSize: '16px',
                fontWeight: '500',
                cursor: verificationData.totpCode.length !== 6 ? 'not-allowed' : 'pointer',
                width: '100%',
                marginTop: '16px'
              }}
            >
              Verify Code
            </button>
          </div>
        )}

        {selectedMethod?.type === 'sms' && (
          <div>
            <p style={{ color: '#6b7280', marginBottom: '16px' }}>
              Enter the 6-digit code sent to your phone:
            </p>
            <input
              type="text"
              value={verificationData.smsCode}
              onChange={(e) => this.updateVerificationData('smsCode', e.target.value.replace(/\D/g, ''))}
              placeholder="000000"
              maxLength={6}
              autoFocus
              style={{
                width: '100%',
                padding: '16px',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '24px',
                textAlign: 'center',
                letterSpacing: '8px',
                fontFamily: 'monospace',
                fontWeight: '600'
              }}
            />
            {verificationAttempts > 0 && (
              <p style={{ color: '#f59e0b', fontSize: '14px', marginTop: '8px' }}>
                ⚠️ Attempts remaining: {3 - verificationAttempts}
              </p>
            )}
            <button
              onClick={() => this.handleVerification(verificationData.smsCode)}
              disabled={verificationData.smsCode.length !== 6}
              style={{
                backgroundColor: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                padding: '16px 24px',
                fontSize: '16px',
                fontWeight: '500',
                cursor: verificationData.smsCode.length !== 6 ? 'not-allowed' : 'pointer',
                width: '100%',
                marginTop: '16px'
              }}
            >
              Verify Code
            </button>
          </div>
        )}

        {selectedMethod?.type === 'backup-codes' && (
          <div>
            <div style={{
              backgroundColor: '#fef3c7',
              border: '1px solid #fde68a',
              borderRadius: '8px',
              padding: '16px',
              marginBottom: '16px'
            }}>
              <h4 style={{ margin: '0 0 8px 0', fontSize: '14px', fontWeight: '600', color: '#92400e' }}>
                ⚠️ Use Backup Code
              </h4>
              <p style={{ margin: 0, color: '#92400e', fontSize: '14px' }}>
                Backup codes can only be used once. Each code is 8 characters long.
              </p>
            </div>
            <input
              type="text"
              value={verificationData.backupCode}
              onChange={(e) => this.updateVerificationData('backupCode', e.target.value.toUpperCase())}
              placeholder="XXXXXXXX"
              maxLength={8}
              autoFocus
              style={{
                width: '100%',
                padding: '16px',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '20px',
                textAlign: 'center',
                letterSpacing: '4px',
                fontFamily: 'monospace',
                fontWeight: '600',
                textTransform: 'uppercase'
              }}
            />
            {verificationAttempts > 0 && (
              <p style={{ color: '#f59e0b', fontSize: '14px', marginTop: '8px' }}>
                ⚠️ Attempts remaining: {3 - verificationAttempts}
              </p>
            )}
            <button
              onClick={() => this.handleVerification(verificationData.backupCode)}
              disabled={verificationData.backupCode.length !== 8}
              style={{
                backgroundColor: '#dc2626',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                padding: '16px 24px',
                fontSize: '16px',
                fontWeight: '500',
                cursor: verificationData.backupCode.length !== 8 ? 'not-allowed' : 'pointer',
                width: '100%',
                marginTop: '16px'
              }}
            >
              Use Backup Code
            </button>
          </div>
        )}

        {selectedMethod?.type === 'biometric' && (
          <div>
            <div style={{
              backgroundColor: '#f0f9ff',
              border: '1px solid #bae6fd',
              borderRadius: '8px',
              padding: '24px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>👆</div>
              <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', fontWeight: '600', color: '#0369a1' }}>
                Biometric Authentication
              </h3>
              <p style={{ margin: '0 0 16px 0', color: '#0369a1', fontSize: '14px' }}>
                Place your finger on the sensor or look at your camera
              </p>
            </div>
            {verificationAttempts > 0 && (
              <p style={{ color: '#f59e0b', fontSize: '14px', marginTop: '8px', textAlign: 'center' }}>
                ⚠️ Attempts remaining: {3 - verificationAttempts}
              </p>
            )}
            <button
              onClick={() => this.handleVerification('biometric')}
              style={{
                backgroundColor: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                padding: '16px 24px',
                fontSize: '16px',
                fontWeight: '500',
                cursor: 'pointer',
                width: '100%',
                marginTop: '16px'
              }}
            >
              Start Biometric Scan
            </button>
          </div>
        )}

        {selectedMethod?.type === 'security-key' && (
          <div>
            <div style={{
              backgroundColor: '#f0fdf4',
              border: '1px solid #bbf7d0',
              borderRadius: '8px',
              padding: '24px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔐</div>
              <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', fontWeight: '600', color: '#166534' }}>
                Security Key Authentication
              </h3>
              <p style={{ margin: '0 0 16px 0', color: '#166534', fontSize: '14px' }}>
                Insert your security key and touch it when prompted
              </p>
            </div>
            {verificationAttempts > 0 && (
              <p style={{ color: '#f59e0b', fontSize: '14px', marginTop: '8px', textAlign: 'center' }}>
                ⚠️ Attempts remaining: {3 - verificationAttempts}
              </p>
            )}
            <button
              onClick={() => this.handleVerification('security-key')}
              style={{
                backgroundColor: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                padding: '16px 24px',
                fontSize: '16px',
                fontWeight: '500',
                cursor: 'pointer',
                width: '100%',
                marginTop: '16px'
              }}
            >
              Use Security Key
            </button>
          </div>
        )}

        {selectedMethod?.type === 'email' && (
          <div>
            <p style={{ color: '#6b7280', marginBottom: '16px' }}>
              Enter the 6-digit code sent to your email:
            </p>
            <input
              type="text"
              value={verificationData.emailCode}
              onChange={(e) => this.updateVerificationData('emailCode', e.target.value.replace(/\D/g, ''))}
              placeholder="000000"
              maxLength={6}
              autoFocus
              style={{
                width: '100%',
                padding: '16px',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '24px',
                textAlign: 'center',
                letterSpacing: '8px',
                fontFamily: 'monospace',
                fontWeight: '600'
              }}
            />
            {verificationAttempts > 0 && (
              <p style={{ color: '#f59e0b', fontSize: '14px', marginTop: '8px' }}>
                ⚠️ Attempts remaining: {3 - verificationAttempts}
              </p>
            )}
            <button
              onClick={() => this.handleVerification(verificationData.emailCode)}
              disabled={verificationData.emailCode.length !== 6}
              style={{
                backgroundColor: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                padding: '16px 24px',
                fontSize: '16px',
                fontWeight: '500',
                cursor: verificationData.emailCode.length !== 6 ? 'not-allowed' : 'pointer',
                width: '100%',
                marginTop: '16px'
              }}
            >
              Verify Code
            </button>
          </div>
        )}
      </div>
    );
  };

  /**
   * Main render method
   */
  override render(): React.ReactNode {
    const { isLoading, hasError, currentStep } = this.state;

    if (isLoading) {
      return this.renderLoadingState();
    }

    if (hasError) {
      return this.renderErrorState();
    }

    if (currentStep === 'method-selection') {
      return this.renderMethodSelection();
    }

    if (currentStep === 'verification') {
      return this.renderVerificationInterface();
    }

    return null;
  }
}

export default MFAVerification;
