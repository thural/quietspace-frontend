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
   * Handle mouse enter event
   */
  private handleMouseEnter = (): void => {
    this.safeSetState({ isHovered: true });
  };

  /**
   * Handle mouse leave event
   */
  private handleMouseLeave = (): void => {
    this.safeSetState({ isHovered: false });
  };

  /**
   * Handle delete click
   */
  private handleDeleteClick = (): void => {
    const { onDelete } = this.props;

    if (onDelete) {
      this.safeSetState({ isDeleting: true });
      onDelete();
    }
  };

  /**
   * Get status indicator
   */
  private getStatusIndicator = (): string => {
    const { status } = this.props;

    switch (status) {
      case 'sending':
        return '⏳';
      case 'sent':
        return '✓';
      case 'delivered':
        return '✓✓';
      case 'read':
        return '🔵';
      case 'failed':
        return '❌';
      default:
        return '';
    }
  };

  /**
   * Render sender information
   */
  private renderSender = (theme: ThemeTokens): React.ReactNode => {
    const { sender, isOwn } = this.props;

    if (!sender || isOwn) return null;

    return (
      <div className={createMessageSenderStyles(theme)}>
        {sender.avatar && (
          <img
            src={sender.avatar}
            alt={sender.name}
            className={createSenderAvatarStyles(theme)}
          />
        )}
        <span className={createSenderNameStyles(theme)}>{sender.name}</span>
      </div>
    );
  };

  /**
   * Render message content
   */
  private renderMessageContent = (theme: ThemeTokens): React.ReactNode => {
    const { message } = this.props;

    return (
      <div className={createMessageContentStyles(theme)}>
        <p className={createMessageTextStyles(theme)}>{message}</p>
      </div>
    );
  };

  /**
   * Render message metadata
   */
  private renderMetadata = (theme: ThemeTokens): React.ReactNode => {
    const { timestamp, status, isOwn } = this.props;

    if (!timestamp && !status) return null;

    return (
      <div className={createMessageMetadataStyles(theme, isOwn)}>
        {timestamp && (
          <span className={createMessageTimestampStyles(theme)}>{timestamp}</span>
        )}
        {status && isOwn && (
          <span className={createMessageStatusStyles(theme)}>
            {this.getStatusIndicator()}
          </span>
        )}
      </div>
    );
  };

  /**
   * Render delete button
   */
  private renderDeleteButton = (theme: ThemeTokens): React.ReactNode => {
    const { showDelete, isOwn } = this.props;
    const { isHovered, isDeleting } = this.state;

    if (!showDelete || !isOwn || !isHovered || isDeleting) return null;

    return (
      <button
        className={createDeleteButtonStyles(theme)}
        onClick={this.handleDeleteClick}
        aria-label="Delete message"
      >
        🗑️
      </button>
    );
  };

  /**
   * Get variant-specific styles
   */
  private getVariantStyles = (theme: ThemeTokens): string => {
    const { variant = 'default' } = this.props;

    switch (variant) {
      case 'compact':
        return createCompactVariantStyles(theme);
      case 'detailed':
        return createDetailedVariantStyles(theme);
      default:
        return '';
    }
  };

  /**
   * Render main component
   */
  protected override renderContent(): React.ReactNode {
    const { className, style, onClick, isOwn, theme } = this.props;
    const { isDeleting } = this.state;

    if (!theme) {
      throw new Error('MessageCard component requires a theme prop');
    }

    return (
      <div
        className={[
          createMessageCardContainerStyles(theme, isOwn, isDeleting),
          createMessageCardResponsiveStyles(theme),
          this.getVariantStyles(theme),
          className || ''
        ].join(' ')}
        style={style}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onClick={onClick}
        role="article"
        aria-label="Message"
      >
        <div className={createMessageWrapperStyles(theme, isOwn)}>
          {this.renderSender(theme)}
          {this.renderMessageContent(theme)}
          {this.renderMetadata(theme)}
        </div>
        {this.renderDeleteButton(theme)}
      </div>
    );
  }
}

export default MessageCard;
