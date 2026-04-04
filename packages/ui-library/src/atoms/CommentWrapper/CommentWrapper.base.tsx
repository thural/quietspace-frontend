/** @jsx jsx */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

import { BaseClassComponent } from '../../../shared/base/BaseClassComponent';
import type { IBaseCommentWrapperProps } from './interfaces/ICommentWrapper.base';
import { Avatar } from '../Avatar';
import { Text } from '../Text';

/**
 * Base CommentWrapper Component
 * 
 * Revolutionary atomic comment wrapper component with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */
export class BaseCommentWrapper extends BaseClassComponent<IBaseCommentWrapperProps> {
  protected getInitialState(): Partial<{}> {
    return {};
  }

  protected renderContent(): ReactNode {
    const { 
      comment, 
      variant = 'default', 
      size = 'md',
      showAvatar = true,
      showTimestamp = true,
      showLikeButton = true,
      showReplyButton = true,
      showEditControls = false,
      hasError = false,
      errorMessage,
      className,
      testId,
      theme 
    } = this.props;

    if (hasError) {
      return this.renderError(errorMessage || 'An error occurred');
    }

    return (
      <div
        className={css`
          display: flex;
          flex-direction: column;
          gap: ${this.getSpacing(variant, size)};
          padding: ${this.getPadding(variant, size)};
          background: ${theme.colors.background.primary};
          border-radius: ${theme.radius.md};
          border: 1px solid ${theme.colors.border.light};
          transition: all 0.2s ease;
          
          ${className || ''}
        `}
        data-testid={testId}
        data-component="BaseCommentWrapper"
      >
        {/* Header: Avatar + Author + Timestamp */}
        <div className={css`
          display: flex;
          align-items: flex-start;
          gap: ${theme.spacing.md};
        `}>
          {showAvatar && this.renderAvatar(comment.author)}
          
          <div className={css`
            display: flex;
            flex-direction: column;
            flex: 1;
            min-width: 0;
          `}>
            {/* Author name */}
            <Text
              variant={this.getAuthorVariant(variant)}
              className={css`
                margin: 0;
                color: ${theme.colors.text.primary};
                font-weight: ${theme.typography.fontWeight.semibold};
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
              `}
            >
              {comment.author.name}
            </Text>
            
            {/* Timestamp */}
            {showTimestamp && (
              <Text
                variant="caption"
                className={css`
                  margin: ${theme.spacing.xs} 0 0 0;
                  color: ${theme.colors.text.secondary};
                  font-size: ${theme.typography.fontSize.xs};
                `}
              >
                {this.formatTimestamp(comment.createdAt)}
              </Text>
            )}
          </div>
        </div>

        {/* Content */}
        <div className={css`
          margin-left: ${showAvatar ? `calc(${this.getAvatarSize(size)} + ${theme.spacing.md})` : '0'};
        `}>
          <Text
            variant="body"
            className={css`
              margin: 0;
              color: ${theme.colors.text.primary};
              line-height: ${theme.typography.lineHeight.relaxed};
              white-space: pre-wrap;
              word-break: break-word;
            `}
          >
            {comment.content}
          </Text>
        </div>

        {/* Actions */}
        {(showLikeButton || showReplyButton || showEditControls) && (
          <div className={css`
            display: flex;
            align-items: center;
            gap: ${theme.spacing.sm};
            margin-left: ${showAvatar ? `calc(${this.getAvatarSize(size)} + ${theme.spacing.md})` : '0'};
            margin-top: ${theme.spacing.sm};
          `}>
            {showLikeButton && this.renderLikeButton(comment)}
            {showReplyButton && this.renderReplyButton(comment)}
            {showEditControls && this.renderEditControls(comment)}
          </div>
        )}
      </div>
    );
  }

