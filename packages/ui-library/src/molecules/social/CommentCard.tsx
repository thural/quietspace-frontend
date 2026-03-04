/**
 * Comment Card Component - Pure UI Component
 * 
 * Pure comment card component that renders UI without internal state management.
 * All business logic is handled by CommentCardContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Comment author interface
 */
export interface ICommentAuthor {
  /** Author ID */
  id: string;
  /** Author name */
  name: string;
  /** Author avatar */
  avatar?: string;
  /** Author username */
  username?: string;
}

/**
 * Comment data interface
 */
export interface ICommentData {
  /** Comment ID */
  id: string;
  /** Comment content */
  content: string;
  /** Comment author */
  author: ICommentAuthor;
  /** Creation timestamp */
  createdAt: string;
  /** Like count */
  likes: number;
  /** Reply count */
  replies: number;
  /** Is liked by current user */
  isLiked: boolean;
  /** Is edited */
  isEdited: boolean;
  /** Parent comment ID (for replies) */
  parentId?: string;
}

/**
 * Comment Card component props interface
 */
export interface ICommentCardProps {
  /** Comment data */
  comment: ICommentData;
  /** Theme tokens object - required for enterprise consistency */
  theme: ThemeTokens;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Is reply */
  isReply?: boolean;
  /** Show actions */
  showActions?: boolean;
  /** Card variant */
  variant?: 'default' | 'compact' | 'detailed';
  /** Like handler */
  onLike?: (commentId: string, isLiked: boolean) => void;
  /** Reply handler */
  onReply?: (commentId: string) => void;
  /** Edit handler */
  onEdit?: (commentId: string) => void;
  /** Delete handler */
  onDelete?: (commentId: string) => Promise<void>;
  /** Is hovered state */
  isHovered?: boolean;
  /** Is deleting state */
  isDeleting?: boolean;
  /** Is replying state */
  isReplying?: boolean;
  /** Is editing state */
  isEditing?: boolean;
}

/**
 * Comment Card Pure Component
 * 
 * Renders a comment card without internal state management.
 * All business logic is handled by container component.
 */
export class CommentCard extends PureComponent<ICommentCardProps> {
  static displayName = 'CommentCard';

  static defaultProps: Partial<ICommentCardProps> = {
    isReply: false,
    showActions: true,
    variant: 'default',
    isHovered: false,
    isDeleting: false,
    isReplying: false,
    isEditing: false
  };

  /**
   * Handle like toggle
   */
  private handleLike = (): void => {
    const { comment, onLike } = this.props;
    if (onLike) {
      onLike(comment.id, !comment.isLiked);
    }
  };

  /**
   * Handle reply
   */
  private handleReply = (): void => {
    const { comment, onReply } = this.props;
    if (onReply) {
      onReply(comment.id);
    }
  };

  /**
   * Handle edit
   */
  private handleEdit = (): void => {
    const { comment, onEdit } = this.props;
    if (onEdit) {
      onEdit(comment.id);
    }
  };

  /**
   * Handle delete
   */
  private handleDelete = (): void => {
    const { comment, onDelete } = this.props;
    if (onDelete) {
      onDelete(comment.id);
    }
  };

  /**
   * Format timestamp
   */
  private formatTimestamp = (timestamp: string): string => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  /**
   * Render compact variant
   */
  private renderCompact = (): ReactNode => {
    const { comment, theme } = this.props;
    
    const compactStyles = css`
      display: flex;
      align-items: flex-start;
      gap: ${theme.spacing.sm};
      padding: ${theme.spacing.sm};
      border-radius: ${theme.radius.md};
      background: ${theme.colors.background.primary};
      transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    `;

    const avatarStyles = css`
      width: 24px;
      height: 24px;
      border-radius: 50%;
      object-fit: cover;
      border: 1px solid ${theme.colors.border.light};
    `;

    const contentStyles = css`
      flex: 1;
      min-width: 0;
    `;

    const authorStyles = css`
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${theme.colors.text.primary};
      font-size: ${theme.typography.fontSize.sm};
      margin: 0 0 ${theme.spacing.xs} 0;
    `;

    const textStyles = css`
      color: ${theme.colors.text.secondary};
      font-size: ${theme.typography.fontSize.sm};
      line-height: ${theme.typography.lineHeight.normal};
      margin: 0;
    `;

    const metaStyles = css`
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.tertiary};
      margin-top: ${theme.spacing.xs};
    `;

    return (
      <div className={compactStyles}>
        {comment.author.avatar ? (
          <img
            className={avatarStyles}
            src={comment.author.avatar}
            alt={comment.author.name}
          />
        ) : (
          <div className={avatarStyles} style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: theme.colors.brand[500],
            color: theme.colors.text.inverse,
            fontSize: theme.typography.fontSize.xs
          }}>
            {comment.author.name.charAt(0).toUpperCase()}
          </div>
        )}
        
