/** @jsx jsx */
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import { useMFAVerification } from '@features/auth/application/hooks/useMFA';

/**
 * Interface for withMFAVerification HOC props
 */
interface IWithMFAVerificationProps {
  userId: string;
  options?: any;
}

/**
 * Interface for withMFAVerification injected props
 */
interface IWithMFAVerificationInjectedProps {
  currentMethod: any | null;
  isVerifying: boolean;
  verificationAttempts: number;
  startVerification: (method: any) => void;
  completeVerification: () => void;
  attemptVerification: (code: string) => Promise<boolean>;
  createChallenge: (methods?: string[]) => Promise<void>;
  currentChallenge: any | null;
}

/**
 * Higher-Order Component for MFA Verification functionality
 * 
 * Wraps a component with MFA verification capabilities using enterprise Java OOP patterns.
 * Provides comprehensive MFA verification flow with proper state management
 * and theme integration.
 */
export function withMFAVerification<P extends object>(
  WrappedComponent: React.ComponentType<P & IWithMFAVerificationInjectedProps>
): React.ComponentType<P & IWithMFAVerificationProps> {
  
  return class WithMFAVerification extends PureComponent<P & IWithMFAVerificationProps, { mfaVerificationHook: any | null }> {
    constructor(props: P & IWithMFAVerificationProps) {
      super(props);
      this.state = { mfaVerificationHook: null };
    }

    public override componentDidMount(): void {
      this.initializeMFAVerification();
    }

    public override componentDidUpdate(prevProps: P & IWithMFAVerificationProps): void {
      if (prevProps.userId !== this.props.userId || 
          JSON.stringify(prevProps.options) !== JSON.stringify(this.props.options)) {
        this.initializeMFAVerification();
      }
    }

    private initializeMFAVerification = (): void => {
      const { userId, options } = this.props;
      
      if (userId) {
        const mfaVerificationHook = useMFAVerification(userId, options);
        this.setState({ mfaVerificationHook });
      }
    };

    public override render(): ReactNode {
      const { mfaVerificationHook } = this.state;
      const { userId, options, ...restProps } = this.props;

      if (!mfaVerificationHook) {
        return (
          <div className={this.getLoadingStyles()}>
            <div className={this.getSpinnerStyles()} />
            <p>Initializing MFA Verification...</p>
          </div>
        );
      }

      const injectedProps: IWithMFAVerificationInjectedProps = {
        currentMethod: mfaVerificationHook.currentMethod,
        isVerifying: mfaVerificationHook.isVerifying,
        verificationAttempts: mfaVerificationHook.verificationAttempts,
        startVerification: mfaVerificationHook.startVerification,
        completeVerification: mfaVerificationHook.completeVerification,
        attemptVerification: mfaVerificationHook.attemptVerification,
        createChallenge: mfaVerificationHook.createChallenge,
        currentChallenge: mfaVerificationHook.currentChallenge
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

export default withMFAVerification;
