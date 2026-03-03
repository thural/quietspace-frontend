/**
 * Alert Banner Component
 * 
 * Enterprise-grade alert banner with different severity levels,
 * persistent display, and comprehensive theming.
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
 * Alert Banner Props
 */
export interface IAlertBannerProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Alert message */
  message: string;
  
  /** Alert title */
  title?: string;
  
  /** Alert type/severity */
  type?: 'info' | 'success' | 'warning' | 'error' | 'critical';
  
  /** Banner variant */
  variant?: 'default' | 'prominent' | 'subtle';
  
  /** Banner size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Show icon */
  showIcon?: boolean;
  
  /** Show close button */
  showClose?: boolean;
  
  /** Show action buttons */
  showActions?: boolean;
  
  /** Primary action */
  primaryAction?: {
    label: string;
    onClick?: () => void;
  };
  
  /** Secondary action */
  secondaryAction?: {
    label: string;
    onClick?: () => void;
  };
  
  /** Dismissible */
  dismissible?: boolean;
  
  /** Persistent (cannot be dismissed) */
  persistent?: boolean;
  
  /** Position */
  position?: 'top' | 'bottom' | 'static';
  
  /** Custom icon */
  icon?: React.ReactNode;
  
  /** Custom close icon */
  closeIcon?: React.ReactNode;
  
  /** Show timestamp */
  showTimestamp?: boolean;
  
  /** Timestamp */
  timestamp?: Date;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On dismiss */
  onDismiss?: () => void;
  
  /** On primary action click */
  onPrimaryActionClick?: () => void;
  
  /** On secondary action click */
  onSecondaryActionClick?: () => void;
  
  /** On banner click */
  onBannerClick?: () => void;
}

/**
 * Alert Banner Component
 * 
 * A comprehensive alert banner that provides different severity levels,
 * persistent display, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a molecule component.
 */
