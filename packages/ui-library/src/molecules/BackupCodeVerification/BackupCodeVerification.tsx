import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { Input } from '../../atoms/Input';
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Props for BackupCodeVerification component
 */
export interface IBackupCodeVerificationProps {
  code: string;
  onCodeChange: (code: string) => void;
  onVerify: () => void;
  attempts: number;
  isVerifying: boolean;
  theme: ThemeTokens;
}

/**
 * BackupCodeVerification component - Pure UI for backup code verification
 * 
 * This is a reusable component that can be used across any feature requiring
 * backup code verification. It contains no business logic and is purely presentational.
 */
export class BackupCodeVerification extends PureComponent<IBackupCodeVerificationProps> {
  static defaultProps: Partial<IBackupCodeVerificationProps> = {
    attempts: 0,
    isVerifying: false,
    code: ''
  };

  constructor(props: IBackupCodeVerificationProps) {
    super(props);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  public override render(): ReactNode {
    const { code, onCodeChange, onVerify, attempts, isVerifying, theme } = this.props;

    return (
      <Container
        className="backup-code-verification"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}
      >
        <Container
          className="warning-section"
          style={{
            backgroundColor: theme.colors.semantic.warning + '20',
            border: `1px solid ${theme.colors.semantic.warning}`,
            borderRadius: '8px',
            padding: '16px'
          }}
        >
          <Text
            variant="h4"
            style={{
              color: theme.colors.semantic.warning,
              margin: '0 0 8px 0',
              fontSize: '16px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            ⚠️ Use Backup Code
          </Text>
          <Text
            variant="body2"
            style={{
              color: theme.colors.text.secondary,
              margin: 0,
              fontSize: '14px',
              lineHeight: '1.4'
            }}
          >
            Backup codes can only be used once. Each code is 8 characters long.
          </Text>
        </Container>

        <Input
          type="text"
          value={code}
          onChange={(event) => onCodeChange(event.target.value.toUpperCase())}
          placeholder="XXXXXXXX"
          maxLength={8}
          autoFocus
          className="backup-code-input"
          theme={theme}
          style={{
            fontSize: '20px',
            letterSpacing: '4px',
            textAlign: 'center',
            fontFamily: 'monospace',
            padding: '16px',
            border: `2px solid ${theme.colors.border.light}`,
            borderRadius: '8px',
            outline: 'none',
            transition: 'border-color 0.2s ease',
            textTransform: 'uppercase'
          }}
        />

        {attempts > 0 && (
          <Text
            variant="body2"
            style={{
              color: theme.colors.semantic.warning,
              fontSize: '14px',
              textAlign: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px'
            }}
          >
            ⚠️ Attempts remaining: {3 - attempts}
          </Text>
        )}

        <Button
          onClick={onVerify}
          disabled={code.length !== 8 || isVerifying}
          isLoading={isVerifying}
          className="verify-button"
          theme={theme}
          style={{
            padding: '12px 24px',
            fontSize: '16px',
            fontWeight: '600',
            backgroundColor: code.length === 8 && !isVerifying ? theme.colors.brand[500] : theme.colors.text.secondary,
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: code.length === 8 && !isVerifying ? 'pointer' : 'not-allowed',
            opacity: code.length === 8 && !isVerifying ? 1 : 0.6,
            transition: 'all 0.2s ease'
          }}
        >
          {isVerifying ? 'Verifying...' : 'Use Backup Code'}
        </Button>

        <Text
          variant="body2"
          style={{
            color: theme.colors.text.secondary,
            fontSize: '12px',
            textAlign: 'center',
            fontStyle: 'italic'
          }}
        >
          Keep your backup codes in a safe place. Each code can only be used once.
        </Text>
      </Container>
    );
  }

  private handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    const { code, onVerify } = this.props;
    if (code.length === 8) {
      onVerify();
    }
  };
}

export default BackupCodeVerification;
