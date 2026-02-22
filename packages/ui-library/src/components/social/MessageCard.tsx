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
   * Create theme object for styles
   */
  private createTheme = (): ThemeTokens => ({
    colors: {
      primary: '#007bff',
      secondary: '#6c757d',
      success: '#28a745',
      warning: '#ffc107',
      danger: '#dc3545',
      info: '#17a2b8',
      light: '#f8f9fa',
      dark: '#343a40',
      background: {
        primary: '#ffffff',
        secondary: '#f8f9fa'
      },
      text: {
        primary: '#212529',
        secondary: '#6c757d',
        tertiary: '#868e96',
        inverse: '#ffffff'
      },
      border: {
        primary: '#dee2e6',
        secondary: '#ced4da'
      },
      error: {
        primary: '#dc3545'
      }
    },
    spacing: {
      xs: '0.25rem',
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem'
    },
    typography: {
      fontFamily: {
        primary: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      },
      fontSize: {
        sm: '0.875rem',
        md: '1rem',
        lg: '1.125rem'
      },
      fontWeight: {
        medium: '500',
        regular: '400'
      }
    },
    radius: {
      lg: '0.5rem',
      md: '0.375rem'
    },
    animation: {
      duration: {
        fast: '0.2s',
        normal: '0.3s'
      },
      easing: {
        ease: 'ease'
      }
    },
    breakpoints: {
      md: '768px'
    }
  } as ThemeTokens);

  /**
   * Render main component
   */
  protected override renderContent(): React.ReactNode {
    const { className, style, onClick, isOwn } = this.props;
    const { isDeleting } = this.state;
    const theme = this.createTheme();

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
