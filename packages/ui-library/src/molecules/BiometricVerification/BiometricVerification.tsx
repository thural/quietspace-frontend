import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Props for BiometricVerification component
 */
export interface IBiometricVerificationProps {
  onVerify: () => void;
  attempts: number;
  isVerifying: boolean;
  theme: ThemeTokens;
}

/**
 * BiometricVerification component - Pure UI for biometric authentication
 * 
 * This is a reusable component that can be used across any feature requiring
 * biometric verification. It contains no business logic and is purely presentational.
 */
export class BiometricVerification extends PureComponent<IBiometricVerificationProps> {
  static defaultProps: Partial<IBiometricVerificationProps> = {
    attempts: 0,
    isVerifying: false
  };

  constructor(props: IBiometricVerificationProps) {
    super(props);
    this.handleVerify = this.handleVerify.bind(this);
  }

  public override render(): ReactNode {
    const { onVerify, attempts, isVerifying, theme } = this.props;

    return (
      <Container 
        className="biometric-verification"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '24px'
        }}
      >
        <Container 
          className="biometric-card"
          style={{
            backgroundColor: theme.colors.background.primary,
            border: `2px solid ${theme.colors.border.light}`,
            borderRadius: '12px',
            padding: '32px',
            textAlign: 'center',
            position: 'relative'
          }}
        >
          <Container 
            className="biometric-icon"
            style={{
              fontSize: '64px',
              marginBottom: '16px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            👆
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
            Biometric Authentication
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
            Place your finger on sensor or look at your camera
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
                  backgroundColor: theme.colors.brand[500],
                  animation: 'pulse 1.5s ease-in-out infinite'
                }}
              />
              <Text 
                variant="body2"
                style={{
                  color: theme.colors.brand[500],
                  fontSize: '14px',
                  fontWeight: '500'
                }}
              >
                Verifying biometric...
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
            backgroundColor: isVerifying ? theme.colors.text.secondary : theme.colors.brand[500],
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: isVerifying ? 'not-allowed' : 'pointer',
            opacity: isVerifying ? 0.7 : 1,
            transition: 'all 0.2s ease',
            width: '100%'
          }}
        >
          {isVerifying ? 'Verifying...' : 'Start Biometric Scan'}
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
          Ensure your device supports biometric authentication and has it enabled.
        </Text>
      </Container>
    );
  }

  private handleVerify = (): void => {
    this.props.onVerify();
  };
}

export default BiometricVerification;
