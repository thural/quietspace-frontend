/** @jsx jsx */
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import { useMFA, type UseMFAOptions, type UseMFAReturn } from '@features/auth/application/hooks/useMFA';

/**
 * Interface for withMFA HOC props
 */
interface IWithMFAProps {
  userId: string;
  options?: UseMFAOptions;
}

/**
 * Interface for withMFA injected props
 */
interface IWithMFAInjectedProps {
  // State
  isLoading: boolean;
  error: string | null;
  availableMethods: any[];
  enrollments: any[];
  currentChallenge: any | null;

  // TOTP
  totpEnrollment: any | null;
  isTOTPEnrolling: boolean;

  // SMS
  smsEnrollment: any | null;
  isSMSEnrolling: boolean;

  // Backup Codes
  backupCodes: any | null;
  isGeneratingBackupCodes: boolean;

  // Actions
  enrollTOTP: () => Promise<any>;
  verifyTOTPEnrollment: (enrollmentId: string, code: string) => Promise<boolean>;
  enrollSMS: (phoneNumber: string, countryCode: string) => Promise<any>;
  verifySMSEnrollment: (enrollmentId: string, code: string) => Promise<boolean>;
  generateBackupCodes: () => Promise<any>;
  verifyBackupCode: (code: string) => Promise<boolean>;

  // Challenge flow
  createChallenge: (methods?: string[]) => Promise<any>;
  verifyChallenge: (code: string) => Promise<boolean>;

  // Management
  disableMFA: (enrollmentId: string) => Promise<void>;
  refreshMethods: () => Promise<void>;

  // Utilities
  getMethodStatus: (methodType: string) => string;
  getEnrollmentProgress: () => number;
}

/**
 * Higher-Order Component for MFA functionality
 * 
 * Wraps a component with MFA capabilities using enterprise Java OOP patterns.
 * Provides comprehensive MFA functionality with proper state management
 * and theme integration.
 */
export function withMFA<P extends object>(
  WrappedComponent: React.ComponentType<P & IWithMFAInjectedProps>
): React.ComponentType<P & IWithMFAProps> {

  return class WithMFA extends PureComponent<P & IWithMFAProps, { mfaHook: UseMFAReturn | null }> {
    constructor(props: P & IWithMFAProps) {
      super(props);
      this.state = { mfaHook: null };
    }

    public override componentDidMount(): void {
      this.initializeMFA();
    }

    public override componentDidUpdate(prevProps: P & IWithMFAProps): void {
      if (prevProps.userId !== this.props.userId ||
        JSON.stringify(prevProps.options) !== JSON.stringify(this.props.options)) {
        this.initializeMFA();
      }
    }

    public override componentWillUnmount(): void {
      this.cleanupMFA();
    }

    private initializeMFA = (): void => {
      const { userId, options } = this.props;

      if (userId) {
        const mfaHook = useMFA({ ...options, userId });
        this.setState({ mfaHook });
      }
    };

    private cleanupMFA = (): void => {
      const { mfaHook } = this.state;

      if (mfaHook && mfaHook.cleanup) {
        mfaHook.cleanup();
      }
    };

    public override render(): ReactNode {
      const { mfaHook } = this.state;
      const { userId, options, ...restProps } = this.props;

      if (!mfaHook) {
        return (
          <div className={this.getLoadingStyles()}>
            <div className={this.getSpinnerStyles()} />
            <p>Initializing MFA...</p>
          </div>
        );
      }

      const injectedProps: IWithMFAInjectedProps = {
        // State
        isLoading: mfaHook.isLoading,
        error: mfaHook.error,
        availableMethods: mfaHook.availableMethods || [],
        enrollments: mfaHook.enrollments || [],
        currentChallenge: mfaHook.currentChallenge,

        // TOTP
        totpEnrollment: mfaHook.totpEnrollment,
        isTOTPEnrolling: mfaHook.isTOTPEnrolling,

        // SMS
        smsEnrollment: mfaHook.smsEnrollment,
        isSMSEnrolling: mfaHook.isSMSEnrolling,

        // Backup Codes
        backupCodes: mfaHook.backupCodes,
        isGeneratingBackupCodes: mfaHook.isGeneratingBackupCodes,

        // Actions
        enrollTOTP: mfaHook.enrollTOTP,
        verifyTOTPEnrollment: mfaHook.verifyTOTPEnrollment,
        enrollSMS: mfaHook.enrollSMS,
        verifySMSEnrollment: mfaHook.verifySMSEnrollment,
        generateBackupCodes: mfaHook.generateBackupCodes,
        verifyBackupCode: mfaHook.verifyBackupCode,
        verifyChallenge: (code: string) => {
          if (mfaHook.currentChallenge) {
            return mfaHook.verifyChallenge(
              mfaHook.currentChallenge.id,
              mfaHook.currentChallenge.method?.type || '',
              code
            );
          }
          return Promise.resolve(false);
        },
        createChallenge: mfaHook.createChallenge,
        refreshMethods: mfaHook.refreshMethods,
        disableMFA: async (enrollmentId: string) => {
          await mfaHook.disableMFA(enrollmentId);
        },
        getMethodStatus: mfaHook.getMethodStatus,
        getEnrollmentProgress: mfaHook.getEnrollmentProgress
      };

      return (
        <div className={this.getWrapperStyles()}>
          <WrappedComponent {...(restProps as P)} {...injectedProps} />
        </div>
      );
    }

    // Style methods
    private getLoadingStyles = (): string => css`
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 40px;
      background-color: #f9fafb;
      border-radius: 8px;
    `;

    private getSpinnerStyles = (): string => css`
      width: 24px;
      height: 24px;
      border: 2px solid #e5e7eb;
      border-top: 2px solid #3b82f6;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    `;

    private getWrapperStyles = (): string => css`
      /* Wrapper styles if needed */
    `;
  };
}

export default withMFA;
