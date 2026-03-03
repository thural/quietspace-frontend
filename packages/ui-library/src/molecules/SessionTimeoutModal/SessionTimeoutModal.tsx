import { PureComponent, ReactNode } from 'react';
import Container from '../../atoms/Container';
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';
import type { ThemeTokens } from '@quiet-space/core-theming';

export interface ISessionTimeoutModalProps {
  /** Whether the modal is visible */
  show: boolean;
  /** Modal title */
  title: string;
  /** Modal description */
  description: string;
  /** Countdown display */
  countdown?: string;
  /** Icon to display */
  icon?: string;
  /** Whether user can extend session */
  canExtend?: boolean;
  /** Number of remaining extensions */
  remainingExtensions?: number;
  /** Theme tokens */
  theme?: ThemeTokens;
  /** Event handlers */
  onExtend?: () => void;
  onDismiss?: () => void;
  /** Additional className */
  className?: string;
}

interface ISessionTimeoutModalState {
  countdown: string;
}

/**
 * SessionTimeoutModal component - Reusable modal for session timeout warnings
 * 
 * This component provides a consistent UI for session timeout warnings
 * across the application. It can be used for initial warnings, final warnings,
 * and expired session notifications.
 */
export class SessionTimeoutModal extends PureComponent<ISessionTimeoutModalProps, ISessionTimeoutModalState> {
  private countdownInterval: NodeJS.Timeout | null = null;

  constructor(props: ISessionTimeoutModalProps) {
    super(props);
    this.state = {
      countdown: props.countdown || '00:00'
    };
  }

  componentDidMount(): void {
    if (this.props.countdown) {
      this.startCountdown();
    }
  }

  componentDidUpdate(prevProps: ISessionTimeoutModalProps): void {
    if (prevProps.countdown !== this.props.countdown) {
      this.setState({ countdown: this.props.countdown || '00:00' });
    }
  }

  componentWillUnmount(): void {
    this.clearCountdown();
  }

  private startCountdown(): void {
    this.clearCountdown();
    this.countdownInterval = setInterval(() => {
      // In real implementation, this would update from parent
      // For now, just keep the current countdown
    }, 1000);
  }

