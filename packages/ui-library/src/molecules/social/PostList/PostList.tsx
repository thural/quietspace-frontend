/**
 * Post List Component - Pure UI Component
 * 
 * Pure post list component that renders UI without internal state management.
 * All business logic is handled by PostListContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Post data interface
 */
export interface IPostData {
  /** Post ID */
  id: string;
  /** Post title */
  title: string;
  /** Post content */
  content: string;
  /** Post author */
  author: string;
  /** Creation timestamp */
  createdAt: string;
  /** Like count */
  likes: number;
  /** Comment count */
  comments: number;
  /** Post image */
  image?: string;
}

/**
 * Post List component props interface
 */
export interface IPostListProps {
  /** Array of posts to display */
  posts: IPostData[];
  /** Loading state */
  isLoading?: boolean;
  /** Theme tokens object - required for enterprise consistency */
  theme: ThemeTokens;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Post click handler */
  onPostClick?: (post: IPostData) => void;
  /** Load more handler */
  onLoadMore?: () => void;
  /** Has more posts */
  hasMore?: boolean;
  /** List variant */
  variant?: 'default' | 'compact' | 'grid';
  /** Posts per page */
  postsPerPage?: number;
}

/**
 * Post List Pure Component
 * 
 * Renders a list of posts without internal state management.
 * All business logic is handled by container component.
 */
export class PostList extends PureComponent<IPostListProps> {
  static displayName = 'PostList';

  static defaultProps: Partial<IPostListProps> = {
    isLoading: false,
    variant: 'default',
    hasMore: false,
    postsPerPage: 10
  };

  /**
   * Handle post click
   */
  private handlePostClick = (post: IPostData): void => {
    const { onPostClick } = this.props;
    if (onPostClick) {
      onPostClick(post);
    }
  };

  /**
   * Handle load more
   */
  private handleLoadMore = (): void => {
    const { onLoadMore } = this.props;
    if (onLoadMore) {
      onLoadMore();
    }
  };

  /**
   * Format timestamp
   */
  private formatTimestamp = (timestamp: string): string => {
    const date = new Date(timestamp);
    return date.toLocaleDateString();
  };

  /**
   * Render skeleton loader
   */
  private renderSkeleton = (): ReactNode => {
    const { theme } = this.props;
    
    const skeletonStyles = css`
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.md};
      padding: ${theme.spacing.md};
    `;

    const skeletonItemStyles = css`
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.sm};
      padding: ${theme.spacing.md};
      border: 1px solid ${theme.colors.border.light};
      border-radius: ${theme.radius.md};
      background: ${theme.colors.background.secondary};
    `;

    const skeletonLineStyles = css`
      height: 12px;
      background: ${theme.colors.background.tertiary};
      border-radius: ${theme.radius.sm};
      margin-bottom: ${theme.spacing.xs};
      
      &:last-child {
        width: 60%;
        height: 16px;
      }
    `;

    return (
      <div className={skeletonStyles}>
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className={skeletonItemStyles}>
            <div className={skeletonLineStyles}></div>
            <div className={skeletonLineStyles}></div>
            <div className={skeletonLineStyles}></div>
          </div>
        ))}
      </div>
    );
  };

  /**
   * Render single post
   */
  private renderPost = (post: IPostData): ReactNode => {
    const { theme, onPostClick } = this.props;
    
    const postStyles = css`
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.sm};
      padding: ${theme.spacing.md};
      border: 1px solid ${theme.colors.border.light};
      border-radius: ${theme.radius.md};
      background: ${theme.colors.background.primary};
      transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
      
      &:hover {
        border-color: ${theme.colors.border.medium};
        box-shadow: ${theme.shadows.sm};
      }
    `;

    const postHeaderStyles = css`
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: ${theme.spacing.sm};
    `;

    const postTitleStyles = css`
      font-size: ${theme.typography.fontSize.lg};
      font-weight: ${theme.typography.fontWeight.semibold};
      color: ${theme.colors.text.primary};
      margin: 0;
      cursor: ${onPostClick ? 'pointer' : 'default'};
      
      &:hover {
        color: ${theme.colors.brand[600]};
      }
    `;

    const postTimestampStyles = css`
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.tertiary};
    `;

    const postContentStyles = css`
      color: ${theme.colors.text.secondary};
      font-size: ${theme.typography.fontSize.base};
      line-height: ${theme.typography.lineHeight.relaxed};
      margin-bottom: ${theme.spacing.md};
    `;

    const postFooterStyles = css`
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.tertiary};
    `;

    const postAuthorStyles = css`
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${theme.colors.text.secondary};
    `;

    const postStatsStyles = css`
      color: ${theme.colors.text.tertiary};
    `;

    return (
      <div className={postStyles}>
        <div className={postHeaderStyles}>
          <h3 className={postTitleStyles} onClick={() => this.handlePostClick(post)}>
            {post.title}
          </h3>
          <span className={postTimestampStyles}>
            {this.formatTimestamp(post.createdAt)}
          </span>
        </div>
        
        {post.image && (
          <img
            src={post.image}
            alt={post.title}
            style={{
              width: '100%',
              height: '200px',
              objectFit: 'cover',
              borderRadius: theme.radius.md,
              marginBottom: theme.spacing.md
            }}
          />
        )}
        
        <div className={postContentStyles}>
          <p>{post.content}</p>
        </div>
        
        <div className={postFooterStyles}>
          <span className={postAuthorStyles}>{post.author}</span>
          <span className={postStatsStyles}>
            {post.likes} likes • {post.comments} comments
          </span>
        </div>
      </div>
    );
  };

  /**
   * Main render method
   */
  override render(): ReactNode {
    const {
      posts,
      isLoading = false,
      theme,
      className,
      testId,
      variant = 'default',
      hasMore = false,
      onLoadMore
    } = this.props;

    if (!theme) {
      throw new Error('PostList component requires a theme prop');
    }

    const containerStyles = css`
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.md};
      ${variant === 'grid' ? css`
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: ${theme.spacing.lg};
      ` : ''}
    `;

    const loadingStyles = css`
      display: flex;
      justify-content: center;
      align-items: center;
      padding: ${theme.spacing.xl};
    `;

    const loadMoreStyles = css`
      display: flex;
      justify-content: center;
      margin-top: ${theme.spacing.lg};
    `;

    const loadMoreButtonStyles = css`
      padding: ${theme.spacing.sm} ${theme.spacing.lg};
      background: ${theme.colors.brand[500]};
      color: ${theme.colors.text.inverse};
      border: none;
      border-radius: ${theme.radius.md};
      cursor: pointer;
      font-size: ${theme.typography.fontSize.base};
      font-weight: ${theme.typography.fontWeight.medium};
      transition: background-color ${theme.animation.duration.normal} ${theme.animation.easing.ease};
      
      &:hover {
        background: ${theme.colors.brand[600]};
      }
      
      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    `;

    if (isLoading) {
      return (
        <div className={cx(containerStyles, loadingStyles)} data-testid={testId}>
          {this.renderSkeleton()}
        </div>
      );
    }

    return (
      <div className={cx(containerStyles, className)} data-testid={testId}>
        {posts.map((post) => (
          <div key={post.id}>
            {this.renderPost(post)}
          </div>
        ))}
        
        {hasMore && onLoadMore && (
          <div className={loadMoreStyles}>
            <button className={loadMoreButtonStyles} onClick={this.handleLoadMore}>
              Load More
            </button>
          </div>
        )}
      </div>
    );
  }
}
