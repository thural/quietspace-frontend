/**
 * Notification System Organism - Complete notification system composed of ToastContainer molecule
 * 
 * Composes ToastContainer molecule with queue management, notification types,
 * and comprehensive notification system functionality.
 * Refactored to use Image and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 6.0.0 - Enhanced Atomic Design
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
// Import molecules for molecular composition
import { Notification } from '../../molecules/notification/Notification';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * Notification type
 */
export type NotificationType = 'success' | 'error' | 'warning' | 'info';

/**
 * Notification configuration interface
 */
export interface INotificationConfig {
  /** Unique identifier */
  key: string;

  /** Notification type */
  type: NotificationType;

  /** Notification title */
  title?: string;

  /** Notification message */
  message: string;

  /** Duration in milliseconds */
  duration?: number;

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
 * Notification system props interface
 */
export interface INotificationSystemProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Notification queue */
  notifications: INotificationConfig[];

  /** Maximum number of notifications to display */
  maxNotifications?: number;

  /** Container position */
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';

  /** Component size */
  size?: ComponentSize;

  /** Whether to show close button on all notifications */
  showCloseButton?: boolean;

  /** Whether to show progress bar on all notifications */
  showProgress?: boolean;

  /** Default notification duration */
  defaultDuration?: number;

  /** Container spacing */
  spacing?: ComponentSize;

  /** Container z-index */
  zIndex?: number;

  /** Add notification handler */
  onAdd?: (notification: INotificationConfig) => void;

  /** Remove notification handler */
  onRemove?: (key: string) => void;

  /** Clear all handler */
  onClearAll?: () => void;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Notification System Component - Organism for complete notification management
 */
class NotificationSystem extends PureComponent<INotificationSystemProps> {
  /**
   * Convert notification config to notification props
   */
  private notificationToProps = (notification: INotificationConfig): any => {
    const { defaultDuration, showCloseButton, showProgress } = this.props;

    return {
      id: notification.key,
      type: notification.type,
      title: notification.title,
      message: notification.message,
      duration: notification.duration || defaultDuration || 5000,
      closable: notification.onClose !== undefined ? true : showCloseButton,
      showProgress: notification.showProgress !== undefined ? notification.showProgress : showProgress,
      icon: notification.icon,
      render: notification.render ? ((onClose: () => void) => {
        const closeFn = () => notification.onClose?.(notification);
        return notification.render!(closeFn);
      }) : undefined,
      onClick: notification.onClick,
      onClose: notification.onClose,
      position: this.props.position,
      size: this.props.size,
      animateIn: true,
      animateOut: true,
      theme: this.props.theme
    };
  };

  /**
   * Render notification list
   */
  private renderNotifications = (): ReactNode => {
    const { notifications, maxNotifications = 5, theme } = this.props;
    const currentTheme = theme || ({} as ThemeTokens);

    return (
      <Container variant="default" style={{ maxHeight: '400px', overflow: 'auto' }}>
        {notifications.slice(0, maxNotifications).map((notification, index) => (
          <Notification
            key={notification.key}
            notification={this.notificationToProps(notification)}
            style={{
              position: 'absolute',
              top: `${index * 60}px`,
              right: '20px',
              zIndex: 1000 - index
            }}
            theme={theme}
          />
        ))}
      </Container>
    );
  };

  /**
   * Handle notification close
   */
  private handleNotificationClose = (notification: any) => {
    if (this.props.onRemove) {
      this.props.onRemove(notification.key);
    }
  };

  /**
   * Handle notification click
   */
  private handleNotificationClick = (notification: any) => {
    if (notification.onClick) {
      notification.onClick();
    }
  };

  /**
   * Create notification system styles
   */
  private createNotificationSystemStyles = (): string => {
    const { theme, className = '' } = this.props;

    return css`
      .notification-system {
        position: relative;
        
        /* Notification queue indicator */
        .notification-queue-indicator {
          position: fixed;
          top: ${theme.spacing.md};
          right: ${theme.spacing.md};
          background-color: ${theme.colors.background.primary};
          border: 1px solid ${theme.colors.border.medium};
          border-radius: ${theme.radius.md};
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          box-shadow: ${theme.shadows.md};
          z-index: ${this.props.zIndex || 999};
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          
          .queue-count {
            font-size: ${theme.typography.fontSize.sm};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${theme.colors.text.primary};
          }
          
          .queue-label {
            font-size: ${theme.typography.fontSize.sm};
            color: ${theme.colors.neutral[600]};
          }
        }
        
        /* Notification controls */
        .notification-controls {
          position: fixed;
          bottom: ${theme.spacing.md};
          right: ${theme.spacing.md};
          display: flex;
          gap: ${theme.spacing.sm};
          z-index: ${this.props.zIndex || 999};
          
          .control-button {
            background-color: ${theme.colors.background.primary};
            border: 1px solid ${theme.colors.border.medium};
            border-radius: ${theme.radius.sm};
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            font-size: ${theme.typography.fontSize.sm};
            color: ${theme.colors.text.primary};
            cursor: pointer;
            transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
            
            &:hover {
              background-color: ${theme.colors.background.secondary};
              border-color: ${theme.colors.border.dark};
            }
          }
        }
        
        /* Responsive design */
        @media (max-width: 768px) {
          .notification-queue-indicator {
            top: ${theme.spacing.sm};
            right: ${theme.spacing.sm};
            left: ${theme.spacing.sm};
            right: auto;
          }
          
          .notification-controls {
            bottom: ${theme.spacing.sm};
            right: ${theme.spacing.sm};
            left: ${theme.spacing.sm};
            justify-content: center;
          }
        }
      }
    `;
  };

  public override render(): ReactNode {
    const {
      notifications,
      maxNotifications = 5,
      position = 'top-right',
      size = 'md',
      showCloseButton = true,
      showProgress = false,
      defaultDuration = 5000,
      spacing = 'md',
      zIndex = 1000,
      className = '',
      testId
    } = this.props;

    return (
      <Container variant="default"
        className={cx('notification-system', this.createNotificationSystemStyles(), className)}
        data-testid={testId}
      >
        {/* Notification list using Notification molecules */}
        {this.renderNotifications()}

        {/* Queue indicator */}
        {notifications.length > maxNotifications && (
          <Container variant="default" className="notification-queue-indicator">
            <StatusIndicator
              theme={this.props.theme}
              status="info"
              text={`${notifications.length - maxNotifications} more notifications`}
              position="inline"
              size="sm"
              variant="subtle"
            />
          </Container>
        )}

        {/* Notification controls */}
        {notifications.length > 1 && (
          <Container variant="default" className="notification-controls">
            <Button
              variant="ghost"
              size="sm"
              theme={this.props.theme}
              className="control-button"
              onClick={this.props.onClearAll}
            >
              <Text variant="body2">Clear All</Text>
            </Button>
          </Container>
        )}
      </Container>
    );
  }
}

/**
 * Forward ref wrapper for NotificationSystem
 */
const NotificationSystemWithRef = forwardRef<HTMLDivElement, INotificationSystemProps>(
  (props, ref) => {
    return <NotificationSystem {...props} ref={ref as any} />;
  }
);

NotificationSystemWithRef.displayName = 'NotificationSystem';

export default NotificationSystemWithRef;
