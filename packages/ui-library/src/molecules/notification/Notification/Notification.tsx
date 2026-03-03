/**
 * Notification Molecule - Enhanced notification with atomic composition
 * 
 * Provides comprehensive notification functionality with different types,
 * animations, and actions. Built using atomic components
 * for enterprise-grade consistency.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { BaseComponentProps, ComponentSize } from '../../../utils/types';
import Container from '../../../atoms/Container';
import Text from '../../../atoms/Text';
import Button from '../../../atoms/Button';

/**
 * Notification type
 */
export type NotificationType = 'success' | 'error' | 'warning' | 'info';

/**
 * Notification position
 */
export type NotificationPosition = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';

/**
 * Notification item interface
 */
export interface INotificationItem {
  /** Unique identifier */
  id: string;

  /** Notification type */
  type: NotificationType;

  /** Notification title */
  title?: string;

  /** Notification message */
  message: string;

  /** Notification duration in milliseconds */
  duration?: number;

  /** Whether notification is closable */
  closable?: boolean;

  /** Whether to show progress bar */
  showProgress?: boolean;

  /** Custom icon */
  icon?: ReactNode;

  /** Custom render function */
  render?: (onClose: () => void) => ReactNode;

  /** Click handler */
  onClick?: () => void;

  /** Close handler */
  onClose?: () => void;
}

/**
 * Notification props interface
 */
export interface INotificationProps extends BaseComponentProps {
  /** Notification item */
  notification: INotificationItem;

  /** Notification position */
  position?: NotificationPosition;

  /** Component size */
  size?: ComponentSize;

  /** Whether to show close button */
  showCloseButton?: boolean;

  /** Whether to show progress bar */
  showProgress?: boolean;

  /** Whether to animate in */
  animateIn?: boolean;

  /** Whether to animate out */
  animateOut?: boolean;

  /** Theme tokens */
  theme?: ThemeTokens;
}

/**
 * Notification state interface
 */
export interface INotificationState {
  /** Whether notification is visible */
  isVisible: boolean;

  /** Whether notification is closing */
  isClosing: boolean;
}

/**
 * Notification Molecule Component
 * 
 * Enterprise-grade notification molecule with atomic composition
 * and comprehensive interaction patterns.
 */
export class Notification extends PureComponent<INotificationProps, INotificationState> {
  static displayName = 'Notification';

  static defaultProps: Partial<INotificationProps> = {
    position: 'top-right',
    size: 'md',
    showCloseButton: true,
    showProgress: false,
    animateIn: true,
    animateOut: true
  };

  constructor(props: INotificationProps) {
    super(props);

    this.state = {
      isVisible: false,
      isClosing: false
    };
  }

  /**
   * Get notification styles
   */
  private getNotificationStyles = (): React.CSSProperties => {
    const { theme, size = 'md' } = this.props;
    const { isVisible, isClosing } = this.state;
    const currentTheme = theme || ({} as ThemeTokens);

    const sizeMap = {
      xs: { padding: '8px 12px', fontSize: '12px' },
      sm: { padding: '10px 14px', fontSize: '13px' },
      md: { padding: '12px 16px', fontSize: '14px' },
      lg: { padding: '14px 20px', fontSize: '15px' },
      xl: { padding: '16px 24px', fontSize: '16px' }
    };

    const typeColors = {
      success: currentTheme.colors.semantic.success,
      error: currentTheme.colors.semantic.error,
      warning: currentTheme.colors.semantic.warning,
      info: currentTheme.colors.semantic.info
    };

    return {
      position: 'fixed',
      top: '20px',
      right: '20px',
      left: 'auto',
      bottom: 'auto',
      backgroundColor: typeColors[this.props.notification.type] || currentTheme.colors.neutral.white,
      border: `1px solid ${currentTheme.colors.neutral[200]}`,
      borderRadius: currentTheme.radius.md,
      boxShadow: currentTheme.shadows.lg,
      padding: sizeMap[size].padding,
      fontSize: sizeMap[size].fontSize,
      minWidth: '300px',
      maxWidth: '400px',
      zIndex: 1000,
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(-20px)',
      transition: `all ${currentTheme.animation.duration.fast} ${currentTheme.animation.easing.easeOut}`,
      pointerEvents: isVisible ? 'auto' : 'none'
    };
  };

