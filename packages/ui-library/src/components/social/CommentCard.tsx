/**
 * CommentCard Component - Enterprise Comment Display
 * 
 * A reusable comment card component extracted from feed feature implementations.
 * Follows enterprise patterns with class-based architecture and theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent } from 'react';
import { BaseClassComponent } from '../base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { ICommentCardProps, ICommentCardState, CommentVariant } from './CommentCard/interfaces/ICommentCard';
import {
  createCommentCardContainerStyles,
  createCommentWrapperStyles,
  createCommentAvatarPlaceholderStyles,
  createCommentAvatarStyles,
  createCommentHeaderStyles,
  createCommentAuthorStyles,
  createCommentTimestampStyles,
  createCommentContentStyles,
  createCommentTextStyles,
  createCommentActionsStyles,
  createCommentActionStyles,
  createCompactVariantStyles,
  createDetailedVariantStyles,
  createCommentCardResponsiveStyles
} from './CommentCard/styles/CommentCard.styles';

/**
 * CommentCard Component
 * 
 * Enterprise-grade comment card component with theme integration,
 * accessibility features, and performance optimization.
 */
export class CommentCard extends BaseClassComponent<ICommentCardProps, ICommentCardState> {
  static defaultProps: Partial<ICommentCardProps> = {
    isReply: false,
    likes: 0,
    isLiked: false,
    showActions: true,
    variant: 'default',
  };

  protected override getInitialState(): Partial<ICommentCardState> {
    return {
      isLiked: this.props.isLiked || false,
      isReplying: false,
    };
  }

  /**
   * Handle like toggle
   */
  private handleLikeToggle = (): void => {
    const { onLike } = this.props;
    const { isLiked } = this.state;

    this.safeSetState(prevState => ({ isLiked: !prevState.isLiked }));

    if (onLike) {
      onLike();
    }
  };

  /**
   * Handle reply click
   */
  private handleReplyClick = (): void => {
    const { onReply } = this.props;

    this.safeSetState(prevState => ({ isReplying: !prevState.isReplying }));

    if (onReply) {
      onReply();
    }
  };

  /**
   * Handle delete click
   */
  private handleDeleteClick = (): void => {
    const { onDelete } = this.props;

    if (onDelete) {
      onDelete();
    }
  };

  /**
   * Render author avatar
   */
  private renderAvatar = (theme: ThemeTokens): React.ReactNode => {
    const { author } = this.props;

    if (!author.avatar) {
      return (
        <div className={createCommentAvatarPlaceholderStyles(theme)}>
          {author.name.charAt(0).toUpperCase()}
        </div>
      );
    }

    return (
      <img
        src={author.avatar}
        alt={author.name}
        className={createCommentAvatarStyles(theme)}
      />
    );
  };

  /**
   * Render comment header
   */
  private renderHeader = (theme: ThemeTokens): React.ReactNode => {
    const { author, timestamp } = this.props;

    return (
      <div className={createCommentHeaderStyles(theme)}>
        <span className={createCommentAuthorStyles(theme)}>{author.name}</span>
        {timestamp && (
          <span className={createCommentTimestampStyles(theme)}>{timestamp}</span>
        )}
      </div>
    );
  };

  /**
   * Render comment content
   */
  private renderCommentContent = (theme: ThemeTokens): React.ReactNode => {
    const { content } = this.props;

    return (
      <div className={createCommentContentStyles(theme)}>
        <p className={createCommentTextStyles(theme)}>{content}</p>
      </div>
    );
  };

  /**
   * Render comment actions
   */
  private renderActions = (theme: ThemeTokens): React.ReactNode => {
    const { showActions, likes, onDelete } = this.props;
    const { isLiked, isReplying } = this.state;

    if (!showActions) return null;

    return (
      <div className={createCommentActionsStyles(theme)}>
        <button
          className={createCommentActionStyles(theme, isLiked, false)}
          onClick={this.handleLikeToggle}
          aria-label={isLiked ? 'Unlike comment' : 'Like comment'}
        >
          {isLiked ? '❤️' : '🤍'} {likes || 0}
        </button>
        <button
          className={createCommentActionStyles(theme, isReplying, false)}
          onClick={this.handleReplyClick}
          aria-label="Reply to comment"
        >
          💬 Reply
        </button>
        {onDelete && (
          <button
            className={createCommentActionStyles(theme, false, true)}
            onClick={this.handleDeleteClick}
            aria-label="Delete comment"
          >
            🗑️
          </button>
        )}
      </div>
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
    const { className, style, isReply } = this.props;
    const theme = this.createTheme();

    return (
      <div
        className={[
          createCommentCardContainerStyles(theme, isReply),
          createCommentCardResponsiveStyles(theme),
          this.getVariantStyles(theme),
          className || ''
        ].join(' ')}
        style={style}
        role="article"
        aria-label="Comment"
      >
        {this.renderAvatar(theme)}
        <div className={createCommentWrapperStyles(theme)}>
          {this.renderHeader(theme)}
          {this.renderCommentContent(theme)}
          {this.renderActions(theme)}
        </div>
      </div>
    );
  }
}

export default CommentCard;