  /**
   * Render avatar component
   */
  private renderAvatar = (author: IBaseCommentWrapperProps['comment']['author']): ReactNode => {
    return (
      <Avatar
        src={author.avatar}
        fallback={author.avatarFallback || author.name.charAt(0).toUpperCase()}
        size={this.getAvatarSize('md')}
        shape="circle"
        className={css`
          flex-shrink: 0;
        `}
      />
    );
  };

  /**
   * Render like button
   */
  private renderLikeButton = (comment: IBaseCommentWrapperProps['comment']): ReactNode => {
    const { theme } = this.props;
    const isActive = comment.isLiked || false;
    const count = comment.likeCount || 0;

    return (
      <button
        className={css`
          display: flex;
          align-items: center;
          justify-content: center;
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          border: none;
          border-radius: ${theme.radius.sm};
          background: ${isActive ? theme.colors.brand[100] : 'transparent'};
          color: ${isActive ? theme.colors.brand[600] : theme.colors.text.secondary};
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: ${theme.typography.fontSize.sm};
          
          &:hover {
            background: ${isActive ? theme.colors.brand[200] : theme.colors.background.secondary};
          }
          
          &:focus-visible {
            outline: 2px solid ${theme.colors.brand[500]};
            outline-offset: 2px;
          }
        `}
        data-testid="like-button"
        aria-label={`Like comment (${count} likes)`}
      >
        <span className={css`
          margin-right: ${count > 0 ? theme.spacing.xs : '0'};
        `}>
          {isActive ? '❤️' : '🤍'}
        </span>
        {count > 0 && count}
      </button>
    );
  };

  /**
   * Render reply button
   */
  private renderReplyButton = (comment: IBaseCommentWrapperProps['comment']): ReactNode => {
    const { theme } = this.props;
    const count = comment.replyCount || 0;

    return (
      <button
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
        data-testid="reply-button"
        aria-label={`Reply to comment (${count} replies)`}
      >
        <span className={css`
          margin-right: ${count > 0 ? theme.spacing.xs : '0'};
        `}>
          💬
        </span>
        {count > 0 && count}
      </button>
    );
  };

  /**
   * Render edit controls
   */
  private renderEditControls = (comment: IBaseCommentWrapperProps['comment']): ReactNode => {
    const { theme } = this.props;
    const isOwner = comment.author.isOwner || false;

    if (!isOwner) return null;

    return (
      <div className={css`
        display: flex;
        align-items: center;
        gap: ${theme.spacing.xs};
      `}>
        <button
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
          data-testid="edit-button"
          aria-label="Edit comment"
        >
          ✏️
        </button>
        
        <button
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
          aria-label="Delete comment"
        >
          🗑️
        </button>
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
          min-height: 100px;
          background: ${theme.colors.semantic.error}20;
          color: ${theme.colors.semantic.error};
          border-radius: ${theme.radius.md};
          padding: ${theme.spacing.lg};
          border: 1px solid ${theme.colors.semantic.error}40;
        `}
        data-testid="comment-error"
      >
        <div className={css`
          text-align: center;
        `}>
          <h3 className={css`
            font-size: ${theme.typography.fontSize.lg};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${theme.colors.semantic.error};
            margin: 0 0 ${theme.spacing.sm} 0;
          `}>🚨 Comment Error</h3>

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
   * Helper methods
   */
  private getAvatarSize = (size: string): string => {
    const { theme } = this.props;
    const sizeMap = {
      xs: theme.spacing.xl,
      sm: '32px',
      md: '40px',
      lg: '48px',
      xl: '56px'
    };
    return sizeMap[size as keyof typeof sizeMap] || sizeMap.md;
  };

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
      compact: sizeMap[size as keyof typeof sizeMap],
      default: sizeMap[size as keyof typeof sizeMap],
      detailed: theme.spacing.xl
    };

    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  private getAuthorVariant = (variant: string): string => {
    const variantMap = {
      compact: 'caption',
      default: 'h6',
      detailed: 'h6'
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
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

export default BaseCommentWrapper;
