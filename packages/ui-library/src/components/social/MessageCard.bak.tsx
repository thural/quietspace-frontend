/**
 * MessageCard Component - Enterprise Chat Message Display
 * 
 * A reusable message card component extracted from chat feature implementations.
 * Follows enterprise patterns with class-based architecture and theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent } from 'react';
import { BaseClassComponent } from '../base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { IMessageCardProps, IMessageCardState, MessageStatus, MessageVariant } from './MessageCard/interfaces/IMessageCard';
import {
  createMessageCardContainerStyles,
  createMessageWrapperStyles,
  createMessageSenderStyles,
  createSenderAvatarStyles,
  createSenderNameStyles,
  createMessageContentStyles,
  createMessageTextStyles,
  createMessageMetadataStyles,
  createMessageTimestampStyles,
  createMessageStatusStyles,
  createDeleteButtonStyles,
  createCompactVariantStyles,
  createDetailedVariantStyles,
  createMessageCardResponsiveStyles
} from './MessageCard/styles/MessageCard.styles';

/**
 * MessageCard Component
 * 
 * Enterprise-grade message card component with theme integration,
 * accessibility features, and performance optimization.
 */
export class MessageCard extends BaseClassComponent<IMessageCardProps, IMessageCardState> {
  static defaultProps: Partial<IMessageCardProps> = {
    isOwn: false,
    status: 'sent',
    showDelete: false,
    variant: 'default',
  };

  protected override getInitialState(): Partial<IMessageCardState> {
    return {
      isHovered: false,
      isDeleting: false,
    };
  }

  /**
   * Handle message hover
   */
  private handleMouseEnter = (): void => {
    this.setState({ isHovered: true });
  };

  /**
   * Handle message leave
   */
  private handleMouseLeave = (): void => {
    this.setState({ isHovered: false });
  };

  /**
   * Handle delete message
   */
  private handleDelete = async (): Promise<void> => {
    const { onDelete, id } = this.props;
    
    if (onDelete && id) {
      this.setState({ isDeleting: true });
      
      try {
        await onDelete(id);
      } catch (error) {
        this.setState({ isDeleting: false });
        // Error handling would be handled by container
      }
    }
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
  private renderStatus = (status: MessageStatus): React.ReactNode => {
    const { theme } = this.props;
    
    switch (status) {
      case 'sent':
        return <span css={createMessageStatusStyles(theme)}>✓</span>;
      case 'delivered':
        return <span css={createMessageStatusStyles(theme)}>✓✓</span>;
      case 'read':
        return <span css={createMessageStatusStyles(theme)}>✓✓</span>;
      case 'failed':
        return <span css={createMessageStatusStyles(theme)}>✗</span>;
      default:
        return null;
    }
  };

  /**
   * Main render method
   */
  protected override renderContent(): React.ReactNode {
    const {
      id,
      sender,
      avatar,
      content,
      timestamp,
      status,
      isOwn,
      showDelete,
      variant,
      theme,
      className
    } = this.props;

    const { isHovered, isDeleting } = this.state;

    return (
      <div
        css={[
          createMessageCardContainerStyles(theme),
          variant === 'compact' ? createCompactVariantStyles(theme) : createDetailedVariantStyles(theme),
          createMessageCardResponsiveStyles(theme)
        ]}
        className={className}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
      >
        <div css={createMessageWrapperStyles(theme, isOwn)}>
          <div css={createMessageSenderStyles(theme)}>
            {avatar && (
              <img
                css={createSenderAvatarStyles(theme)}
                src={avatar}
                alt={`${sender} avatar`}
              />
            )}
            <span css={createSenderNameStyles(theme)}>{sender}</span>
          </div>
          
          <div css={createMessageContentStyles(theme)}>
            <p css={createMessageTextStyles(theme)}>{content}</p>
            
            <div css={createMessageMetadataStyles(theme)}>
              <span css={createMessageTimestampStyles(theme)}>
                {this.formatTimestamp(timestamp)}
              </span>
              
              {status && this.renderStatus(status)}
              
              {showDelete && isHovered && !isDeleting && (
                <button
                  css={createDeleteButtonStyles(theme)}
                  onClick={this.handleDelete}
                  disabled={isDeleting}
                  aria-label="Delete message"
                >
                  {isDeleting ? '...' : '🗑'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default MessageCard;