        <div className={contentStyles}>
          <div className={authorStyles}>{comment.author.name}</div>
          <p className={textStyles}>{comment.content}</p>
          <div className={metaStyles}>
            <span>{this.formatTimestamp(comment.createdAt)}</span>
            <span>• {comment.likes} likes</span>
          </div>
        </div>
      </div>
    );
  };

  /**
   * Render default variant
   */
  private renderDefault = (): ReactNode => {
    const {
      comment,
      theme,
      isReply = false,
      showActions = true,
      isHovered = false,
      isDeleting = false,
      isReplying = false,
      isEditing = false
    } = this.props;
    
    const cardStyles = css`
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.md};
      padding: ${theme.spacing.md};
      border: 1px solid ${theme.colors.border.light};
      border-radius: ${theme.radius.lg};
      background: ${theme.colors.background.primary};
      transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
      ${isReply ? css`
        margin-left: ${theme.spacing.xl};
        border-left: 3px solid ${theme.colors.brand[500]};
      ` : ''}
      
      &:hover {
        border-color: ${theme.colors.border.medium};
        box-shadow: ${theme.shadows.sm};
      }
    `;

    const headerStyles = css`
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};
      margin-bottom: ${theme.spacing.sm};
    `;

    const avatarStyles = css`
      width: 32px;
      height: 32px;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid ${theme.colors.border.light};
    `;

    const authorInfoStyles = css`
      flex: 1;
    `;

    const authorNameStyles = css`
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${theme.colors.text.primary};
      font-size: ${theme.typography.fontSize.base};
      margin: 0;
    `;

    const timestampStyles = css`
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.tertiary};
    `;

    const contentStyles = css`
      color: ${theme.colors.text.primary};
      font-size: ${theme.typography.fontSize.base};
      line-height: ${theme.typography.lineHeight.relaxed};
      margin-bottom: ${theme.spacing.md};
    `;

    const actionsStyles = css`
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};
      font-size: ${theme.typography.fontSize.sm};
    `;

    const actionButtonStyles = css`
      background: none;
      border: none;
      color: ${theme.colors.text.tertiary};
      cursor: pointer;
      padding: ${theme.spacing.xs};
      border-radius: ${theme.radius.sm};
      transition: color ${theme.animation.duration.normal} ${theme.animation.easing.ease};
      
      &:hover {
        color: ${theme.colors.brand[600]};
        background: ${theme.colors.background.tertiary};
      }
      
      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    `;

    const likedButtonStyles = css`
      color: ${comment.isLiked ? theme.colors.brand[600] : theme.colors.text.tertiary};
    `;

    return (
      <div className={cardStyles}>
        <div className={headerStyles}>
          {comment.author.avatar ? (
            <img
              className={avatarStyles}
              src={comment.author.avatar}
              alt={comment.author.name}
            />
          ) : (
            <div className={avatarStyles} style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: theme.colors.brand[500],
              color: theme.colors.text.inverse,
              fontSize: theme.typography.fontSize.sm
            }}>
              {comment.author.name.charAt(0).toUpperCase()}
            </div>
          )}
          
          <div className={authorInfoStyles}>
            <h4 className={authorNameStyles}>{comment.author.name}</h4>
            <span className={timestampStyles}>
              {this.formatTimestamp(comment.createdAt)}
              {comment.isEdited && ' (edited)'}
            </span>
          </div>
        </div>
        
        <div className={contentStyles}>
          <p>{comment.content}</p>
        </div>
        
        {showActions && (
          <div className={actionsStyles}>
            <button
              className={cx(actionButtonStyles, likedButtonStyles)}
              onClick={this.handleLike}
              disabled={isDeleting}
              aria-label={comment.isLiked ? 'Unlike comment' : 'Like comment'}
            >
              {comment.isLiked ? '❤️' : '🤍'} {comment.likes}
            </button>
            
            <button
              className={actionButtonStyles}
              onClick={this.handleReply}
              disabled={isDeleting || isReplying}
              aria-label="Reply to comment"
            >
              💬 Reply
            </button>
            
            {isHovered && !isDeleting && (
              <>
                <button
                  className={actionButtonStyles}
                  onClick={this.handleEdit}
                  disabled={isEditing}
                  aria-label="Edit comment"
                >
                  ✏️ Edit
                </button>
                
                <button
                  className={actionButtonStyles}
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
    );
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const {
      comment,
      theme,
      className,
      testId,
      variant = 'default'
    } = this.props;

    if (!theme) {
      throw new Error('CommentCard component requires a theme prop');
    }

    const containerStyles = css`
      margin-bottom: ${theme.spacing.md};
    `;

    switch (variant) {
      case 'compact':
        return this.renderCompact();
      case 'detailed':
        return this.renderDefault(); // Detailed uses same as default for now
      default:
        return (
          <div className={cx(containerStyles, className)} data-testid={testId}>
            {this.renderDefault()}
          </div>
        );
    }
  }
}
