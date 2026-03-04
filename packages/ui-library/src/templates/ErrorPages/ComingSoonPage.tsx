/**
 * Coming Soon Page Component
 * 
 * Enterprise-grade coming soon page with countdown timer,
  * newsletter signup, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Enhanced Atomic Design
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  IErrorPageProps, 
  ErrorPageVariant,
  ErrorPageAction
} from './interfaces/ErrorPages.types';
import {
  createErrorPageStyles,
  createErrorSectionStyles,
  createErrorIllustrationStyles,
  createErrorContentStyles,
  createErrorActionsStyles
} from './styles/ErrorPages.styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';
import Container from '../../atoms/Container';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * Coming Soon Page Component
 * 
 * A comprehensive coming soon page that provides countdown timer,
 * newsletter signup, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a template component.
 */
export class ComingSoonPage extends React.PureComponent<IErrorPageProps, { 
  timeLeft: {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  };
  email: string;
}> {
  static defaultProps: Partial<IErrorPageProps> = {
    errorCode: 'COMING_SOON',
    errorTitle: 'Something Amazing is Coming',
    errorDescription: 'We\'re working hard to bring you an incredible experience. Stay tuned!',
    variant: 'primary',
    showSearch: false,
    showSuggestions: true,
    showActions: true,
    testId: 'coming-soon-page'
  };

  private countdownInterval: NodeJS.Timeout | null = null;

  /**
   * Component did mount - start countdown
   */
  public componentDidMount(): void {
    this.startCountdown();
  }

  /**
   * Component will unmount - cleanup countdown
   */
  public componentWillUnmount(): void {
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
    }
  }

  /**
   * Initialize countdown timer
   */
  public state = {
    timeLeft: {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0
    },
    email: ''
  };

  /**
   * Start countdown timer
   */
  private startCountdown = (): void => {
    // Set target date to 30 days from now (can be customized)
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 30);

    this.countdownInterval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance > 0) {
        this.setState({
          timeLeft: {
            days: Math.floor(distance / (1000 * 60 * 60 * 24)),
            hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
            minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
            seconds: Math.floor((distance % (1000 * 60)) / 1000)
          }
        });
      } else {
        if (this.countdownInterval) {
          clearInterval(this.countdownInterval);
        }
      }
    }, 1000);
  };

  /**
   * Handle action click
   */
  private handleActionClick = (action: ErrorPageAction): void => {
    const { onActionClick } = this.props;
    
    if (onActionClick) {
      onActionClick(action);
    }
    
    if (action.onClick) {
      action.onClick();
    }
    
    if (action.url) {
      window.location.href = action.url;
    }
  };

  /**
   * Handle email input change
   */
  private handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    this.setState({ email: event.target.value });
  };

  /**
   * Handle newsletter signup
   */
  private handleNewsletterSignup = (): void => {
    const { email } = this.state;
    
    if (email && this.props.onActionClick) {
      this.props.onActionClick({
        id: 'newsletter-signup',
        label: 'Newsletter Signup',
        data: { email }
      });
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IErrorPageProps): boolean => {
    if (!props.theme) {
      console.warn('ComingSoonPage: theme prop is required');
      return false;
    }
    
    return true;
  };

  /**
   * Get theme for styling
   */
  private getTheme = (): ThemeTokens => {
    this.validateTheme();
    return this.props.theme!;
  };

  /**
   * Get default actions for coming soon page
   */
  private getDefaultActions = (): ErrorPageAction[] => {
    const { theme } = this.props;
    
    return [
      {
        id: 'notify-me',
        label: 'Notify Me',
        variant: 'primary',
        icon: '🔔'
      },
      {
        id: 'follow-social',
        label: 'Follow Us',
        variant: 'secondary',
        icon: '📱'
      },
      {
        id: 'back-home',
        label: 'Go Home',
        url: '/',
        variant: 'outline',
        icon: '🏠'
      }
    ];
  };

  /**
   * Render countdown timer
   */
  private renderCountdown = (): React.ReactNode => {
    const { theme } = this.props;
    const { timeLeft } = this.state;
    
    return (
      <Container variant="default" style={{
        display: 'flex',
        gap: theme.spacing.lg,
        justifyContent: 'center',
        marginBottom: theme.spacing.xl
      }}>
        {Object.entries(timeLeft).map(([unit, value]) => (
          <Container key={unit} variant="default" style={{
            textAlign: 'center',
            background: theme.colors.background.secondary,
            border: `1px solid ${theme.colors.border.primary}`,
            borderRadius: theme.radius.md,
            padding: theme.spacing.lg,
            minWidth: '80px'
          }}>
            <Container variant="default" style={{
              fontSize: theme.typography.fontSize['3xl'],
              fontWeight: theme.typography.fontWeight.bold,
              color: theme.colors.brand?.['500'] || '#3b82f6',
              marginBottom: theme.spacing.xs
            }}>
              <Text variant="h2">{value.toString().padStart(2, '0')}</Text>
            </Container>
            <Container variant="default" style={{
              fontSize: theme.typography.fontSize.sm,
              color: theme.colors.text.secondary,
              textTransform: 'uppercase'
            }}>
              <Text variant="caption">{unit}</Text>
            </Container>
          </Container>
        ))}
      </Container>
    );
  };

  /**
   * Render error illustration
   */
  private renderErrorIllustration = (): React.ReactNode => {
    const { theme } = this.props;
    
    const illustrationStyles = createErrorIllustrationStyles(theme);
    
    return (
      <div className={illustrationStyles}>
        <div style={{
          fontSize: '80px',
          textAlign: 'center',
          marginBottom: theme.spacing.lg
        }}>
          🚀
        </div>
        <div style={{
          fontSize: theme.typography.fontSize.xl,
          color: theme.colors.text.secondary,
          textAlign: 'center'
        }}>
          Launching Soon
        </div>
      </div>
    );
  };

  /**
   * Render error content
   */
  private renderErrorContent = (): React.ReactNode => {
    const { theme, errorCode, errorTitle, errorDescription } = this.props;
    const { email } = this.state;
    
    const contentStyles = createErrorContentStyles(theme);
    
    return (
      <div className={contentStyles}>
        <Text
          theme={theme}
          variant="h1"
          weight="bold"
          color="primary"
          style={{ marginBottom: theme.spacing.md }}
        >
          {errorTitle}
        </Text>
        
        <Text
          theme={theme}
          variant="body1"
          color="secondary"
          style={{ marginBottom: theme.spacing.xl }}
        >
          {errorDescription}
        </Text>
        
        {/* Countdown Timer */}
        {this.renderCountdown()}
        
        {/* Newsletter Signup */}
        <div style={{
          background: theme.colors.background.secondary,
          border: `1px solid ${theme.colors.border.primary}`,
          borderRadius: theme.radius.md,
          padding: theme.spacing.lg,
          marginBottom: theme.spacing.xl
        }}>
          <Text
            theme={theme}
            variant="h4"
            weight="semibold"
            color="primary"
            style={{ marginBottom: theme.spacing.md }}
          >
            Get Notified
          </Text>
          
          <Text
            theme={theme}
            variant="body2"
            color="secondary"
            style={{ marginBottom: theme.spacing.md }}
          >
            Be the first to know when we launch. Enter your email below:
          </Text>
          
          <div style={{
            display: 'flex',
            gap: theme.spacing.sm
          }}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={this.handleEmailChange}
              style={{
                flex: 1,
                padding: theme.spacing.md,
                border: `1px solid ${theme.colors.border.primary}`,
                borderRadius: theme.radius.md,
                background: theme.colors.background.primary,
                color: theme.colors.text.primary,
                fontSize: theme.typography.fontSize.md
              }}
            />
            <Button
              theme={theme}
              variant="primary"
              onClick={this.handleNewsletterSignup}
              disabled={!email}
            >
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    );
  };

  /**
   * Render error actions
   */
  private renderErrorActions = (): React.ReactNode => {
    const { theme, actions, showActions } = this.props;
    
    if (!showActions) return null;
    
    const actionsStyles = createErrorActionsStyles(theme);
    const defaultActions = this.getDefaultActions();
    const finalActions = actions || defaultActions;
    
    return (
      <div className={actionsStyles}>
        {finalActions.map(action => (
          <Button
            key={action.id}
            theme={theme}
            variant={action.variant || 'primary'}
            size="lg"
            onClick={() => this.handleActionClick(action)}
            disabled={action.disabled}
            style={{ marginBottom: theme.spacing.md }}
          >
            {action.icon && <span style={{ marginRight: theme.spacing.sm }}>{action.icon}</span>}
            {action.label}
          </Button>
        ))}
      </div>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      errorCode = 'COMING_SOON',
      errorTitle = 'Something Amazing is Coming',
      errorDescription = 'We\'re working hard to bring you an incredible experience. Stay tuned!',
      variant = 'primary',
      backgroundColor,
      backgroundImage,
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const errorTheme = this.getTheme();

    // Generate styles
    const errorPageStyles = createErrorPageStyles(errorTheme, {
      variant,
      backgroundColor,
      backgroundImage
    });

    const sectionStyles = createErrorSectionStyles(errorTheme);

    // Combine class names
    const combinedClassName = [
      errorPageStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <Container
        variant="default"
        className={combinedClassName}
        testId={testId}
        role="main"
        aria-label="Coming soon page"
      >
        <Container variant="default" className={sectionStyles}>
          <Container variant="default" style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: errorTheme.spacing.xl,
            alignItems: 'center',
            maxWidth: '1200px',
            margin: '0 auto'
          }}>
            {/* Error Illustration */}
            <Container variant="default">
              {this.renderErrorIllustration()}
            </Container>
            
            {/* Error Content and Actions */}
            <Container variant="default">
              {this.renderErrorContent()}
              {this.renderErrorActions()}
            </Container>
          </Container>
        </Container>
      </Container>
    );
  }
}

export default ComingSoonPage;
