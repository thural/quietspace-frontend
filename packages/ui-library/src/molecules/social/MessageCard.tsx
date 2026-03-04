/**
 * Message Card Component - Pure UI Component
 * 
 * Pure message card component that renders UI without internal state management.
 * All business logic is handled by MessageCardContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Message status type
 */
export type MessageStatus = 'sent' | 'delivered' | 'read' | 'failed';

/**
 * Message variant type
 */
export type MessageVariant = 'default' | 'compact' | 'detailed';

/**
 * Message sender interface
 */
export interface IMessageSender {
  id: string;
  name: string;
  avatar?: string;
}

/**
 * Message Card component props interface
 */
export interface IMessageCardProps {
  /** Message ID */
  id: string;
  /** Message sender */
  sender: IMessageSender;
  /** Message content */
  content: string;
  /** Message timestamp */
  timestamp: Date;
  /** Message status */
  status?: MessageStatus;
  /** Whether message is from current user */
  isOwn?: boolean;
  /** Show delete button */
  showDelete?: boolean;
  /** Message variant */
  variant?: MessageVariant;
  /** Theme tokens object - required for enterprise consistency */
  theme: ThemeTokens;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Delete handler */
  onDelete?: (id: string) => Promise<void>;
  /** Click handler */
  onClick?: () => void;
  /** Is hovered state */
  isHovered?: boolean;
  /** Is deleting state */
  isDeleting?: boolean;
}

/**
 * Message Card Pure Component
 * 
 * Renders a message card without internal state management.
 * All business logic is handled by the container component.
 */
export class MessageCard extends PureComponent<IMessageCardProps> {
  static displayName = 'MessageCard';

  static defaultProps: Partial<IMessageCardProps> = {
    isOwn: false,
    status: 'sent',
    showDelete: false,
    variant: 'default',
    isHovered: false,
    isDeleting: false
  };

  /**
   * Format timestamp
   */
  private formatTimestamp = (timestamp: Date): string => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  /**
   * Render message status indicator
   */
  private renderStatus = (status: MessageStatus): ReactNode => {
    const { theme } = this.props;

    const statusStyles = {
      sent: css`
        color: ${theme.colors.text.tertiary};
        font-size: ${theme.typography.fontSize.xs};
      `,
      delivered: css`
        color: ${theme.colors.text.tertiary};
        font-size: ${theme.typography.fontSize.xs};
      `,
      read: css`
        color: ${theme.colors.brand[500]};
        font-size: ${theme.typography.fontSize.xs};
      `,
      failed: css`
        color: ${theme.colors.danger[500]};
        font-size: ${theme.typography.fontSize.xs};
      `
    };

    switch (status) {
      case 'sent':
        return <span className={statusStyles.sent}>✓</span>;
      case 'delivered':
        return <span className={statusStyles.delivered}>✓✓</span>;
      case 'read':
        return <span className={statusStyles.read}>✓✓</span>;
      case 'failed':
        return <span className={statusStyles.failed}>✗</span>;
      default:
        return null;
    }
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const {
      id,
      sender,
      content,
      timestamp,
      status = 'sent',
      isOwn = false,
      showDelete = false,
      variant = 'default',
      theme,
      className,
      testId,
      onDelete,
      onClick,
      isHovered = false,
      isDeleting = false
    } = this.props;

    if (!theme) {
      throw new Error('MessageCard component requires a theme prop');
    }

    const containerStyles = css`
      display: flex;
      flex-direction: ${isOwn ? 'row-reverse' : 'row'};
      align-items: flex-start;
      gap: ${theme.spacing.sm};
      padding: ${theme.spacing.md};
      margin-bottom: ${theme.spacing.sm};
      border-radius: ${theme.radius.lg};
      background: ${isOwn ? theme.colors.brand[100] : theme.colors.background.secondary};
      border: 1px solid ${theme.colors.border.light};
      position: relative;
      transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
      
      &:hover {
        background: ${isOwn ? theme.colors.brand[200] : theme.colors.background.tertiary};
      }
    `;

    const senderStyles = css`
      display: flex;
      align-items: center;
      gap: ${theme.spacing.xs};
      margin-bottom: ${theme.spacing.xs};
      flex-shrink: 0;
    `;

    const avatarStyles = css`
      width: 32px;
      height: 32px;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid ${theme.colors.border.medium};
    `;

    const senderNameStyles = css`
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${theme.colors.text.primary};
      font-size: ${theme.typography.fontSize.sm};
    `;

    const contentStyles = css`
      flex: 1;
      min-width: 0;
    `;

    const messageTextStyles = css`
      color: ${theme.colors.text.primary};
      font-size: ${theme.typography.fontSize.base};
      line-height: ${theme.typography.lineHeight.normal};
      word-wrap: break-word;
      margin: 0 0 ${theme.spacing.xs} 0;
    `;

    const metadataStyles = css`
      display: flex;
      align-items: center;
      gap: ${theme.spacing.xs};
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.tertiary};
    `;

    const timestampStyles = css`
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.tertiary};
    `;

    const deleteButtonStyles = css`
      background: none;
      border: none;
      color: ${theme.colors.text.tertiary};
      cursor: pointer;
      padding: ${theme.spacing.xs};
      border-radius: ${theme.radius.sm};
      opacity: 0;
      transition: opacity ${theme.animation.duration.normal} ${theme.animation.easing.ease};
      
      &:hover {
        opacity: 1;
        background: ${theme.colors.background.tertiary};
      }
      
      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    `;

    return (
      <div
        className={cx(containerStyles, className)}
        data-testid={testId}
        onClick={onClick}
      >
        <div className={senderStyles}>
          {sender.avatar && (
            <img
              className={avatarStyles}
              src={sender.avatar}
              alt={`${sender.name} avatar`}
            />
          )}
          <span className={senderNameStyles}>{sender.name}</span>
        </div>

        <div className={contentStyles}>
          <p className={messageTextStyles}>{content}</p>

          <div className={metadataStyles}>
            <span className={timestampStyles}>
              {this.formatTimestamp(timestamp)}
            </span>

            {status && this.renderStatus(status)}

            {showDelete && isHovered && !isDeleting && onDelete && (
              <button
                className={deleteButtonStyles}
                onClick={() => onDelete(id)}
                disabled={isDeleting}
                aria-label="Delete message"
              >
                {isDeleting ? '...' : '🗑'}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }
}