  private clearCountdown(): void {
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
      this.countdownInterval = null;
    }
  }

  private getTheme = (): ThemeTokens => {
    const defaultTheme = {
      colors: {
        primary: '#3b82f6',
        secondary: '#6b7280',
        tertiary: '#9ca3af',
        inverse: '#ffffff',
        overlay: '#000000',
        transparent: 'transparent',
        brand: ['#3b82f6', '#2563eb', '#1d4ed8', '#1e40af', '#1e3a8a'],
        text: {
          primary: '#1f2937',
          secondary: '#6b7280',
          inverse: '#ffffff'
        },
        background: {
          primary: '#ffffff',
          secondary: '#f9fafb',
          tertiary: '#f3f4f6'
        },
        border: {
          light: '#e5e7eb',
          medium: '#d1d5db',
          dark: '#9ca3af'
        },
        semantic: {
          success: '#10b981',
          warning: '#f59e0b',
          error: '#dc2626',
          info: '#3b82f6'
        }
      },
      typography: {
        fontFamily: 'system-ui, -apple-system, sans-serif',
        fontSize: {
          xs: '12px',
          sm: '14px',
          md: '16px',
          lg: '18px',
          xl: '20px'
        },
        fontWeight: {
          normal: 400,
          medium: 500,
          semibold: 600,
          bold: 700
        }
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px'
      },
      shadows: {
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px'
      },
      breakpoints: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px'
      }
    } as ThemeTokens;

    return this.props.theme || defaultTheme;
  };

  private renderExtensionInfo = (): ReactNode => {
    const { remainingExtensions, canExtend } = this.props;
    const theme = this.getTheme();

    if (!canExtend || (remainingExtensions !== undefined && remainingExtensions <= 0)) {
      return (
        <Container
          style={{
            backgroundColor: theme.colors.semantic.error + '20',
            border: `1px solid ${theme.colors.semantic.error}40`,
            borderRadius: theme.borderRadius.md,
            padding: '12px 24px',
            textAlign: 'center'
          }}
        >
          <Text
            variant="body2"
            style={{
              color: theme.colors.semantic.error,
              fontSize: theme.typography.fontSize.sm,
              margin: 0
            }}
          >
            No extensions remaining. Your session will expire.
          </Text>
        </Container>
      );
    }

    if (remainingExtensions && remainingExtensions > 0) {
      return (
        <Container
          style={{
            backgroundColor: theme.colors.semantic.info + '20',
            border: `1px solid ${theme.colors.semantic.info}40`,
            borderRadius: theme.borderRadius.md,
            padding: '12px',
            marginBottom: theme.spacing.lg
          }}
        >
          <Text
            variant="body2"
            style={{
              color: theme.colors.semantic.info,
              fontSize: theme.typography.fontSize.sm,
              margin: 0
            }}
          >
            You have <strong>{remainingExtensions}</strong> extension{remainingExtensions > 1 ? 's' : ''} remaining.
          </Text>
        </Container>
      );
    }

    return null;
  };

  render(): ReactNode {
    const { show, title, description, icon = '⏰', canExtend = true, onExtend, onDismiss, className } = this.props;
    const { countdown } = this.state;
    const theme = this.getTheme();

    if (!show) return null;

    return (
      <Container
        className={`session-timeout-modal-overlay ${className || ''}`.trim()}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          animation: 'fadeIn 0.3s ease-in-out'
        }}
      >
        <Container
          className="session-timeout-modal"
          style={{
            backgroundColor: theme.colors.background.primary,
            borderRadius: theme.borderRadius.lg,
            padding: theme.spacing.xl,
            maxWidth: '480px',
            width: '90%',
            boxShadow: theme.shadows.lg,
            animation: 'slideUp 0.3s ease-in-out'
          }}
        >
          {/* Header */}
          <Container
            style={{
              textAlign: 'center',
              marginBottom: theme.spacing.lg
            }}
          >
            <Container
              style={{
                width: '64px',
                height: '64px',
                backgroundColor: theme.colors.semantic.warning + '20',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px'
              }}
            >
              <Text
                style={{
                  fontSize: '32px',
                  margin: 0
                }}
              >
                {icon}
              </Text>
            </Container>

            <Text
              variant="h3"
              style={{
                fontSize: theme.typography.fontSize.xl,
                fontWeight: theme.typography.fontWeight.semibold,
                color: theme.colors.text.primary,
                margin: '0 0 8px 0'
              }}
            >
              {title}
            </Text>

            <Text
              variant="body1"
              style={{
                fontSize: theme.typography.fontSize.md,
                color: theme.colors.text.secondary,
                lineHeight: 1.5,
                margin: 0
              }}
            >
              {description}
              {countdown && (
                <strong style={{ color: theme.colors.semantic.warning }}>
                  {' '}{countdown}
                </strong>
              )}
              .
            </Text>
          </Container>

          {/* Extension Info */}
          {this.renderExtensionInfo()}

          {/* Actions */}
          <Container
            style={{
              display: 'flex',
              gap: theme.spacing.sm,
              justifyContent: 'center'
            }}
          >
            {canExtend && onExtend && (
              <Button
                variant="primary"
                onClick={onExtend}
                style={{
                  padding: '12px 24px',
                  fontSize: theme.typography.fontSize.md,
                  fontWeight: theme.typography.fontWeight.medium
                }}
              >
                Extend Session
              </Button>
            )}

            {onDismiss && (
              <Button
                variant="secondary"
                onClick={onDismiss}
                style={{
                  padding: '12px 24px',
                  fontSize: theme.typography.fontSize.md,
                  fontWeight: theme.typography.fontWeight.medium,
                  backgroundColor: 'transparent',
                  border: `1px solid ${theme.colors.border.medium}`,
                  color: theme.colors.text.secondary
                }}
              >
                Dismiss
              </Button>
            )}
          </Container>
        </Container>
      </Container>
    );
  }
}

export default SessionTimeoutModal;
