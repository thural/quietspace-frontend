/**
 * 403 Forbidden Error Page Component
 * 
 * Enterprise-grade 403 forbidden error page with access denied
 * messaging, authentication options, and comprehensive theming.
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
 * 403 Forbidden Error Page Component
 * 
 * A comprehensive 403 forbidden error page that provides access denied
 * messaging, authentication options, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a template component.
 */
export class ForbiddenErrorPage extends React.PureComponent<IErrorPageProps> {
  static defaultProps: Partial<IErrorPageProps> = {
    errorCode: '403',
    errorTitle: 'Access Denied',
    errorDescription: 'You don\'t have permission to access this resource.',
    variant: 'primary',
    showSearch: false,
    showSuggestions: true,
    showActions: true,
    testId: 'forbidden-error-page'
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
      console.warn('ForbiddenErrorPage: theme prop is required');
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
   * Get default actions for 403 error
   */
  private getDefaultActions = (): ErrorPageAction[] => {
    const { theme } = this.props;
    
    return [
      {
        id: 'login',
        label: 'Sign In',
        url: '/login',
        variant: 'primary',
        icon: '🔐'
      },
      {
        id: 'contact-admin',
        label: 'Contact Administrator',
        url: '/contact',
        variant: 'secondary',
        icon: '📧'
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
   * Render error illustration
   */
  private renderErrorIllustration = (): React.ReactNode => {
    const { theme } = this.props;
    
    const illustrationStyles = createErrorIllustrationStyles(theme);
    
    return (
      <Container variant="default" className={illustrationStyles}>
        <Container variant="default" style={{
          fontSize: '120px',
          fontWeight: theme.typography.fontWeight.bold,
          color: theme.colors.semantic?.error || '#ef4444',
          textAlign: 'center',
          marginBottom: theme.spacing.lg
        }}>
          <Text variant="h1">403</Text>
        </Container>
        <Container variant="default" style={{
          fontSize: theme.typography.fontSize.xl,
          color: theme.colors.text.secondary,
          textAlign: 'center'
        }}>
          <Text variant="h3">🔒 Access Denied</Text>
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
            What does this mean?
          </Text>
          
          <ul style={{
            margin: 0,
            paddingLeft: theme.spacing.lg,
            color: theme.colors.text.secondary
          }}>
            <li style={{ marginBottom: theme.spacing.sm }}>
              You don't have the required permissions to access this page
            </li>
            <li style={{ marginBottom: theme.spacing.sm }}>
              Your session may have expired
            </li>
            <li style={{ marginBottom: theme.spacing.sm }}>
              You might need to sign in with a different account
            </li>
          </ul>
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
      errorCode = '403',
      errorTitle = 'Access Denied',
      errorDescription = 'You don\'t have permission to access this resource.',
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
        aria-label="403 forbidden error page"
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

export default ForbiddenErrorPage;
