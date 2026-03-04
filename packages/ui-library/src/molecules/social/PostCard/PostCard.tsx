/**
 * PostCard Component - Pure UI Component
 * 
 * Pure post card component that renders post content without internal state management.
 * All business logic is handled by PostCardContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Post interface for component
 */
export interface Post {
  id: string;
  content: string;
  authorName?: string;
  createdAt?: string;
  isRepost?: boolean;
  originalPost?: Post;
  likes?: number;
  comments?: number;
  shares?: number;
  isLiked?: boolean;
  isBookmarked?: boolean;
}

/**
 * PostCard component props interface
 */
export interface IPostCardProps {
  /** Post data object containing details of the post */
  post: Post;
  /** Flag to indicate if the card is a base card */
  isBaseCard?: boolean;
  /** Flag to control visibility of the post menu */
  isMenuHidden?: boolean;
  /** Child components to render inside the card */
  children?: ReactNode;
  /** Theme tokens object - required for enterprise consistency */
  theme?: ThemeTokens;
  /** Test ID for testing */
  testId?: string;
  /** Additional CSS classes */
  className?: string;
  /** Click handler for the card */
  onClick?: () => void;
  /** Like handler */
  onLike?: () => void;
  /** Comment handler */
  onComment?: () => void;
  /** Share handler */
  onShare?: () => void;
  /** Bookmark handler */
  onBookmark?: () => void;
  /** Menu handler */
  onMenu?: () => void;
  
  // Container-managed props
  /** Component mounted state from container */
  mounted?: boolean;
  /** Loading state from container */
  isLoading?: boolean;
  /** Error state from container */
  error?: Error | null;
}

/**
 * Pure PostCard Component
 * 
 * Renders post card UI without internal state management.
 * All business logic is handled by PostCardContainer.
 */
class PostCard extends PureComponent<IPostCardProps> {

  static defaultProps: Partial<IPostCardProps> = {
    isBaseCard: false,
    isMenuHidden: false,
    mounted: false,
    isLoading: false,
    testId: 'post-card',
    className: '',
  };

  /**
   * Format timestamp for display
   */
  private formatTimestamp = (dateString?: string): string => {
    if (!dateString) return 'No date';
    
    try {
      const date = new Date(dateString);
      return date.toLocaleString();
    } catch {
      return 'Invalid date';
    }
  };

  /**
   * Render component
   */
  override render(): ReactNode {
    const {
      post,
      isBaseCard = false,
      isMenuHidden = false,
      children,
      theme,
      testId,
      className,
      onClick,
      onLike,
      onComment,
      onShare,
      onBookmark,
      onMenu,
      mounted = false,
      isLoading = false,
      error = null,
      ...restProps
    } = this.props;

    if (!theme) {
      throw new Error('PostCard component requires a theme prop');
    }

    if (!mounted) {
      return (
        <div className={cx('post-card-loading', className)} data-testid={testId}>
          <div className="loading-placeholder">Loading post...</div>
        </div>
      );
    }

    if (isLoading) {
      return (
        <div className={cx('post-card-loading', className)} data-testid={testId}>
          <div className="loading-spinner">⏳</div>
        </div>
      );
    }

    if (error || !post) {
      return (
        <div className={cx('post-card-error', className)} data-testid={testId}>
          <div className="error-message">
            {error ? error.message : 'Post data is missing'}
          </div>
        </div>
      );
    }

    const postData = post.isRepost && post.originalPost ? post.originalPost : post;
    const isRepost = post.isRepost && !!post.originalPost;

    return (
      <div
        className={cx(
          'post-card',
          {
            'post-card--base': isBaseCard,
            'post-card--repost': isRepost
          },
          className
        )}
        data-testid={testId}
        onClick={onClick}
        {...restProps}
      >
        {/* Repost indicator */}
        {isRepost && (
          <div className="post-repost-indicator">
            <span className="repost-icon">🔄</span>
            <span className="repost-text">Reposted by {post.authorName}</span>
          </div>
        )}

        {/* Post Header */}
        <div className="post-header">
          <div className="post-author-info">
            <div className="author-name">
              {postData.authorName || 'Unknown Author'}
            </div>
            <div className="post-timestamp">
              {this.formatTimestamp(postData.createdAt)}
            </div>
          </div>
          
          {!isMenuHidden && (
            <div className="post-menu">
              <button
                type="button"
                className="menu-button"
                onClick={(e) => {
                  e.stopPropagation();
                  onMenu?.();
                }}
                aria-label="Post options"
              >
                ⋯
              </button>
            </div>
          )}
        </div>

        {/* Post Content */}
        <div className="post-content">
          <div className="post-text">
            {postData.content || 'No content'}
          </div>
        </div>

        {/* Post Actions */}
        <div className="post-actions">
          <button
            type="button"
            className={cx('action-button', 'like-button', {
              'liked': post.isLiked
            })}
            onClick={(e) => {
              e.stopPropagation();
              onLike?.();
            }}
            aria-label={post.isLiked ? 'Unlike post' : 'Like post'}
          >
            <span className="action-icon">❤️</span>
            <span className="action-count">{post.likes || 0}</span>
          </button>

          <button
            type="button"
            className="action-button comment-button"
            onClick={(e) => {
              e.stopPropagation();
              onComment?.();
            }}
            aria-label="Comment on post"
          >
            <span className="action-icon">💬</span>
            <span className="action-count">{post.comments || 0}</span>
          </button>

          <button
            type="button"
            className="action-button share-button"
            onClick={(e) => {
              e.stopPropagation();
              onShare?.();
            }}
            aria-label="Share post"
          >
            <span className="action-icon">🔄</span>
            <span className="action-count">{post.shares || 0}</span>
          </button>

          <button
            type="button"
            className={cx('action-button', 'bookmark-button', {
              'bookmarked': post.isBookmarked
            })}
            onClick={(e) => {
              e.stopPropagation();
              onBookmark?.();
            }}
            aria-label={post.isBookmarked ? 'Remove bookmark' : 'Bookmark post'}
          >
            <span className="action-icon">
              {post.isBookmarked ? '🔖' : '📕'}
            </span>
          </button>
        </div>

        {/* Children */}
        {children && (
          <div className="post-children">
            {children}
          </div>
        )}
      </div>
    );
  }
}

export default PostCard;