export class AlertBanner extends React.PureComponent<IAlertBannerProps, { 
  visible: boolean;
  dismissing: boolean;
}> {
  static defaultProps: Partial<IAlertBannerProps> = {
    type: 'info',
    variant: 'default',
    size: 'md',
    showIcon: true,
    showClose: true,
    showActions: false,
    dismissible: true,
    persistent: false,
    position: 'top',
    showTimestamp: false,
    testId: 'alert-banner'
  };

  /**
   * Component state
   */
  public state = {
    visible: true,
    dismissing: false
  };

  /**
   * Handle dismiss
   */
  private handleDismiss = (): void => {
    const { persistent } = this.props;
    
    if (persistent) return;
    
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
   * Handle primary action click
   */
  private handlePrimaryActionClick = (event: React.MouseEvent): void => {
    event.stopPropagation();
    
    if (this.props.onPrimaryActionClick) {
      this.props.onPrimaryActionClick();
    }
    
    if (this.props.primaryAction?.onClick) {
      this.props.primaryAction.onClick();
    }
  };

  /**
   * Handle secondary action click
   */
  private handleSecondaryActionClick = (event: React.MouseEvent): void => {
    event.stopPropagation();
    
    if (this.props.onSecondaryActionClick) {
      this.props.onSecondaryActionClick();
    }
    
    if (this.props.secondaryAction?.onClick) {
      this.props.secondaryAction.onClick();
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
  private validateProps = (props: IAlertBannerProps): boolean => {
    if (!props.theme) {
      console.warn('AlertBanner: theme prop is required');
      return false;
    }
    
    if (!props.message) {
      console.warn('AlertBanner: message prop is required');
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
    
    const alertStyles = createNotificationBannerStyles(theme, {
      type: type || 'info'
    });
    
    const variantStyles: Record<string, React.CSSProperties> = {
      default: {},
      prominent: {
        fontWeight: theme.typography.fontWeight.semibold,
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
      },
      subtle: {
        opacity: 0.9,
        border: 'none'
      }
    };
    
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
      ...alertStyles,
      ...variantStyles[variant || 'default'],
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
      error: '❌',
      critical: '🚨'
    };
    
    return icons[type || 'info'] || icons.info;
  };

  /**
   * Get type-specific styles
   */
  private getTypeStyles = (): React.CSSProperties => {
    const { theme, type } = this.props;
    
    const typeStyles: Record<string, React.CSSProperties> = {
      info: {
        backgroundColor: theme.colors.brand?.['500'] || '#3b82f6',
        color: theme.colors.text.inverse || '#ffffff'
      },
      success: {
        backgroundColor: theme.colors.semantic?.success || '#10b981',
        color: theme.colors.text.inverse || '#ffffff'
      },
      warning: {
        backgroundColor: theme.colors.semantic?.warning || '#f59e0b',
        color: theme.colors.text.primary || '#000000'
      },
      error: {
        backgroundColor: theme.colors.semantic?.error || '#ef4444',
        color: theme.colors.text.inverse || '#ffffff'
      },
      critical: {
        backgroundColor: theme.colors.semantic?.error || '#dc2626',
        color: theme.colors.text.inverse || '#ffffff',
        borderLeft: `4px solid ${theme.colors.semantic?.error || '#991b1b'}`
      }
    };
    
    return typeStyles[type || 'info'] || typeStyles.info;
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
        fontSize: theme.typography.fontSize.xl,
        flexShrink: 0
      }}>
        {this.getTypeIcon()}
      </div>
    );
  };

  /**
   * Render content
   */
  private renderContent = (): React.ReactNode => {
    const { theme, title, message, showTimestamp, timestamp } = this.props;
    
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
        
        {/* Timestamp */}
        {showTimestamp && timestamp && (
          <Text
            theme={theme}
            variant="caption"
            color="inherit"
            style={{
              opacity: 0.8,
              marginTop: theme.spacing.sm,
              fontSize: theme.typography.fontSize.xs
            }}
          >
            {timestamp.toLocaleString()}
          </Text>
        )}
      </div>
    );
  };

  /**
   * Render actions
   */
  private renderActions = (): React.ReactNode => {
    const { theme, showActions, primaryAction, secondaryAction } = this.props;
    
    if (!showActions || (!primaryAction && !secondaryAction)) return null;
    
    return (
      <div style={{
        display: 'flex',
        gap: theme.spacing.sm,
        marginLeft: theme.spacing.lg,
        flexShrink: 0
      }}>
        {/* Secondary Action */}
        {secondaryAction && (
          <Button
            theme={theme}
            variant="outline"
            size="sm"
            onClick={this.handleSecondaryActionClick}
            style={{
              borderColor: 'currentColor',
              color: 'inherit',
              backgroundColor: 'transparent',
              ':hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)'
              }
            }}
          >
            {secondaryAction.label}
          </Button>
        )}
        
        {/* Primary Action */}
        {primaryAction && (
          <Button
            theme={theme}
            variant="primary"
            size="sm"
            onClick={this.handlePrimaryActionClick}
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              color: 'inherit',
              borderColor: 'currentColor',
              ':hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.3)'
              }
            }}
          >
            {primaryAction.label}
          </Button>
        )}
      </div>
    );
  };

  /**
   * Render close button
   */
  private renderCloseButton = (): React.ReactNode => {
    const { theme, showClose, dismissible, persistent, closeIcon } = this.props;
    
    if (!showClose || !dismissible || persistent) return null;
    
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
          flexShrink: 0,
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
    const typeStyles = this.getTypeStyles();

    // Combine class names
    const combinedClassName = [
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
        style={{ ...bannerStyles, ...typeStyles }}
        onClick={this.handleBannerClick}
      >
        <div style={{
          display: 'flex',
          alignItems: 'flex-start',
          padding: theme.spacing.lg,
          maxWidth: '1200px',
          margin: '0 auto',
          width: '100%'
        }}>
          {/* Icon */}
          {this.renderIcon()}
          
          {/* Content */}
          {this.renderContent()}
          
          {/* Actions */}
          {this.renderActions()}
          
          {/* Close Button */}
          {this.renderCloseButton()}
        </div>
      </div>
    );
  }
}

export default AlertBanner;
