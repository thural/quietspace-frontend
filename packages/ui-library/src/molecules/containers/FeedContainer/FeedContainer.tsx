/** @jsx jsx */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

import type { IFeedItem, IFeedContainerProps } from './interfaces/IFeedContainer';

/**
 * FeedContainer component state
 */
interface IFeedContainerState {
  isRefreshing: boolean;
  isLoadingMore: boolean;
  scrollPosition: number;
  selectedPostId?: string;
}

/**
 * Unified FeedContainer Component
 * 
 * Revolutionary atomic feed container component with all capabilities
 * for maximum flexibility and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */
export class FeedContainer extends PureComponent<IFeedContainerProps, IFeedContainerState> {
  // State for feed management
  public state = {
    isRefreshing: false,
    isLoadingMore: false,
    scrollPosition: 0,
    selectedPostId: undefined
  };

  public override render(): ReactNode {
    const { 
      feedData, 
      layout = 'default', 
      size = 'md',
      showHeader = true,
      title = 'Feed',
      showCreateButton = true,
      showRefreshButton = true,
      enableInfiniteScroll = false,
      maxPosts,
      showPostActions = true,
      showTimestamps = true,
      showAuthorAvatars = true,
      showPostImages = true,
      showEmptyState = true,
      emptyStateMessage = 'No posts yet. Be the first to share something!',
      showLoadingState = true,
      loadingMessage = 'Loading feed...',
      showErrorState = true,
      errorMessage,
      onCreatePost,
      onRefresh,
      onLoadMore,
      onPostSelect,
      onPostLike,
      onPostComment,
      onPostShare,
      onPostBookmark,
      onScroll,
      className,
      testId,
      theme 
    } = this.props;

    const posts = feedData?.posts || [];
    const hasMore = feedData?.hasMore !== false;
    const isLoading = this.props.isLoading || false;
    const hasError = this.props.hasError && errorMessage;

    return (
      <div
        className={css`
          display: flex;
          flex-direction: column;
          gap: ${this.getSpacing(size)};
          padding: ${this.getPadding(size)};
          background: ${theme.colors.backgroundPrimary};
          border-radius: ${theme.radiusLg};
          overflow: hidden;
          position: relative;
          max-width: ${this.getMaxWidth(layout)};
          margin: 0 auto;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          
          ${className || ''}
        `}
        data-testid={testId}
        data-component="FeedContainer"
        data-layout={layout}
        data-post-count={posts.length}
        onKeyDown={this.handleKeyDown}
        onScroll={enableInfiniteScroll ? this.handleScroll : onScroll}
      >
        {/* Header Section */}
        {showHeader && this.renderHeader(title, showCreateButton, showRefreshButton, onCreatePost, onRefresh)}

        {/* Refresh Indicator */}
        {this.state.isRefreshing && this.renderRefreshIndicator()}

        {/* Loading State */}
        {isLoading && showLoadingState && this.renderLoadingState(loadingMessage)}

        {/* Error State */}
        {hasError && showErrorState && this.renderErrorState(errorMessage || 'Failed to load feed')}

        {/* Posts List */}
        {!isLoading && !hasError && this.renderPostsList(
          posts, 
          size, 
          showPostActions, 
          showTimestamps, 
          showAuthorAvatars, 
          showPostImages,
          maxPosts,
          onPostSelect,
          onPostLike,
          onPostComment,
          onPostShare,
          onPostBookmark
        )}

        {/* Empty State */}
        {!isLoading && !hasError && posts.length === 0 && showEmptyState && this.renderEmptyState(emptyStateMessage, onCreatePost)}

        {/* Load More */}
        {!isLoading && !hasError && hasMore && onLoadMore && this.renderLoadMore(onLoadMore)}
      </div>
    );
  }

