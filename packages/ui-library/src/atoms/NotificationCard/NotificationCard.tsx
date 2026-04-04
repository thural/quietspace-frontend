/** @jsx jsx */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

import type { INotificationData, INotificationCardProps } from './types';

/**
 * Unified NotificationCard Component
 * 
 * Revolutionary atomic notification card component with all capabilities
 * for maximum flexibility and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */
export class NotificationCard extends PureComponent<INotificationCardProps> {
  public override render(): ReactNode {
    const { 
      notification, 
      variant = 'default', 
      size = 'md',
      showHeader = true,
      showActor = true,
      showTimestamp = true,
      showActions = true,
      showPriority = true,
      showUnreadIndicator = true,
      showTarget = true,
      maxMessageLines,
      hasError = false,
      errorMessage,
      isLoading = false,
      onMarkAsRead,
      onMarkAsUnread,
      onDelete,
      onActorClick,
      onTargetClick,
      onActionClick,
      className,
      testId,
      theme 
    } = this.props;

    if (hasError) {
      return this.renderError(errorMessage || 'An error occurred');
    }

    if (isLoading) {
      return this.renderLoading();
    }

    return (
      <div
        className={css`
          display: flex;
          flex-direction: column;
          gap: ${this.getSpacing(variant, size)};
          padding: ${this.getPadding(variant, size)};
          background: ${notification.isRead ? theme.colors.background.primary : theme.colors.background.secondary};
          border-radius: ${theme.radius.md};
          border: 1px solid ${theme.colors.border.light};
          border-left: ${showUnreadIndicator && !notification.isRead ? `4px solid ${this.getPriorityColor(notification.priority)}` : 'none'};
          transition: all 0.2s ease;
          position: relative;
          
          &:hover {
            background: ${theme.colors.background.tertiary};
            border-color: ${theme.colors.border.medium};
          }
          
          ${className || ''}
        `}
        data-testid={testId}
        data-component="NotificationCard"
        data-notification-id={notification.id}
        data-notification-type={notification.type}
        data-notification-read={notification.isRead}
        onKeyDown={this.handleKeyDown}
        onClick={() => this.handleNotificationClick(notification)}
      >
        {/* Priority Indicator */}
        {showPriority && notification.priority && notification.priority !== 'low' && (
          <div className={css`
            position: absolute;
            top: ${theme.spacing.sm};
            right: ${theme.spacing.sm};
            width: 8px;
            height: 8px;
            background: ${this.getPriorityColor(notification.priority)};
            border-radius: 50%;
            animation: pulse 2s infinite;
          `} />
        )}

        {/* Header Section */}
        {showHeader && this.renderHeader(notification, variant, size, showActor, showTimestamp, onActorClick)}

        {/* Content Section */}
        {this.renderContent(notification, variant, maxMessageLines)}

        {/* Target Section */}
        {showTarget && notification.target && this.renderTarget(notification.target, variant, onTargetClick)}

        {/* Actions Section */}
        {showActions && this.renderActions(notification, variant, onMarkAsRead, onMarkAsUnread, onDelete, onActionClick)}
      </div>
    );
  }

