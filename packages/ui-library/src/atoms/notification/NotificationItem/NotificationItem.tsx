import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import Button from '../../Button/Button.unified';
import type { IButtonProps } from '../../Button/interfaces';

/**
 * Notification data interface
 */
export interface INotificationItemData {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  timestamp: Date;
  senderName?: string;
  avatar?: string;
}

/**
 * Notification Item Props
 */
export interface INotificationItemProps {
  /** Notification data */
  notification: INotificationItemData;

  /** Theme tokens */
  theme: ThemeTokens;

  /** Click handler */
  onClick?: (notification: INotificationItemData) => void;

  /** Mark as read handler */
  onMarkAsRead?: (notification: INotificationItemData) => void;

  /** Dismiss handler */
  onDismiss?: (notification: INotificationItemData) => void;

  /** Additional className */
  className?: string;

  /** Test ID */
  testId?: string;
}

/**
 * Notification Item State
 */
interface INotificationItemState {
  isPressed?: boolean;
}

/**
 * Notification Item Atom
 * 
 * Individual notification item with avatar, content, and actions.
 * Extracted from EnterpriseNotificationCenter for reusability.
 */
export class NotificationItem extends PureComponent<INotificationItemProps, INotificationItemState> {
  static displayName = 'NotificationItem';

  static defaultProps: Partial<INotificationItemProps> = {
    className: '',
    testId: 'notification-item'
  };

  constructor(props: INotificationItemProps) {
    super(props);
    this.state = {
      isPressed: false
    };
  }

  /**
   * Handle notification click
   */
  private handleClick = (): void => {
    const { notification, onClick } = this.props;
    onClick?.(notification);
  };

  /**
   * Handle mark as read
   */
  private handleMarkAsRead = (e: React.MouseEvent): void => {
    e.stopPropagation();
    const { notification, onMarkAsRead } = this.props;
    onMarkAsRead?.(notification);
  };

  /**
   * Handle dismiss
   */
  private handleDismiss = (e: React.MouseEvent): void => {
    e.stopPropagation();
    const { notification, onDismiss } = this.props;
    onDismiss?.(notification);
  };

  /**
   * Handle key down for accessibility
   */
  private handleKeyDown = (e: React.KeyboardEvent): void => {
    if (e.key === 'Enter') {
      this.handleClick();
    }
  };

  /**
   * Get notification item styles
   */
  private getNotificationItemStyles = (): string => {
    const { theme, notification, className } = this.props;
    const { isPressed } = this.state;

    const baseStyles = `
      display: flex;
      align-items: flex-start;
      gap: ${theme.spacing.sm};
      padding: ${theme.spacing.md};
      border-radius: ${theme.radius.md};
      cursor: pointer;
      transition: all 0.2s ease;
      background-color: ${notification.read
        ? theme.colors.background.secondary
        : theme.colors.background.primary
      };
      border: 1px solid ${theme.colors.border.light};
      position: relative;
      
      &:hover {
        background-color: ${theme.colors.background.tertiary};
        border-color: ${theme.colors.border.medium};
      }
      
      &:active {
        transform: ${isPressed ? 'scale(0.98)' : 'scale(1)'};
      }
      
      &:focus {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
      }
    `;

    // Add type-specific styling
    const typeStyles = this.getTypeSpecificStyles(theme, notification.type);

    return [baseStyles, typeStyles, className].filter(Boolean).join(' ');
  };

  /**
   * Get type-specific styles
   */
  private getTypeSpecificStyles = (theme: ThemeTokens, type: string): string => {
    switch (type) {
      case 'success':
        return `
          border-left: 4px solid ${theme.colors.semantic.success};
        `;
      case 'warning':
        return `
          border-left: 4px solid ${theme.colors.semantic.warning};
        `;
      case 'error':
        return `
          border-left: 4px solid ${theme.colors.semantic.error};
        `;
      case 'info':
      default:
        return `
          border-left: 4px solid ${theme.colors.brand[500]};
        `;
    }
  };

  /**
   * Get content styles
   */
  private getContentStyles = (): string => {
    const { theme } = this.props;

    return `
      flex: 1;
      min-width: 0;
    `;
  };

  /**
   * Get title styles
   */
  private getTitleStyles = (): string => {
    const { theme } = this.props;

    return `
      margin: 0 0 ${theme.spacing.xs} 0;
      font-family: system-ui, sans-serif;
      font-size: ${theme.typography.fontSize.sm};
      font-weight: ${theme.typography.fontWeight.semibold};
      color: ${theme.colors.text.primary};
      line-height: ${theme.typography.lineHeight.tight};
    `;
  };

  /**
   * Get message styles
   */
  private getMessageStyles = (): string => {
    const { theme } = this.props;

    return `
      margin: 0 0 ${theme.spacing.sm} 0;
      font-family: system-ui, sans-serif;
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.secondary};
      line-height: ${theme.typography.lineHeight.normal};
    `;
  };

  /**
   * Get metadata styles
   */
  private getMetadataStyles = (): string => {
    const { theme } = this.props;

    return `
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};
      font-family: system-ui, sans-serif;
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.tertiary};
    `;
  };

  /**
   * Get actions styles
   */
  private getActionsStyles = (): string => {
    const { theme } = this.props;

    return `
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.xs};
      align-items: flex-end;
    `;
  };

  /**
   * Render avatar
   */
  private renderAvatar = (): ReactNode => {
    const { notification, theme } = this.props;

    if (notification.avatar) {
      return (
        <img
          src={notification.avatar}
          alt={notification.senderName || 'Avatar'}
          style={{
            width: '32px',
            height: '32px',
            borderRadius: theme.radius.md,
            objectFit: 'cover'
          }}
        />
      );
    }

    return (
      <div
        style={{
          width: '32px',
          height: '32px',
          borderRadius: theme.radius.md,
          backgroundColor: theme.colors.background.tertiary,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'system-ui, sans-serif',
          fontSize: theme.typography.fontSize.sm,
          fontWeight: theme.typography.fontWeight.semibold,
          color: theme.colors.text.secondary
        }}
      >
        {notification.senderName?.charAt(0).toUpperCase() || 'N'}
      </div>
    );
  };

  /**
   * Render actions
   */
  private renderActions = (): ReactNode => {
    const { notification } = this.props;

    return (
      <div className={this.getActionsStyles()}>
        {!notification.read && (
          <Button
            variant="ghost"
            size="xs"
            onClick={this.handleMarkAsRead}
            theme={this.props.theme}
          >
            ✓
          </Button>
        )}

        <Button
          variant="ghost"
          size="xs"
          onClick={this.handleDismiss}
          theme={this.props.theme}
        >
          ×
        </Button>
      </div>
    );
  };

  /**
   * Main render method
   */
  public render(): ReactNode {
    const { notification, testId } = this.props;

    return (
      <div
        className={this.getNotificationItemStyles()}
        onClick={this.handleClick}
        onKeyDown={this.handleKeyDown}
        role="button"
        tabIndex={0}
        aria-label={`Notification: ${notification.title}`}
        data-testid={testId}
      >
        {this.renderAvatar()}

        <div className={this.getContentStyles()}>
          <h4 className={this.getTitleStyles()}>
            {notification.title}
          </h4>

          <p className={this.getMessageStyles()}>
            {notification.message}
          </p>

          <div className={this.getMetadataStyles()}>
            <span>{notification.senderName || 'System'}</span>
            <span>{notification.timestamp.toLocaleString()}</span>
          </div>
        </div>

        {this.renderActions()}
      </div>
    );
  }
}

export default NotificationItem;
