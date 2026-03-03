/**
 * Notification Banner Component
 * 
 * Enterprise-grade notification banner with dismissible actions,
 * severity levels, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  createBannerStyles,
  createNotificationBannerStyles
} from './styles/BannerSystem.styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';

/**
 * Notification Banner Props
 */
export interface INotificationBannerProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Notification message */
  message: string;
  
  /** Notification title */
  title?: string;
  
  /** Notification type/severity */
  type?: 'info' | 'success' | 'warning' | 'error';
  
  /** Banner variant */
  variant?: 'default' | 'elevated' | 'bordered';
  
  /** Banner size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Show icon */
  showIcon?: boolean;
  
  /** Show close button */
  showClose?: boolean;
  
  /** Show action button */
  showAction?: boolean;
  
  /** Action button text */
  actionText?: string;
  
  /** Auto dismiss after time (in milliseconds) */
  autoDismiss?: number;
  
  /** Position */
  position?: 'top' | 'bottom' | 'static';
  
  /** Custom icon */
  icon?: React.ReactNode;
  
  /** Custom close icon */
  closeIcon?: React.ReactNode;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On dismiss */
  onDismiss?: () => void;
  
  /** On action click */
  onActionClick?: () => void;
  
  /** On banner click */
  onBannerClick?: () => void;
}

/**
 * Notification Banner Component
 * 
 * A comprehensive notification banner that provides dismissible actions,
 * severity levels, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a molecule component.
 */
export class NotificationBanner extends React.PureComponent<INotificationBannerProps, { 
  visible: boolean;
  dismissing: boolean;
}> {
  static defaultProps: Partial<INotificationBannerProps> = {
    type: 'info',
    variant: 'default',
    size: 'md',
    showIcon: true,
    showClose: true,
    showAction: false,
    actionText: 'Learn More',
    position: 'top',
    testId: 'notification-banner'
  };

  /**
   * Component state
   */
  public state = {
    visible: true,
    dismissing: false
  };

  private dismissTimer: NodeJS.Timeout | null = null;

  /**
   * Component did mount - set auto dismiss
   */
  public componentDidMount(): void {
    const { autoDismiss } = this.props;
    
    if (autoDismiss && autoDismiss > 0) {
      this.dismissTimer = setTimeout(() => {
        this.handleDismiss();
      }, autoDismiss);
    }
  }

  /**
   * Component will unmount - cleanup timer
   */
  public componentWillUnmount(): void {
    if (this.dismissTimer) {
      clearTimeout(this.dismissTimer);
    }
  }

  /**
   * Handle dismiss
   */
  private handleDismiss = (): void => {
    this.setState({ dismissing: true });
    
    // Wait for animation to complete
    setTimeout(() => {
      this.setState({ visible: false });
      
      if (this.props.onDismiss) {
        this.props.onDismiss();
      }
    }, 300);
  };

  /**
   * Handle action click
   */
  private handleActionClick = (event: React.MouseEvent): void => {
    event.stopPropagation();
    
    if (this.props.onActionClick) {
      this.props.onActionClick();
    }
  };

  /**
   * Handle banner click
   */
  private handleBannerClick = (): void => {
    if (this.props.onBannerClick) {
      this.props.onBannerClick();
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: INotificationBannerProps): boolean => {
    if (!props.theme) {
      console.warn('NotificationBanner: theme prop is required');
      return false;
    }
    
    if (!props.message) {
      console.warn('NotificationBanner: message prop is required');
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
   * Get banner styles
   */
  private getBannerStyles = (): React.CSSProperties => {
    const { theme, type, variant, size, position } = this.props;
    const { visible, dismissing } = this.state;
    
    if (!visible) {
      return {
        display: 'none'
      };
    }
    
    const baseStyles = createBannerStyles(theme, {
      size: size || 'md',
      variant: variant || 'default'
    });
    
    const notificationStyles = createNotificationBannerStyles(theme, {
      type: type || 'info'
    });
    
    const positionStyles: Record<string, React.CSSProperties> = {
      top: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000
      },
      bottom: {
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1000
      },
      static: {
        position: 'relative'
      }
    };
    
    return {
      ...baseStyles,
      ...notificationStyles,
      ...positionStyles[position || 'top'],
      opacity: dismissing ? 0 : 1,
      transform: dismissing ? 'translateY(-100%)' : 'translateY(0)',
      transition: 'all 0.3s ease-in-out'
    };
  };

  /**
   * Get icon for type
   */
  private getTypeIcon = (): React.ReactNode => {
    const { type, icon } = this.props;
    
    if (icon) return icon;
    
    const icons: Record<string, React.ReactNode> = {
      info: 'ℹ️',
      success: '✅',
      warning: '⚠️',
      error: '❌'
    };
    
    return icons[type || 'info'] || icons.info;
  };

  /**
   * Render icon
   */
  private renderIcon = (): React.ReactNode => {
    const { theme, showIcon } = this.props;
    
    if (!showIcon) return null;
    
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: theme.spacing.md,
        fontSize: theme.typography.fontSize.lg
      }}>
        {this.getTypeIcon()}
      </div>
    );
  };

  /**
   * Render content
   */
  private renderContent = (): React.ReactNode => {
    const { theme, title, message } = this.props;
    
    return (
      <div style={{ flex: 1 }}>
        {title && (
          <Text
            theme={theme}
            variant="h6"
            weight="semibold"
            color="inherit"
            style={{ marginBottom: theme.spacing.xs }}
          >
            {title}
          </Text>
        )}
        <Text
          theme={theme}
          variant="body2"
          color="inherit"
          style={{ lineHeight: 1.5 }}
        >
          {message}
        </Text>
      </div>
    );
  };

  /**
   * Render action button
   */
  private renderActionButton = (): React.ReactNode => {
    const { theme, showAction, actionText } = this.props;
    
    if (!showAction || !actionText) return null;
    
    return (
      <Button
        theme={theme}
        variant="outline"
        size="sm"
        onClick={this.handleActionClick}
        style={{
          marginLeft: theme.spacing.md,
          borderColor: 'currentColor',
          color: 'inherit',
          backgroundColor: 'transparent',
          ':hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.1)'
          }
        }}
      >
        {actionText}
      </Button>
    );
  };

  /**
   * Render close button
   */
  private renderCloseButton = (): React.ReactNode => {
    const { theme, showClose, closeIcon } = this.props;
    
    if (!showClose) return null;
    
    return (
      <Button
        theme={theme}
        variant="ghost"
        size="sm"
        onClick={this.handleDismiss}
        style={{
          marginLeft: theme.spacing.md,
          color: 'inherit',
          padding: theme.spacing.xs,
          minWidth: 'auto',
          ':hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.1)'
          }
        }}
      >
        {closeIcon || '×'}
      </Button>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const bannerTheme = this.getTheme();

    // Generate styles
    const bannerStyles = this.getBannerStyles();

    // Combine class names
    const combinedClassName = [
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
        style={bannerStyles}
        onClick={this.handleBannerClick}
      >
        <div style={{
          display: 'flex',
          alignItems: 'center',
          padding: theme.spacing.lg,
          maxWidth: '1200px',
          margin: '0 auto',
          width: '100%'
        }}>
          {/* Icon */}
          {this.renderIcon()}
          
          {/* Content */}
          {this.renderContent()}
          
          {/* Action Button */}
          {this.renderActionButton()}
          
          {/* Close Button */}
          {this.renderCloseButton()}
        </div>
      </div>
    );
  }
}

export default NotificationBanner;
