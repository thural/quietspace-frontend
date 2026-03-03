import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { Input } from '../../atoms/Input';
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Props for SMSVerification component
 */
export interface ISMSVerificationProps {
  code: string;
  onCodeChange: (code: string) => void;
  onVerify: () => void;
  attempts: number;
  isVerifying: boolean;
  onResend: () => void;
  canResend: boolean;
  resendTimer: number;
  theme: ThemeTokens;
}

/**
 * SMSVerification component - Pure UI for SMS verification
 * 
 * This is a reusable component that can be used across any feature requiring
 * SMS verification. It contains no business logic and is purely presentational.
 */
export class SMSVerification extends PureComponent<ISMSVerificationProps> {
  static defaultProps: Partial<ISMSVerificationProps> = {
    attempts: 0,
    isVerifying: false,
    canResend: true,
    resendTimer: 0,
    code: ''
  };

  constructor(props: ISMSVerificationProps) {
    super(props);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  public override render(): ReactNode {
    const { 
      code, 
      onCodeChange, 
      onVerify, 
      attempts, 
      isVerifying, 
      onResend, 
      canResend, 
      resendTimer,
      theme 
    } = this.props;

    return (
      <Container 
        className="sms-verification"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}
      >
        <Text 
          variant="body2"
          style={{
            color: theme.colors.text.secondary,
            textAlign: 'center'
          }}
        >
          Enter 6-digit code sent to your phone:
        </Text>
        
        <Input
          type="text"
          value={code}
          onChange={(event) => onCodeChange(event.target.value.replace(/\D/g, ''))}
          placeholder="000000"
          maxLength={6}
          autoFocus
          className="sms-input"
          theme={theme}
          style={{
            fontSize: '24px',
            letterSpacing: '8px',
            textAlign: 'center',
            fontFamily: 'monospace',
            padding: '16px',
            border: `2px solid ${theme.colors.border.light}`,
            borderRadius: '8px',
            outline: 'none',
            transition: 'border-color 0.2s ease'
          }}
        />
        
        {attempts > 0 && (
          <Text 
            variant="body2"
            style={{
              color: theme.colors.semantic.error,
              fontSize: '14px',
              textAlign: 'center'
            }}
          >
            {attempts} attempt{attempts > 1 ? 's' : ''} remaining
          </Text>
        )}
        
        <Button
          onClick={onVerify}
          disabled={code.length !== 6 || isVerifying}
          isLoading={isVerifying}
          className="verify-button"
          theme={theme}
          style={{
            padding: '12px 24px',
            fontSize: '16px',
            fontWeight: '600',
            backgroundColor: theme.colors.brand[500],
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: code.length === 6 && !isVerifying ? 'pointer' : 'not-allowed',
            opacity: code.length === 6 && !isVerifying ? 1 : 0.6,
            transition: 'all 0.2s ease'
          }}
        >
          {isVerifying ? 'Verifying...' : 'Verify Code'}
        </Button>
        
        <Container 
          className="resend-section"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <Text 
            variant="body2"
            style={{
              color: theme.colors.text.secondary,
              fontSize: '14px'
            }}
          >
            Didn't receive the code?
          </Text>
          
          <Button
            onClick={onResend}
            disabled={!canResend}
            className="resend-button"
            theme={theme}
            style={{
              padding: '8px 16px',
              fontSize: '14px',
              backgroundColor: 'transparent',
              color: theme.colors.brand[500],
              border: `1px solid ${theme.colors.brand[500]}`,
              borderRadius: '6px',
              cursor: canResend ? 'pointer' : 'not-allowed',
              opacity: canResend ? 1 : 0.5,
              transition: 'all 0.2s ease'
            }}
          >
            {canResend ? 'Resend Code' : `Resend in ${resendTimer}s`}
          </Button>
        </Container>
      </Container>
    );
  }

  private handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    const { code, onVerify } = this.props;
    if (code.length === 6) {
      onVerify();
    }
  };
}

export default SMSVerification;
