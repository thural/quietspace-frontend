import React, { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { Input } from '../../atoms/Input';
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Props for TOTPVerification component
 */
export interface ITOTPVerificationProps {
  code: string;
  onCodeChange: (code: string) => void;
  onVerify: () => void;
  attempts: number;
  isVerifying: boolean;
  theme: ThemeTokens;
}

/**
 * TOTPVerification component - Pure UI for TOTP authenticator app verification
 * 
 * This is a reusable component that can be used across any feature requiring
 * TOTP verification. It contains no business logic and is purely presentational.
 */
export class TOTPVerification extends PureComponent<ITOTPVerificationProps> {
  static defaultProps: Partial<ITOTPVerificationProps> = {
    attempts: 0,
    isVerifying: false,
    code: ''
  };

  constructor(props: ITOTPVerificationProps) {
    super(props);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  public override render(): ReactNode {
    const { code, onCodeChange, onVerify, attempts, isVerifying, theme } = this.props;

    return (
      <Container
        className="totp-verification"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}
      >
        <Text
          variant="body2"
          style={{
            color: theme?.colors.text.secondary || '#6b7280',
            textAlign: 'center'
          }}
        >
          Enter 6-digit code from your authenticator app:
        </Text>

        <Input
          type="text"
          value={code}
          onChange={(event) => onCodeChange(event.target.value.replace(/\D/g, ''))}
          placeholder="000000"
          maxLength={6}
          autoFocus
          className="totp-input"
          theme={theme}
          style={{
            fontSize: '24px',
            letterSpacing: '8px',
            textAlign: 'center',
            fontFamily: 'monospace',
            padding: '16px',
            border: `2px solid ${theme?.colors.border.light || '#e5e7eb'}`,
            borderRadius: '8px',
            outline: 'none',
            transition: 'border-color 0.2s ease'
          }}
        />

        {attempts > 0 && (
          <Text
            variant="body2"
            style={{
              color: theme?.colors.semantic.error || '#dc2626',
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
          style={{
            padding: '12px 24px',
            fontSize: '16px',
            fontWeight: '600',
            backgroundColor: theme?.colors.brand[500] || '#3b82f6',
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

export default TOTPVerification;
