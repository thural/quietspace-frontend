/**
 * Network Error Page Component
 * 
 * Enterprise-grade network error page with connectivity issues,
 * retry options, and comprehensive theming.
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
 * Network Error Page Component
 * 
 * A comprehensive network error page that provides connectivity issues
 * messaging, retry options, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a template component.
 */
export class NetworkErrorPage extends React.PureComponent<IErrorPageProps> {
  static defaultProps: Partial<IErrorPageProps> = {
    errorCode: 'NETWORK_ERROR',
    errorTitle: 'Network Connection Error',
    errorDescription: 'Unable to connect to the server. Please check your internet connection and try again.',
    variant: 'primary',
    showSearch: false,
    showSuggestions: true,
    showActions: true,
    testId: 'network-error-page'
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
   * Validates component props
   */
  private validateProps = (props: IErrorPageProps): boolean => {
    if (!props.theme) {
      console.warn('NetworkErrorPage: theme prop is required');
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
   * Get default actions for network error
   */
  private getDefaultActions = (): ErrorPageAction[] => {
    const { theme } = this.props;
    
    return [
      {
        id: 'retry',
        label: 'Retry Connection',
        variant: 'primary',
        icon: '🔄'
      },
      {
        id: 'check-connection',
        label: 'Check Connection',
        variant: 'secondary',
        icon: '🌐'
      },
      {
        id: 'offline-mode',
        label: 'Offline Mode',
        variant: 'outline',
        icon: '📱'
      }
    ];
  };

  /**
   * Render error illustration
   */
  private renderErrorIllustration = (): React.ReactNode => {
    const { theme } = this.props;
    
    const illustrationStyles = createErrorIllustrationStyles(theme);
    
    return (
      <Container variant="default" className={illustrationStyles}>
        <Container variant="default" style={{
          fontSize: '80px',
          textAlign: 'center',
          marginBottom: theme.spacing.lg
        }}>
          <Text variant="h1">🌐❌</Text>
        </Container>
        <Container variant="default" style={{
          fontSize: theme.typography.fontSize.xl,
          color: theme.colors.text.secondary,
          textAlign: 'center'
        }}>
          <Text variant="h3">Connection Lost</Text>
        </Container>
      </Container>
    );
  };

  /**
   * Render error content
   */
  private renderErrorContent = (): React.ReactNode => {
    const { theme, errorCode, errorTitle, errorDescription } = this.props;
    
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
            Troubleshooting Steps:
          </Text>
          
          <ol style={{
            margin: 0,
            paddingLeft: theme.spacing.lg,
            color: theme.colors.text.secondary
          }}>
            <li style={{ marginBottom: theme.spacing.sm }}>
              Check your internet connection
            </li>
            <li style={{ marginBottom: theme.spacing.sm }}>
              Refresh the page and try again
            </li>
            <li style={{ marginBottom: theme.spacing.sm }}>
              Clear your browser cache and cookies
            </li>
            <li style={{ marginBottom: theme.spacing.sm }}>
              Try accessing the site from a different browser
            </li>
            <li style={{ marginBottom: theme.spacing.sm }}>
              Contact your network administrator if the issue persists
            </li>
          </ol>
        </div>
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: theme.spacing.sm,
          padding: theme.spacing.md,
          background: theme.colors.semantic?.warning || '#f59e0b',
          borderRadius: theme.radius.md,
          marginBottom: theme.spacing.xl
        }}>
          <span style={{ fontSize: '24px' }}>⚠️</span>
          <div>
            <Text
              theme={theme}
              variant="body2"
              weight="medium"
              color="inverse"
            >
              Connection Status: Offline
            </Text>
            <Text
              theme={theme}
              variant="caption"
              color="inverse"
            >
              Last checked: Just now
            </Text>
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
      errorCode = 'NETWORK_ERROR',
      errorTitle = 'Network Connection Error',
      errorDescription = 'Unable to connect to the server. Please check your internet connection and try again.',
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
        aria-label="Network error page"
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

export default NetworkErrorPage;