  /**
   * Get notification header styles
   */
  private getHeaderStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: currentTheme.spacing.sm,
      paddingBottom: currentTheme.spacing.sm,
      borderBottom: `1px solid ${currentTheme.colors.neutral[200]}`
    };
  };

  /**
   * Get content styles
   */
  private getContentStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return {
      color: currentTheme.colors.text.primary,
      lineHeight: 1.5
    };
  };

  /**
   * Get footer styles
   */
  private getFooterStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: currentTheme.spacing.sm,
      marginTop: currentTheme.spacing.md,
      paddingTop: currentTheme.spacing.sm,
      borderTop: `1px solid ${currentTheme.colors.neutral[200]}`
    };
  };

  /**
   * Get progress bar styles
   */
  private getProgressStyles = (): React.CSSProperties => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return {
      height: '3px',
      backgroundColor: currentTheme.colors.neutral[200],
      borderRadius: currentTheme.radius.sm,
      overflow: 'hidden',
      marginTop: currentTheme.spacing.sm
    };
  };

  /**
   * Get progress fill styles
   */
  private getProgressFillStyles = (progress: number): React.CSSProperties => {
    const { theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return {
      height: '100%',
      width: `${Math.min(Math.max(progress, 0), 100)}%`,
      backgroundColor: currentTheme.colors.semantic.success,
      transition: `width ${currentTheme.animation.duration.fast} ${currentTheme.animation.easing.easeOut}`
    };
  };

  /**
   * Handle notification mount
   */
  componentDidMount(): void {
    // Trigger animation in
    setTimeout(() => {
      this.setState({ isVisible: true });
    }, 50);
  }

  /**
   * Handle close action
   */
  private handleClose = (): void => {
    const { notification } = this.props;

    this.setState({ isClosing: true });

    // Trigger animation out
    setTimeout(() => {
      notification.onClose?.();
      notification.onClick?.();
    }, 300);
  };

  /**
   * Handle click action
   */
  private handleClick = (): void => {
    const { notification } = this.props;
    notification.onClick?.();
  };

  /**
   * Render notification header
   */
  private renderHeader = (): ReactNode => {
    const { notification, showCloseButton = true, theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return (
      <Container variant="default" style={this.getHeaderStyles()}>
        <Container variant="default">
          {notification.icon && (
            <Container variant="default" style={{ marginRight: currentTheme.spacing.sm }}>
              {notification.icon}
            </Container>
          )}
          <Text variant="body1" style={{ flex: 1, color: 'inherit' }}>
            {notification.title || this.getDefaultTitle()}
          </Text>
        </Container>

        {showCloseButton && (
          <Button
            variant="ghost"
            size="sm"
            onClick={this.handleClose}
            theme={theme}
            style={{ padding: '4px 8px' }}
          >
            ×
          </Button>
        )}
      </Container>
    );
  };

  /**
   * Render notification content
   */
  private renderContent = (): ReactNode => {
    const { notification, theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    if (notification.render) {
      return notification.render(this.handleClose);
    }

    return (
      <Text variant="body2" style={this.getContentStyles()}>
        {notification.message}
      </Text>
    );
  };

  /**
   * Render progress bar
   */
  private renderProgress = (): ReactNode => {
    const { notification, showProgress = false } = this.props;

    if (!showProgress) {
      return null;
    }

    // Simulate progress (in real implementation, this would come from props)
    const progress = 75; // 75% complete

    return (
      <Container variant="default" style={this.getProgressStyles()}>
        <Container
          variant="default"
          style={this.getProgressFillStyles(progress)}
        />
      </Container>
    );
  };

  /**
   * Get default title based on type
   */
  private getDefaultTitle = (): string => {
    const { notification } = this.props;

    const titles = {
      success: 'Success',
      error: 'Error',
      warning: 'Warning',
      info: 'Information'
    };

    return titles[notification.type] || 'Notification';
  };

  /**
   * Render Notification molecule
   */
  public render(): ReactNode {
    const { className = '', testId, theme } = this.props;
    const { isVisible, isClosing } = this.state;

    return (
      <Container
        variant="default"
        className={cx('notification', className)}
        style={this.getNotificationStyles()}
        testId={testId}
        theme={theme}
      >
        {this.renderHeader()}
        {this.renderContent()}
        {this.renderProgress()}

        {isVisible && !isClosing && (
          <Container variant="default" style={this.getFooterStyles()}>
            <Button
              variant="secondary"
              size="sm"
              onClick={this.handleClose}
              theme={theme}
            >
              Dismiss
            </Button>
          </Container>
        )}
      </Container>
    );
  }
}

export default Notification;
