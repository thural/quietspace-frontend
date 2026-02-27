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
      isEditing: false,
      isDeleting: false,
      isHovered: false,
    };
  }

  /**
   * Handle comment hover
   */
  private handleMouseEnter = (): void => {
    this.setState({ isHovered: true });
  };

  /**
   * Handle comment leave
   */
  private handleMouseLeave = (): void => {
    this.setState({ isHovered: false });
  };

  /**
   * Handle like toggle
   */
  private handleLike = (): void => {
    const { onLike, id } = this.props;
    const { isLiked } = this.state;
    
    if (onLike && id) {
      this.setState({ isLiked: !isLiked });
      onLike(id, !isLiked);
    }
  };

  /**
   * Handle reply toggle
   */
  private handleReply = (): void => {
    const { onReply, id } = this.props;
    
    if (onReply && id) {
      this.setState({ isReplying: !this.state.isReplying });
      onReply(id);
    }
  };

  /**
   * Handle edit toggle
   */
  private handleEdit = (): void => {
    const { onEdit, id } = this.props;
    
    if (onEdit && id) {
      this.setState({ isEditing: !this.state.isEditing });
      onEdit(id);
    }
  };

  /**
   * Handle delete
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
   * Main render method
   */
  protected override renderContent(): React.ReactNode {
    const {
      id,
      author,
      avatar,
      content,
      timestamp,
      likes = 0,
      isReply = false,
      showActions = true,
      variant = 'default',
      theme,
      className
    } = this.props;

    const { isLiked, isReplying, isEditing, isDeleting, isHovered } = this.state;

    return (
      <div
        css={[
          createCommentCardContainerStyles(theme),
          variant === 'compact' ? createCompactVariantStyles(theme) : createDetailedVariantStyles(theme),
          createCommentCardResponsiveStyles(theme)
        ]}
        className={className}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
      >
        <div css={createCommentWrapperStyles(theme, isReply)}>
          <div css={createCommentAvatarPlaceholderStyles(theme)}>
            {avatar ? (
              <img
                css={createCommentAvatarStyles(theme)}
                src={avatar}
                alt={`${author} avatar`}
              />
            ) : (
              <div css={createCommentAvatarPlaceholderStyles(theme)}>
                {author.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          
          <div css={createCommentContentStyles(theme)}>
            <div css={createCommentHeaderStyles(theme)}>
              <span css={createCommentAuthorStyles(theme)}>{author}</span>
              <span css={createCommentTimestampStyles(theme)}>
                {this.formatTimestamp(timestamp)}
              </span>
            </div>
            
            <p css={createCommentTextStyles(theme)}>{content}</p>
            
            {showActions && (
              <div css={createCommentActionsStyles(theme)}>
                <button
                  css={createCommentActionStyles(theme, isLiked)}
                  onClick={this.handleLike}
                  disabled={isDeleting}
                  aria-label={isLiked ? 'Unlike comment' : 'Like comment'}
                >
                  {isLiked ? '❤️' : '🤍'} {likes}
                </button>
                
                <button
                  css={createCommentActionStyles(theme)}
                  onClick={this.handleReply}
                  disabled={isDeleting}
                  aria-label="Reply to comment"
                >
                  💬 Reply
                </button>
                
                {isHovered && !isDeleting && (
                  <>
                    <button
                      css={createCommentActionStyles(theme)}
                      onClick={this.handleEdit}
                      disabled={isDeleting}
                      aria-label="Edit comment"
                    >
                      ✏️ Edit
                    </button>
                    
                    <button
                      css={createCommentActionStyles(theme)}
                      onClick={this.handleDelete}
                      disabled={isDeleting}
                      aria-label="Delete comment"
                    >
                      {isDeleting ? '...' : '🗑️ Delete'}
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
}

export default CommentCard;
