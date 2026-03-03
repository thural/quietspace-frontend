import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Props for SecurityKeyVerification component
 */
export interface ISecurityKeyVerificationProps {
  onVerify: () => void;
  attempts: number;
  isVerifying: boolean;
  theme: ThemeTokens;
}

/**
 * SecurityKeyVerification component - Pure UI for security key authentication
 * 
 * This is a reusable component that can be used across any feature requiring
 * security key verification. It contains no business logic and is purely presentational.
 */
export class SecurityKeyVerification extends PureComponent<ISecurityKeyVerificationProps> {
  static defaultProps: Partial<ISecurityKeyVerificationProps> = {
    attempts: 0,
    isVerifying: false
  };

  constructor(props: ISecurityKeyVerificationProps) {
    super(props);
    this.handleVerify = this.handleVerify.bind(this);
  }

  public override render(): ReactNode {
    const { onVerify, attempts, isVerifying, theme } = this.props;

    return (
      <Container 
        className="security-key-verification"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '24px'
        }}
      >
        <Container 
          className="security-card"
          style={{
            backgroundColor: theme.colors.semantic.success + '10',
            border: `2px solid ${theme.colors.semantic.success}`,
            borderRadius: '12px',
            padding: '32px',
            textAlign: 'center',
            position: 'relative'
          }}
        >
          <Container 
            className="security-icon"
            style={{
              fontSize: '64px',
              marginBottom: '16px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            🔐
          </Container>
          
          <Text 
            variant="h3"
            style={{
              color: theme.colors.text.primary,
              margin: '0 0 12px 0',
              fontSize: '20px',
              fontWeight: '600'
            }}
          >
            Security Key Authentication
          </Text>
          
          <Text 
            variant="body2"
            style={{
              color: theme.colors.text.secondary,
              margin: '0 0 24px 0',
              fontSize: '16px',
              lineHeight: '1.5'
            }}
          >
            Insert your security key and touch it when prompted
          </Text>
          
          {isVerifying && (
            <Container 
              className="verifying-state"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px'
              }}
            >
              <Container 
                className="pulse-indicator"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: theme.colors.semantic.success,
                  animation: 'pulse 1.5s ease-in-out infinite'
                }}
              />
              <Text 
                variant="body2"
                style={{
                  color: theme.colors.semantic.success,
                  fontSize: '14px',
                  fontWeight: '500'
                }}
              >
                Waiting for security key...
              </Text>
            </Container>
          )}
        </Container>
        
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
          disabled={isVerifying}
          isLoading={isVerifying}
          className="verify-button"
          theme={theme}
          style={{
            padding: '16px 24px',
            fontSize: '16px',
            fontWeight: '600',
            backgroundColor: isVerifying ? theme.colors.text.secondary : theme.colors.semantic.success,
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: isVerifying ? 'not-allowed' : 'pointer',
            opacity: isVerifying ? 0.7 : 1,
            transition: 'all 0.2s ease',
            width: '100%'
          }}
        >
          {isVerifying ? 'Waiting for Key...' : 'Use Security Key'}
        </Button>
        
        <Container 
          className="help-section"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
          }}
        >
          <Text 
            variant="body2"
            style={{
              color: theme.colors.text.secondary,
              fontSize: '12px',
              textAlign: 'center',
              fontStyle: 'italic'
            }}
          >
            Ensure your security key is compatible with your device and browser.
          </Text>
          
          <Text 
            variant="body2"
            style={{
              color: theme.colors.text.secondary,
              fontSize: '12px',
              textAlign: 'center',
              fontStyle: 'italic'
            }}
          >
            Supported keys: YubiKey, Titan Security Key, and other FIDO2 compatible keys.
          </Text>
        </Container>
      </Container>
    );
  }

  private handleVerify = (): void => {
    this.props.onVerify();
  };
}

export default SecurityKeyVerification;