  /**
   * Render header section
   */
  private renderHeader = (
    title: string,
    showCreateButton: boolean,
    showRefreshButton: boolean,
    onCreatePost?: () => void,
    onRefresh?: () => void
  ): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: ${theme.spacingMd} ${theme.spacingLg};
        background: ${theme.colors.backgroundSecondary};
        border-bottom: 1px solid ${theme.colors.borderLight};
      `}>
        <h2 className={css`
          font-size: ${theme.typography.fontSizeXl};
          font-weight: ${theme.typography.fontWeightSemibold};
          color: ${theme.colors.textPrimary};
          margin: 0;
        `}>
          {title}
        </h2>
        
        <div className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacingSm};
        `}>
          {showCreateButton && (
            <button
              onClick={onCreatePost}
              className={css`
                display: flex;
                align-items: center;
                justify-content: center;
                padding: ${theme.spacingSm} ${theme.spacingMd};
                background: ${theme.colors.brand500};
                color: ${theme.colors.textInverse};
                border: none;
                border-radius: ${theme.radiusMd};
                font-size: ${theme.typography.fontSizeBase};
                font-weight: ${theme.typography.fontWeightMedium};
                cursor: pointer;
                transition: all 0.2s ease;
                
                &:hover {
                  background: ${theme.colors.brand600};
                }
                
                &:focus-visible {
                  outline: 2px solid ${theme.colors.brand500};
                  outline-offset: 2px;
                }
              `}
              data-testid="create-post-button"
              aria-label="Create new post"
            >
              ✏️ Create Post
            </button>
          )}
          
          {showRefreshButton && (
            <button
              onClick={() => this.handleRefresh(onRefresh)}
              disabled={this.state.isRefreshing}
              className={css`
                display: flex;
                align-items: center;
                justify-content: center;
                padding: ${theme.spacingSm} ${theme.spacingMd};
                background: ${this.state.isRefreshing ? theme.colors.backgroundTertiary : theme.colors.backgroundSecondary};
                color: ${this.state.isRefreshing ? theme.colors.textMuted : theme.colors.textPrimary};
                border: 1px solid ${theme.colors.borderMedium};
                border-radius: ${theme.radiusMd};
                font-size: ${theme.typography.fontSizeBase};
                font-weight: ${theme.typography.fontWeightMedium};
                cursor: ${this.state.isRefreshing ? 'not-allowed' : 'pointer'};
                display: flex;
                align-items: center;
                gap: ${theme.spacingXs};
                
                &:hover:not(:disabled) {
                  background: ${theme.colors.backgroundTertiary};
                }
                
                &:focus-visible {
                  outline: 2px solid ${theme.colors.brand500};
                  outline-offset: 2px;
                }
              `}
              data-testid="refresh-button"
              aria-label="Refresh feed"
            >
              {this.state.isRefreshing ? (
                <>
                  <div className={css`
                    width: 16px;
                    height: 16px;
                    border: 2px solid ${theme.colors.brand500};
                    border-top: 2px solid transparent;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                  `} />
                  <span>Refreshing...</span>
                </>
              ) : (
                <>
                  🔄
                  <span>Refresh</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    );
  };

  /**
   * Render refresh indicator
   */
  private renderRefreshIndicator = (): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        position: absolute;
        top: ${theme.spacingMd};
        right: ${theme.spacingMd};
        display: flex;
        align-items: center;
        gap: ${theme.spacingXs};
        padding: ${theme.spacingXs} ${theme.spacingSm};
        background: ${theme.colors.backgroundPrimary};
        border: 1px solid ${theme.colors.borderMedium};
        border-radius: ${theme.radiusSm};
        font-size: ${theme.typography.fontSizeSm};
        color: ${theme.colors.textSecondary};
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      `}>
        <div className={css`
          width: 16px;
          height: 16px;
          border: 2px solid ${theme.colors.brand500};
          border-top: 2px solid transparent;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        `} />
        <span>Refreshing...</span>
      </div>
    );
  };

  /**
   * Render loading state
   */
  private renderLoadingState = (message: string): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: ${theme.spacing2xl};
        min-height: 200px;
      `}>
        <div className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacingSm};
          margin-bottom: ${theme.spacingMd};
        `}>
          <div className={css`
            width: 40px;
            height: 40px;
            border: 4px solid ${theme.colors.borderLight};
            border-top: 4px solid ${theme.colors.brand500};
            border-radius: 50%;
            animation: spin 1s linear infinite;
          `} />
          <span className={css`
            font-size: ${theme.typography.fontSizeLg};
            color: ${theme.colors.textSecondary};
          `}>
            {message}
          </span>
        </div>
      </div>
    );
  };

  /**
   * Render error state
   */
  private renderErrorState = (message: string): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: ${theme.spacing2xl};
        background: ${theme.colors.semanticError}20;
        color: ${theme.colors.semanticError};
        border: 1px solid ${theme.colors.semanticError}40;
        border-radius: ${theme.radiusLg};
        margin: ${theme.spacingLg};
      `}>
        <div className={css`
          font-size: ${theme.typography.fontSizeXl};
          font-weight: ${theme.typography.fontWeightSemibold};
          margin-bottom: ${theme.spacingSm};
        `}>
          🚨 Feed Error
        </div>
        <p className={css`
          font-size: ${theme.typography.fontSizeBase};
          text-align: center;
          margin-bottom: ${theme.spacingMd};
          line-height: ${theme.typography.lineHeightRelaxed};
        `}>
          {message}
        </p>
        <button
          onClick={() => this.handleRefresh(this.props.onRefresh)}
          className={css`
            padding: ${theme.spacingSm} ${theme.spacingMd};
            background: ${theme.colors.semanticError};
            color: ${theme.colors.textInverse};
            border: none;
            border-radius: ${theme.radiusSm};
            font-size: ${theme.typography.fontSizeBase};
            font-weight: ${theme.typography.fontWeightMedium};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
              background: ${theme.colors.semanticErrorHover};
            }
          `}
        >
          🔄 Try Again
        </button>
      </div>
    );
  };

  /**
   * Render posts list
   */
  private renderPostsList = (
    posts: IFeedItem[],
    size: string,
    showPostActions: boolean,
    showTimestamps: boolean,
    showAuthorAvatars: boolean,
    showPostImages: boolean,
    maxPosts?: number,
    onPostSelect?: (postId: string) => void,
    onPostLike?: (postId: string, isLiked: boolean) => void,
    onPostComment?: (postId: string) => void,
    onPostShare?: (postId: string) => void,
    onPostBookmark?: (postId: string, isBookmarked: boolean) => void
  ): ReactNode => {
    const { theme } = this.props;
    const displayPosts = maxPosts ? posts.slice(0, maxPosts) : posts;

    if (displayPosts.length === 0) return this.renderEmptyState('No posts yet. Be the first to share something!', this.props.onCreatePost);

    return (
      <div className={css`
        padding: 0 ${theme.spacingLg};
      `}>
        {displayPosts.map((post, index) => (
          <div
            key={post.id}
            className={css`
              background: ${theme.colors.backgroundPrimary};
              border: 1px solid ${theme.colors.borderLight};
              border-radius: ${theme.radiusLg};
              padding: ${theme.spacingLg};
              margin-bottom: ${theme.spacingLg};
              box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
              transition: all 0.2s ease;
              
              &:hover {
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.15);
                transform: translateY(-2px);
              }
            `}
            data-testid={`post-${post.id}`}
            onClick={() => onPostSelect?.(post.id)}
          >
            {this.renderPostContent(post, size, showTimestamps, showAuthorAvatars, showPostImages)}
            
            {showPostActions && this.renderPostActions(
              post, 
              onPostLike, 
              onPostComment, 
              onPostShare, 
              onPostBookmark
            )}
          </div>
        ))}
      </div>
    );
  };

  /**
   * Render post content
   */
  private renderPostContent = (
    post: IFeedItem,
    size: string,
    showTimestamps: boolean,
    showAuthorAvatars: boolean,
    showPostImages: boolean
  ): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        display: flex;
        align-items: flex-start;
        gap: ${theme.spacingMd};
        margin-bottom: ${theme.spacingMd};
      `}>
        {showAuthorAvatars && this.renderAuthorAvatar(post.author)}
        
        <div className={css`
          flex: 1;
          min-width: 0;
        `}>
          <div className={css`
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: ${theme.spacingSm};
          `}>
            <div className={css`
              display: flex;
              align-items: center;
              gap: ${theme.spacingXs};
            `}>
              <span className={css`
                font-weight: ${theme.typography.fontWeightSemibold};
                color: ${theme.colors.textPrimary};
                font-size: ${this.getAuthorNameFontSize(size)};
              `}>
                {post.author?.name || 'Unknown User'}
              </span>
              
              {showTimestamps && post.createdAt && (
                <span className={css`
                  color: ${theme.colors.textSecondary};
                  font-size: ${theme.typography.fontSizeSm};
                `}>
                  {this.formatTimestamp(post.createdAt)}
                </span>
              )}
            </div>
          </div>
          
          {post.content && (
            <div className={css`
              font-size: ${this.getContentFontSize(size)};
              line-height: ${theme.typography.lineHeightRelaxed};
              color: ${theme.colors.textPrimary};
              margin-bottom: ${theme.spacingMd};
              white-space: pre-wrap;
              word-break: break-word;
            `}>
              {post.content}
            </div>
          )}
          
          {showPostImages && post.image && this.renderPostImage(post.image)}
        </div>
      </div>
    );
  };

  /**
   * Render author avatar
   */
  private renderAuthorAvatar = (author?: IFeedItem['author']): ReactNode => {
    const { theme } = this.props;

    if (!author) return null;

    return (
      <div className={css`
        width: ${this.getAvatarSize('md')};
        height: ${this.getAvatarSize('md')};
        background: ${author.avatar ? 'none' : theme.colors.brand500};
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: ${theme.typography.fontWeightMedium};
        font-size: ${theme.typography.fontSizeBase};
        flex-shrink: 0;
        overflow: hidden;
        
        ${author.avatar ? `
          background-image: url(${author.avatar});
          background-size: cover;
          background-position: center;
        ` : ''}
      `}>
        {!author.avatar && (author.name?.charAt(0).toUpperCase() || 'U')}
      </div>
    );
  };

  /**
   * Render post image
   */
  private renderPostImage = (image: string): ReactNode => {
    const { theme } = this.props;

    return (
      <img
        src={image}
        alt="Post image"
        className={css`
          width: 100%;
          border-radius: ${theme.radiusMd};
          max-height: 300px;
          object-fit: cover;
          margin-bottom: ${theme.spacingMd};
        `}
      />
    );
  };

  /**
   * Render post actions
   */
  private renderPostActions = (
    post: IFeedItem,
    onPostLike?: (postId: string, isLiked: boolean) => void,
    onPostComment?: (postId: string) => void,
    onPostShare?: (postId: string) => void,
    onPostBookmark?: (postId: string, isBookmarked: boolean) => void
  ): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-top: ${theme.spacingMd};
        border-top: 1px solid ${theme.colors.borderLight};
      `}>
        <div className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacingMd};
        `}>
          <button
            onClick={() => onPostLike?.(post.id, !post.isLiked)}
            className={css`
              display: flex;
              align-items: center;
              gap: ${theme.spacingXs};
              background: none;
              border: none;
              color: ${post.isLiked ? theme.colors.brand500 : theme.colors.textSecondary};
              font-size: ${theme.typography.fontSizeSm};
              cursor: pointer;
              transition: color 0.2s ease;
              
              &:hover {
                color: ${theme.colors.brand500};
              }
            `}
            data-testid={`like-button-${post.id}`}
            aria-label={post.isLiked ? 'Unlike post' : 'Like post'}
          >
            {post.isLiked ? '❤️' : '🤍'}
            <span>{post.likes || 0}</span>
          </button>
          
          <button
            onClick={() => onPostComment?.(post.id)}
            className={css`
              display: flex;
              align-items: center;
              gap: ${theme.spacingXs};
              background: none;
              border: none;
              color: ${theme.colors.textSecondary};
              font-size: ${theme.typography.fontSizeSm};
              cursor: pointer;
              transition: color 0.2s ease;
              
              &:hover {
                color: ${theme.colors.brand500};
              }
            `}
            data-testid={`comment-button-${post.id}`}
            aria-label="Comment on post"
          >
            💬
            <span>{post.comments || 0}</span>
          </button>
          
          <button
            onClick={() => onPostShare?.(post.id)}
            className={css`
              display: flex;
              align-items: center;
              gap: ${theme.spacingXs};
              background: none;
              border: none;
              color: ${theme.colors.textSecondary};
              font-size: ${theme.typography.fontSizeSm};
              cursor: pointer;
              transition: color 0.2s ease;
              
              &:hover {
                color: ${theme.colors.brand500};
              }
            `}
            data-testid={`share-button-${post.id}`}
            aria-label="Share post"
          >
            🔄 Share
          </button>
        </div>
        
        <button
          onClick={() => onPostBookmark?.(post.id, !post.isBookmarked)}
          className={css`
            display: flex;
            align-items: center;
            gap: ${theme.spacingXs};
            background: none;
            border: none;
            color: ${post.isBookmarked ? theme.colors.brand500 : theme.colors.textSecondary};
            font-size: ${theme.typography.fontSizeSm};
            cursor: pointer;
            transition: color 0.2s ease;
            
            &:hover {
              color: ${theme.colors.brand500};
            }
          `}
          data-testid={`bookmark-button-${post.id}`}
          aria-label={post.isBookmarked ? 'Remove bookmark' : 'Bookmark post'}
        >
          {post.isBookmarked ? '🔖' : '📁'}
        </button>
      </div>
    );
  };

  /**
   * Render empty state
   */
  private renderEmptyState = (message: string, onCreatePost?: () => void): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: ${theme.spacing2xl};
        text-align: center;
      `}>
        <div className={css`
          width: 64px;
          height: 64px;
          background: ${theme.colors.backgroundSecondary};
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          color: ${theme.colors.textMuted};
          margin-bottom: ${theme.spacingLg};
        `}>
          📭
        </div>
        
        <h3 className={css`
          font-size: ${theme.typography.fontSizeXl};
          font-weight: ${theme.typography.fontWeightSemibold};
          color: ${theme.colors.textPrimary};
          margin-bottom: ${theme.spacingSm};
        `}>
          No posts yet
        </h3>
        
        <p className={css`
          font-size: ${theme.typography.fontSizeBase};
          color: ${theme.colors.textSecondary};
          margin-bottom: ${theme.spacingLg};
          line-height: ${theme.typography.lineHeightRelaxed};
        `}>
          {message}
        </p>
        
        {onCreatePost && (
          <button
            onClick={onCreatePost}
            className={css`
              padding: ${theme.spacingMd} ${theme.spacingXl};
              background: ${theme.colors.brand500};
              color: ${theme.colors.textInverse};
              border: none;
              border-radius: ${theme.radiusMd};
              font-size: ${theme.typography.fontSizeBase};
              font-weight: ${theme.typography.fontWeightMedium};
              cursor: pointer;
              transition: all 0.2s ease;
              
              &:hover {
                background: ${theme.colors.brand600};
              }
            `}
          >
            ✏️ Create First Post
          </button>
        )}
      </div>
    );
  };

  /**
   * Render load more button
   */
  private renderLoadMore = (onLoadMore?: () => void): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        display: flex;
        justify-content: center;
        padding: ${theme.spacingLg};
      `}>
        <button
          onClick={() => this.handleLoadMore(onLoadMore)}
          disabled={this.state.isLoadingMore}
          className={css`
            display: flex;
            align-items: center;
            justify-content: center;
            padding: ${theme.spacingMd} ${theme.spacingXl};
            background: ${this.state.isLoadingMore ? theme.colors.backgroundTertiary : theme.colors.backgroundSecondary};
            color: ${this.state.isLoadingMore ? theme.colors.textMuted : theme.colors.textPrimary};
            border: 1px solid ${theme.colors.borderMedium};
            border-radius: ${theme.radiusMd};
            font-size: ${theme.typography.fontSizeBase};
            font-weight: ${theme.typography.fontWeightMedium};
            cursor: ${this.state.isLoadingMore ? 'not-allowed' : 'pointer'};
            transition: all 0.2s ease;
            
            &:hover:not(:disabled) {
              background: ${theme.colors.backgroundTertiary};
            }
          `}
          data-testid="load-more-button"
          aria-label="Load more posts"
        >
          {this.state.isLoadingMore ? (
            <>
              <div className={css`
                width: 16px;
                height: 16px;
                border: 2px solid ${theme.colors.brand500};
                border-top: 2px solid transparent;
                border-radius: 50%;
                animation: spin 1s linear infinite;
                margin-right: ${theme.spacingXs};
              `} />
              <span>Loading...</span>
            </>
          ) : (
            <span>Load More Posts</span>
          )}
        </button>
      </div>
    );
  };

  /**
   * Handle keyboard navigation
   */
  private handleKeyDown = (e: React.KeyboardEvent): void => {
    const { onCreatePost, onRefresh } = this.props;

    switch (e.key) {
      case 'c':
      case 'C':
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault();
          onCreatePost?.();
        }
        break;
      case 'r':
      case 'R':
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault();
          this.handleRefresh(onRefresh);
        }
        break;
    }
  };

  /**
   * Handle refresh
   */
  private handleRefresh = (onRefresh?: () => void): void => {
    this.setState({ isRefreshing: true });
    
    // Simulate refresh
    setTimeout(() => {
      this.setState({ isRefreshing: false });
      onRefresh?.();
    }, 1000);
  };

  /**
   * Handle load more
   */
  private handleLoadMore = (onLoadMore?: () => void): void => {
    this.setState({ isLoadingMore: true });
    
    // Simulate load more
    setTimeout(() => {
      this.setState({ isLoadingMore: false });
      onLoadMore?.();
    }, 1000);
  };

  /**
   * Handle scroll
   */
  private handleScroll = (event: React.UIEvent<HTMLDivElement>): void => {
    const { onScroll } = this.props;
    const element = event.currentTarget;
    
    this.setState({ scrollPosition: element.scrollTop });
    
    // Check if user scrolled to bottom
    if (element.scrollTop + element.clientHeight >= element.scrollHeight - 100) {
      // Trigger load more if needed
      const { onLoadMore, feedData } = this.props;
      const hasMore = feedData?.hasMore !== false;
      
      if (hasMore && onLoadMore && !this.state.isLoadingMore) {
        this.handleLoadMore(onLoadMore);
      }
    }
    
    onScroll?.(event);
  };

  /**
   * Helper methods
   */
  private getSpacing = (size: string): string => {
    const { theme } = this.props;
    const sizeMap = {
      xs: theme.spacingXs,
      sm: theme.spacingSm,
      md: theme.spacingMd,
      lg: theme.spacingLg,
      xl: theme.spacingXl
    };
    return sizeMap[size as keyof typeof sizeMap] || sizeMap.md;
  };

  private getPadding = (size: string): string => {
    const { theme } = this.props;
    const sizeMap = {
      xs: theme.spacingSm,
      sm: theme.spacingMd,
      md: theme.spacingLg,
      lg: theme.spacingXl,
      xl: theme.spacing2xl
    };
    return sizeMap[size as keyof typeof sizeMap] || sizeMap.md;
  };

  private getMaxWidth = (layout: string): string => {
    const layoutMap = {
      default: '800px',
      mobile: '100%',
      wide: '1200px',
      compact: '600px',
      detailed: '1000px'
    };
    return layoutMap[layout as keyof typeof layoutMap] || layoutMap.default;
  };

  private getAvatarSize = (size: string): string => {
    const sizeMap = {
      xs: '32px',
      sm: '36px',
      md: '40px',
      lg: '48px',
      xl: '56px'
    };
    return sizeMap[size as keyof typeof sizeMap] || sizeMap.md;
  };

  private getAuthorNameFontSize = (size: string): string => {
    const sizeMap = {
      xs: '14px',
      sm: '15px',
      md: '16px',
      lg: '18px',
      xl: '20px'
    };
    return sizeMap[size as keyof typeof sizeMap] || sizeMap.md;
  };

  private getContentFontSize = (size: string): string => {
    const sizeMap = {
      xs: '14px',
      sm: '15px',
      md: '16px',
      lg: '18px',
      xl: '20px'
    };
    return sizeMap[size as keyof typeof sizeMap] || sizeMap.md;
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

export default FeedContainer;