  /**
   * Render header section with actor and timestamp
   */
  private renderHeader = (
    notification: INotificationCardProps['notification'],
    variant: string,
    size: string,
    showActor: boolean,
    showTimestamp: boolean,
    onActorClick?: (actorId: string) => void
  ): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: ${theme.spacing.md};
      `}>
        <div className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          flex: 1;
          min-width: 0;
        `}>
          {/* Notification type icon */}
          <div className={css`
            display: flex;
            align-items: center;
            justify-content: center;
            width: 32px;
            height: 32px;
            background: ${this.getTypeColor(notification.type)}20;
            color: ${this.getTypeColor(notification.type)};
            border-radius: ${theme.radius.sm};
            font-size: 16px;
            flex-shrink: 0;
          `}>
            {this.getTypeIcon(notification.type)}
          </div>

          {showActor && notification.actor && this.renderActor(notification.actor, variant, onActorClick)}
        </div>

        {/* Timestamp and menu */}
        <div className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
        `}>
          {showTimestamp && (
            <span className={css`
              color: ${theme.colors.text.secondary};
              font-size: ${this.getTimestampFontSize(variant)};
              white-space: nowrap;
            `}>
              {this.formatTimestamp(notification.timestamp)}
            </span>
          )}

          {/* Menu button */}
          <button
            className={css`
              display: flex;
              align-items: center;
              justify-content: center;
              width: 24px;
              height: 24px;
              border: none;
              border-radius: ${theme.radius.sm};
              background: transparent;
              color: ${theme.colors.text.secondary};
              cursor: pointer;
              transition: all 0.2s ease;
              
              &:hover {
                background: ${theme.colors.background.secondary};
              }
              
              &:focus-visible {
                outline: 2px solid ${theme.colors.brand[500]};
                outline-offset: 2px;
              }
            `}
            aria-label="More options"
          >
            ⋮
          </button>
        </div>
      </div>
    );
  };

  /**
   * Render actor information
   */
  private renderActor = (
    actor: NonNullable<INotificationCardProps['notification']['actor']>,
    variant: string,
    onActorClick?: (actorId: string) => void
  ): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        display: flex;
        align-items: center;
        gap: ${theme.spacing.sm};
        cursor: ${onActorClick ? 'pointer' : 'default'};
        transition: transform 0.2s ease;
        
        ${onActorClick ? `
          &:hover {
            transform: scale(1.02);
          }
        ` : ''}
      `}
      onClick={() => onActorClick?.(actor.id)}
      data-testid="notification-actor"
      >
        {/* Avatar */}
        <div className={css`
          width: ${this.getActorAvatarSize(variant)};
          height: ${this.getActorAvatarSize(variant)};
          background: ${actor.avatar ? 'none' : theme.colors.brand[500]};
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 500;
          font-size: ${this.getActorAvatarFontSize(variant)};
          flex-shrink: 0;
          overflow: hidden;
          
          ${actor.avatar ? `
            background-image: url(${actor.avatar});
            background-size: cover;
            background-position: center;
          ` : ''}
        `}>
          {!actor.avatar && (actor.avatarFallback || actor.name.charAt(0).toUpperCase())}
        </div>

        {/* Actor info */}
        <div className={css`
          display: flex;
          flex-direction: column;
          min-width: 0;
        `}>
          <div className={css`
            display: flex;
            align-items: center;
            gap: ${theme.spacing.xs};
          `}>
            <span className={css`
              color: ${theme.colors.text.primary};
              font-weight: ${theme.typography.fontWeight.semibold};
              font-size: ${this.getActorNameFontSize(variant)};
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
            `}>
              {actor.name}
            </span>
            
            {actor.isVerified && (
              <span className={css`
                color: ${theme.colors.brand[500]};
                font-size: 12px;
              `}>
                ✓
              </span>
            )}
          </div>
          
          {actor.isFollowing && (
            <span className={css`
              color: ${theme.colors.text.secondary};
              font-size: ${theme.typography.fontSize.xs};
            `}>
              Following
            </span>
          )}
        </div>
      </div>
    );
  };

  /**
   * Render content section
   */
  private renderContent = (
    notification: INotificationCardProps['notification'],
    variant: string,
    maxMessageLines?: number
  ): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        margin-bottom: ${theme.spacing.md};
      `}>
        {/* Title */}
        <h4 className={css`
          margin: 0 0 ${theme.spacing.xs} 0;
          color: ${theme.colors.text.primary};
          font-weight: ${theme.typography.fontWeight.semibold};
          font-size: ${this.getTitleFontSize(variant)};
          line-height: ${theme.typography.lineHeight.tight};
          ${maxMessageLines ? `
            display: -webkit-box;
            -webkit-line-clamp: 1;
            -webkit-box-orient: vertical;
            overflow: hidden;
          ` : ''}
        `}>
          {notification.title}
        </h4>

        {/* Message */}
        <p className={css`
          margin: 0;
          color: ${theme.colors.text.secondary};
          font-size: ${this.getMessageFontSize(variant)};
          line-height: ${theme.typography.lineHeight.relaxed};
          white-space: pre-wrap;
          word-break: break-word;
          ${maxMessageLines ? `
            display: -webkit-box;
            -webkit-line-clamp: ${maxMessageLines};
            -webkit-box-orient: vertical;
            overflow: hidden;
          ` : ''}
        `}>
          {notification.message}
        </p>
      </div>
    );
  };

  /**
   * Render target section
   */
  private renderTarget = (
    target: NonNullable<INotificationCardProps['notification']['target']>,
    variant: string,
    onTargetClick?: (target: any) => void
  ): ReactNode => {
    const { theme } = this.props;

    return (
      <div
        className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          padding: ${theme.spacing.sm};
          background: ${theme.colors.background.secondary};
          border-radius: ${theme.radius.sm};
          cursor: ${onTargetClick ? 'pointer' : 'default'};
          transition: all 0.2s ease;
          margin-bottom: ${theme.spacing.md};
          
          ${onTargetClick ? `
            &:hover {
              background: ${theme.colors.background.tertiary};
            }
          ` : ''}
        `}
        onClick={() => onTargetClick?.(target)}
        data-testid="notification-target"
      >
        <div className={css`
          display: flex;
          align-items: center;
          justify-content: center;
          width: 24px;
          height: 24px;
          background: ${theme.colors.brand[500]}20;
          color: ${theme.colors.brand[500]};
          border-radius: ${theme.radius.sm};
          font-size: 12px;
          flex-shrink: 0;
        `}>
          {this.getTargetIcon(target.type)}
        </div>
        
        <div className={css`
          flex: 1;
          min-width: 0;
        `}>
          <div className={css`
            color: ${theme.colors.text.primary};
            font-size: ${this.getTargetFontSize(variant)};
            font-weight: ${theme.typography.fontWeight.medium};
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          `}>
            {target.title || target.type}
          </div>
        </div>
      </div>
    );
  };

  /**
   * Render actions section
   */
  private renderActions = (
    notification: INotificationCardProps['notification'],
    variant: string,
    onMarkAsRead?: (notificationId: string) => void,
    onMarkAsUnread?: (notificationId: string) => void,
    onDelete?: (notificationId: string) => void,
    onActionClick?: (actionId: string, notificationId: string) => void
  ): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: ${theme.spacing.md};
        padding-top: ${theme.spacing.sm};
        border-top: 1px solid ${theme.colors.border.light};
      `}>
        {/* Left actions */}
        <div className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
        `}>
          {/* Mark as read/unread button */}
          <button
            onClick={() => notification.isRead ? onMarkAsUnread?.(notification.id) : onMarkAsRead?.(notification.id)}
            className={css`
              display: flex;
              align-items: center;
              justify-content: center;
              padding: ${theme.spacing.xs} ${theme.spacing.sm};
              border: none;
              border-radius: ${theme.radius.sm};
              background: transparent;
              color: ${theme.colors.text.secondary};
              cursor: pointer;
              transition: all 0.2s ease;
              font-size: ${theme.typography.fontSize.sm};
              
              &:hover {
                background: ${theme.colors.background.secondary};
                color: ${theme.colors.text.primary};
              }
              
              &:focus-visible {
                outline: 2px solid ${theme.colors.brand[500]};
                outline-offset: 2px;
              }
            `}
            data-testid="mark-read-button"
            aria-label={`${notification.isRead ? 'Mark as unread' : 'Mark as read'}`}
          >
            {notification.isRead ? '📖' : '📕'}
          </button>

          {/* Custom actions */}
          {notification.actions?.map((action) => (
            <button
              key={action.id}
              onClick={() => {
                action.onClick?.();
                onActionClick?.(action.id, notification.id);
              }}
              disabled={action.disabled}
              className={css`
                display: flex;
                align-items: center;
                justify-content: center;
                padding: ${theme.spacing.xs} ${theme.spacing.sm};
                border: none;
                border-radius: ${theme.radius.sm};
                background: ${this.getActionBackground(action.variant)};
                color: ${this.getActionColor(action.variant)};
                cursor: ${action.disabled ? 'not-allowed' : 'pointer'};
                transition: all 0.2s ease;
                font-size: ${theme.typography.fontSize.sm};
                
                &:hover:not(:disabled) {
                  background: ${this.getActionHoverBackground(action.variant)};
                }
                
                &:focus-visible {
                  outline: 2px solid ${theme.colors.brand[500]};
                  outline-offset: 2px;
                }
              `}
              data-testid={`action-${action.id}`}
              aria-label={action.label || `Action ${action.id}`}
            >
              {action.icon && (
                <span className={css`
                  margin-right: ${action.label ? theme.spacing.xs : '0'};
                `}>
                  {action.icon}
                </span>
              )}
              {action.label}
            </button>
          ))}
        </div>

        {/* Right actions */}
        <div className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacing.xs};
        `}>
          {/* Delete button */}
          <button
            onClick={() => onDelete?.(notification.id)}
            className={css`
              display: flex;
              align-items: center;
              justify-content: center;
              padding: ${theme.spacing.xs} ${theme.spacing.sm};
              border: none;
              border-radius: ${theme.radius.sm};
              background: transparent;
              color: ${theme.colors.semantic.error};
              cursor: pointer;
              transition: all 0.2s ease;
              font-size: ${theme.typography.fontSize.sm};
              
              &:hover {
                background: ${theme.colors.semantic.error}20;
              }
              
              &:focus-visible {
                outline: 2px solid ${theme.colors.semantic.error};
                outline-offset: 2px;
              }
            `}
            data-testid="delete-button"
            aria-label="Delete notification"
          >
            🗑️
          </button>
        </div>
      </div>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        display: flex;
        flex-direction: column;
        gap: ${theme.spacing.md};
        padding: ${theme.spacing.lg};
        background: ${theme.colors.background.primary};
        border-radius: ${theme.radius.md};
        border: 1px solid ${theme.colors.border.light};
      `}>
        {/* Loading skeleton */}
        <div className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
        `}>
          <div className={css`
            width: 32px;
            height: 32px;
            background: ${theme.colors.background.secondary};
            border-radius: ${theme.radius.sm};
            animation: pulse 2s infinite;
          `} />
          <div className={css`
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: ${theme.spacing.xs};
          `}>
            <div className={css`
              height: 14px;
              background: ${theme.colors.background.secondary};
              border-radius: ${theme.radius.sm};
              animation: pulse 2s infinite;
            `} />
            <div className={css`
              height: 12px;
              width: 80px;
              background: ${theme.colors.background.secondary};
              border-radius: ${theme.radius.sm};
              animation: pulse 2s infinite;
            `} />
          </div>
        </div>
        
        <div className={css`
          height: 40px;
          background: ${theme.colors.background.secondary};
          border-radius: ${theme.radius.sm};
          animation: pulse 2s infinite;
        `} />
      </div>
    );
  };

  /**
   * Render error state
   */
  private renderError = (message: string): ReactNode => {
    const { theme } = this.props;

    return (
      <div
        className={css`
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 120px;
          background: ${theme.colors.semantic.error}20;
          color: ${theme.colors.semantic.error};
          border-radius: ${theme.radius.md};
          padding: ${theme.spacing.lg};
          border: 1px solid ${theme.colors.semantic.error}40;
        `}
        data-testid="notification-error"
      >
        <div className={css`
          text-align: center;
        `}>
          <h3 className={css`
            font-size: ${theme.typography.fontSize.lg};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${theme.colors.semantic.error};
            margin: 0 0 ${theme.spacing.sm} 0;
          `}>🚨 Notification Error</h3>

          <p className={css`
            font-size: ${theme.typography.fontSize.base};
            color: ${theme.colors.semantic.error};
            margin: 0 0 ${theme.spacing.md} 0;
            line-height: ${theme.typography.lineHeight.relaxed};
          `}>
            {message}
          </p>

          <button
            onClick={() => window.location.reload()}
            className={css`
              padding: ${theme.spacing.sm} ${theme.spacing.md};
              background: ${theme.colors.semantic.error};
              color: ${theme.colors.text.inverse};
              border: none;
              border-radius: ${theme.radius.sm};
              font-size: ${theme.typography.fontSize.sm};
              font-weight: ${theme.typography.fontWeight.medium};
              cursor: pointer;
              transition: all 0.2s ease;
              
              &:hover {
                background: ${theme.colors.semantic.errorHover};
              }
            `}
          >
            🔄 Reload
          </button>
        </div>
      </div>
    );
  };

  /**
   * Handle notification click
   */
  private handleNotificationClick = (notification: INotificationCardProps['notification']): void => {
    const { onMarkAsRead } = this.props;
    
    // Mark as read if unread
    if (!notification.isRead) {
      onMarkAsRead?.(notification.id);
    }
  };

  /**
   * Handle keyboard navigation
   */
  private handleKeyDown = (e: React.KeyboardEvent): void => {
    const { notification, onMarkAsRead, onMarkAsUnread, onDelete } = this.props;

    switch (e.key) {
      case 'r':
      case 'R':
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault();
          if (notification.isRead) {
            onMarkAsUnread?.(notification.id);
          } else {
            onMarkAsRead?.(notification.id);
          }
        }
        break;
      case 'Delete':
      case 'Backspace':
        if (e.shiftKey) {
          e.preventDefault();
          onDelete?.(notification.id);
        }
        break;
    }
  };

  /**
   * Helper methods
   */
  private getSpacing = (variant: string, size: string): string => {
    const { theme } = this.props;
    const sizeMap = {
      xs: theme.spacing.xs,
      sm: theme.spacing.sm,
      md: theme.spacing.md,
      lg: theme.spacing.lg,
      xl: theme.spacing.xl
    };

    const variantMap = {
      minimal: sizeMap[size as keyof typeof sizeMap],
      compact: sizeMap[size as keyof typeof sizeMap],
      default: sizeMap[size as keyof typeof sizeMap],
      detailed: theme.spacing.lg
    };

    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  private getPadding = (variant: string, size: string): string => {
    const { theme } = this.props;
    const sizeMap = {
      xs: theme.spacing.sm,
      sm: theme.spacing.md,
      md: theme.spacing.lg,
      lg: theme.spacing.xl,
      xl: theme.spacing['2xl']
    };

    const variantMap = {
      minimal: sizeMap[size as keyof typeof sizeMap],
      compact: sizeMap[size as keyof typeof sizeMap],
      default: sizeMap[size as keyof typeof sizeMap],
      detailed: theme.spacing.xl
    };

    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  private getActorAvatarSize = (variant: string): string => {
    const variantMap = {
      minimal: '28px',
      compact: '32px',
      default: '36px',
      detailed: '40px'
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  private getActorAvatarFontSize = (variant: string): string => {
    const variantMap = {
      minimal: '10px',
      compact: '11px',
      default: '12px',
      detailed: '14px'
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  private getActorNameFontSize = (variant: string): string => {
    const variantMap = {
      minimal: '12px',
      compact: '13px',
      default: '14px',
      detailed: '16px'
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  private getTimestampFontSize = (variant: string): string => {
    const variantMap = {
      minimal: '10px',
      compact: '11px',
      default: '12px',
      detailed: '13px'
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  private getTitleFontSize = (variant: string): string => {
    const variantMap = {
      minimal: '14px',
      compact: '15px',
      default: '16px',
      detailed: '18px'
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  private getMessageFontSize = (variant: string): string => {
    const variantMap = {
      minimal: '12px',
      compact: '13px',
      default: '14px',
      detailed: '16px'
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  private getTargetFontSize = (variant: string): string => {
    const variantMap = {
      minimal: '12px',
      compact: '13px',
      default: '14px',
      detailed: '15px'
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  private getTypeIcon = (type: string): string => {
    const iconMap = {
      comment: '💬',
      follow: '👥',
      like: '❤️',
      mention: '@',
      share: '🔄',
      system: '⚙️',
      message: '📧',
      alert: '🔔'
    };
    return iconMap[type as keyof typeof iconMap] || '📢';
  };

  private getTypeColor = (type: string): string => {
    const { theme } = this.props;
    const colorMap = {
      comment: theme.colors.brand[500],
      follow: theme.colors.brand[600],
      like: theme.colors.semantic.error,
      mention: theme.colors.semantic.warning,
      share: theme.colors.brand[700],
      system: theme.colors.text.secondary,
      message: theme.colors.brand[800],
      alert: theme.colors.semantic.error
    };
    return colorMap[type as keyof typeof colorMap] || theme.colors.text.secondary;
  };

  private getTargetIcon = (targetType: string): string => {
    const iconMap = {
      post: '📄',
      comment: '💬',
      user: '👤',
      message: '📧',
      system: '⚙️'
    };
    return iconMap[targetType as keyof typeof iconMap] || '📎';
  };

  private getPriorityColor = (priority?: string): string => {
    const { theme } = this.props;
    const colorMap = {
      low: theme.colors.text.secondary,
      medium: theme.colors.semantic.warning,
      high: theme.colors.semantic.error,
      urgent: theme.colors.semantic.error
    };
    return colorMap[priority as keyof typeof colorMap] || theme.colors.text.secondary;
  };

  private getActionBackground = (variant?: string): string => {
    const { theme } = this.props;
    const variantMap = {
      primary: theme.colors.brand[500],
      secondary: theme.colors.background.secondary,
      ghost: 'transparent',
      danger: theme.colors.semantic.error
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.ghost;
  };

  private getActionColor = (variant?: string): string => {
    const { theme } = this.props;
    const variantMap = {
      primary: theme.colors.text.inverse,
      secondary: theme.colors.text.primary,
      ghost: theme.colors.text.secondary,
      danger: theme.colors.text.inverse
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.ghost;
  };

  private getActionHoverBackground = (variant?: string): string => {
    const { theme } = this.props;
    const variantMap = {
      primary: theme.colors.brand[600],
      secondary: theme.colors.background.tertiary,
      ghost: theme.colors.background.secondary,
      danger: theme.colors.semantic.errorHover
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.ghost;
  };

  private formatTimestamp = (timestamp: string): string => {
    try {
      const date = new Date(timestamp);
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMs / 3600000);
      const diffDays = Math.floor(diffMs / 86400000);

      if (diffMins < 1) return 'just now';
      if (diffMins < 60) return `${diffMins}m ago`;
      if (diffHours < 24) return `${diffHours}h ago`;
      if (diffDays < 7) return `${diffDays}d ago`;
      
      return date.toLocaleDateString();
    } catch {
      return timestamp;
    }
  };
}

export default NotificationCard;
