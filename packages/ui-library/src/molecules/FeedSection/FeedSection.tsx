import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
  IFeedSectionProps,
  IFeedSectionState,
  FeedSectionPost,
  FeedSectionSortOption,
  FeedSectionFilterOption
} from './interfaces/IFeedSection';
import {
  createFeedSectionStyles,
  createResponsiveStyles,
  createFeedSectionAnimations
} from './styles/FeedSection.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
import Avatar from '../../atoms/Avatar';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * FeedSection Component
 * 
 * Enterprise-grade feed section component with atomic composition.
 * Refactored to use Avatar, Image, and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
class FeedSection extends React.PureComponent<IFeedSectionProps, IFeedSectionState> {
  static defaultProps: Partial<IFeedSectionProps> = {
    variant: 'default',
    size: 'md',
    layout: 'list',
    bordered: false,
    disabled: false,
    readonly: false,
    loading: false,
    loadingMessage: 'Loading feed...',
    showSortOptions: true,
    showFilterOptions: true,
    showPagination: true,
    showLoadMore: false,
    showActions: true,
    showTimestamps: true,
    showAvatars: true,
    showVerificationBadges: true,
    showLikeCounts: true,
    showCommentCounts: true,
    showShareCounts: true,
    showViewCounts: true,
    showCategories: true,
    showTags: true,
    emptyMessage: 'No posts in feed',
    maxPosts: 50,
    postsPerPage: 10,
    ariaLive: 'polite'
  };

  private feedSectionRef = React.createRef<HTMLDivElement>();

  constructor(props: IFeedSectionProps) {
    super(props);

    this.state = {
      isMounted: false,
      posts: props.posts || props.defaultValue || [],
      loading: false,
      currentSort: props.sortOptions?.find(option => option.active),
      currentFilters: props.filterOptions?.filter(option => option.active) || [],
      currentPage: props.pagination?.currentPage || 1,
      error: undefined
    };
  }

  /**
   * Component did mount - set up feed section
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    document.addEventListener('keydown', this.handleDocumentKeydown);
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IFeedSectionProps): void {
    const { posts, sortOptions, filterOptions, pagination } = this.props;
    const { posts: statePosts } = this.state;

    if (prevProps.posts !== posts) {
      this.setState({ posts: posts || [] });
    }

    if (prevProps.sortOptions !== sortOptions) {
      this.setState({
        currentSort: sortOptions?.find(option => option.active)
      });
    }

    if (prevProps.filterOptions !== filterOptions) {
      this.setState({
        currentFilters: filterOptions?.filter(option => option.active) || []
      });
    }

    if (prevProps.pagination !== pagination) {
      this.setState({
        currentPage: pagination?.currentPage || 1
      });
    }
  }

  /**
   * Component will unmount - clean up feed section
   */
  public override componentWillUnmount(): void {
    document.removeEventListener('keydown', this.handleDocumentKeydown);
  }

  /**
   * Handle document keydown
   */
  private handleDocumentKeydown = (e: KeyboardEvent): void => {
    const { disabled, readonly } = this.props;

    if (disabled || readonly) return;

    // Escape key clears selection
    if (e.key === 'Escape') {
      this.clearSelection();
    }
  };

  /**
   * Handle post click
   */
  private handlePostClick = (post: FeedSectionPost): void => {
    const { disabled, readonly, onPostClick } = this.props;

    if (disabled || readonly) return;

    onPostClick?.(post);
  };

  /**
   * Handle post like
   */
  private handlePostLike = (post: FeedSectionPost): void => {
    const { disabled, readonly, onPostLike } = this.props;

    if (disabled || readonly) return;

    onPostLike?.(post);
  };

  /**
   * Handle post comment
   */
  private handlePostComment = (post: FeedSectionPost): void => {
    const { disabled, readonly, onPostComment } = this.props;

    if (disabled || readonly) return;

    onPostComment?.(post);
  };

  /**
   * Handle post share
   */
  private handlePostShare = (post: FeedSectionPost): void => {
    const { disabled, readonly, onPostShare } = this.props;

    if (disabled || readonly) return;

    onPostShare?.(post);
  };

  /**
   * Handle post bookmark
   */
  private handlePostBookmark = (post: FeedSectionPost): void => {
    const { disabled, readonly, onPostBookmark } = this.props;

    if (disabled || readonly) return;

    onPostBookmark?.(post);
  };

  /**
   * Handle sort change
   */
  private handleSortChange = (sortOption: FeedSectionSortOption): void => {
    const { disabled, readonly, onSortChange } = this.props;

    if (disabled || readonly) return;

    this.setState({ currentSort: sortOption });
    onSortChange?.(sortOption);
  };

  /**
   * Handle filter change
   */
  private handleFilterChange = (filterOptions: FeedSectionFilterOption[]): void => {
    const { disabled, readonly, onFilterChange } = this.props;

    if (disabled || readonly) return;

    this.setState({ currentFilters: filterOptions });
    onFilterChange?.(filterOptions);
  };

  /**
   * Handle page change
   */
  private handlePageChange = (page: number): void => {
    const { disabled, readonly, onPageChange } = this.props;

    if (disabled || readonly) return;

    this.setState({ currentPage: page });
    onPageChange?.(page);
  };

  /**
   * Handle load more
   */
  private handleLoadMore = (): void => {
    const { disabled, readonly, onLoadMore } = this.props;

    if (disabled || readonly) return;

    onLoadMore?.();
  };

  /**
   * Clear selection
   */
  private clearSelection = (): void => {
    this.setState({
      currentFilters: []
    });
  };

  /**
   * Format timestamp
   */
  private formatTimestamp = (date: Date): string => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (days > 0) {
      return `${days} day${days !== 1 ? 's' : ''} ago`;
    } else if (hours > 0) {
      return `${hours} hour${hours !== 1 ? 's' : ''} ago`;
    } else if (minutes > 0) {
      return `${minutes} minute${minutes !== 1 ? 's' : ''} ago`;
    } else {
      return 'Just now';
    }
  };

  /**
   * Get post author initials
   */
  private getAuthorInitials = (author: FeedSectionPost['author']): string => {
    if (author.name) {
      return author.name.split(' ').map(n => n[0]).join('').toUpperCase();
    }
    return 'U';
  };

  /**
   * Render post author
   */
  private renderPostAuthor = (author: FeedSectionPost['author']): ReactNode => {
    const { authorRender, showVerificationBadges, theme } = this.props;

    if (authorRender) {
      return authorRender(author);
    }

    return (
      <Container variant="default" className="feed-section-post-author">
        <Container variant="default" className="feed-section-post-avatar">
          <Avatar
            theme={theme}
            src={author.avatar}
            alt={author.name}
            size="md"
            shape="circle"
            fallback={this.getAuthorInitials(author)}
            className="feed-section-post-avatar-image"
          />
        </Container>

        <Container variant="default" className="feed-section-post-author-info">
          <Container variant="default" className="feed-section-post-author-name">
            <Text variant="body1" weight="medium">
              {author.name}
            </Text>
            {showVerificationBadges && author.isVerified && (
              <Text variant="caption" className="feed-section-post-verification-badge" title="Verified User">
                ✓
              </Text>
            )}
          </Container>

          {author.username && (
            <Text variant="caption" color="secondary" className="feed-section-post-author-username">
              @{author.username}
            </Text>
          )}
        </Container>
      </Container>
    );
  };

  /**
   * Render post content
   */
  private renderPostContent = (post: FeedSectionPost): ReactNode => {
    const { contentRender, theme } = this.props;

    if (contentRender) {
      return contentRender(post);
    }

    return (
      <Container variant="default" className="feed-section-post-content">
        {post.content.text && (
          <Text variant="body1" className="feed-section-post-text">
            {post.content.text}
          </Text>
        )}

        {post.content.images && post.content.images.length > 0 && (
          <Container variant="default" className="feed-section-post-images">
            {post.content.images.map((image, index) => (
              <Container key={index} variant="default" className="feed-section-post-image">
                <Image
                  theme={theme}
                  src={image}
                  alt={`Post image ${index + 1}`}
                  fit="cover"
                />
              </Container>
            ))}
          </Container>
        )}

        {post.content.videos && post.content.videos.length > 0 && (
          <Container variant="default" className="feed-section-post-videos">
            {post.content.videos.map((video, index) => (
              <Container key={index} variant="default" className="feed-section-post-video">
                <video src={video} controls />
              </Container>
            ))}
          </Container>
        )}

        {post.content.links && post.content.links.length > 0 && (
          <Container variant="default" className="feed-section-post-links">
            {post.content.links.map((link, index) => (
              <Button
                key={index}
                variant="ghost"
                size="sm"
                theme={theme}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="feed-section-post-link"
              >
                {link.thumbnail && (
                  <Image
                    theme={theme}
                    src={link.thumbnail}
                    alt={link.title}
                    fit="cover"
                    className="feed-section-post-link-thumbnail"
                  />
                )}

                <Container variant="default" className="feed-section-post-link-info">
                  {link.title && (
                    <Text variant="body2" weight="medium" className="feed-section-post-link-title">
                      {link.title}
                    </Text>
                  )}

                  {link.description && (
                    <Text variant="caption" color="secondary" className="feed-section-post-link-description">
                      {link.description}
                    </Text>
                  )}
                </Container>
              </Button>
            ))}
          </Container>
        )}
      </Container>
    );
  };

  /**
   * Render post actions
   */
  private renderPostActions = (post: FeedSectionPost): ReactNode => {
    const {
      actionsRender,
      showLikeCounts,
      showCommentCounts,
      showShareCounts,
      showViewCounts
    } = this.props;

    if (actionsRender) {
      return actionsRender(post);
    }

    return (
      <div className="feed-section-post-stats">
        {showLikeCounts && (
          <div
            className={`feed-section-post-stat ${post.isLiked ? 'liked' : ''}`}
            onClick={() => this.handlePostLike(post)}
          >
            ❤️ {post.likes || 0}
          </div>
        )}

        {showCommentCounts && (
          <div
            className="feed-section-post-stat"
            onClick={() => this.handlePostComment(post)}
          >
            💬 {post.comments || 0}
          </div>
        )}

        {showShareCounts && (
          <div
            className="feed-section-post-stat"
            onClick={() => this.handlePostShare(post)}
          >
            🔄 {post.shares || 0}
          </div>
        )}

        {showViewCounts && post.views && (
          <div className="feed-section-post-stat">
            👁️ {post.views}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render post
   */
  private renderPost = (post: FeedSectionPost, index: number): ReactNode => {
    const {
      postRender,
      showTimestamps,
      showCategories,
      showTags,
      showActions
    } = this.props;

    if (postRender) {
      return postRender(post, index);
    }

    return (
      <div
        key={post.id}
        className="feed-section-post"
        onClick={() => this.handlePostClick(post)}
        role="article"
        aria-label={`Post by ${post.author.name}`}
      >
        <div className="feed-section-post-header">
          {this.renderPostAuthor(post.author)}

          {showTimestamps && (
            <div className="feed-section-post-timestamp">
              {this.formatTimestamp(post.timestamp)}
            </div>
          )}
        </div>

        {this.renderPostContent(post)}

        <div className="feed-section-post-footer">
          {showActions && this.renderPostActions(post)}

          {showCategories && post.category && (
            <div className="feed-section-post-categories">
              <div className="feed-section-post-category">
                {post.category}
              </div>
            </div>
          )}

          {showTags && post.tags && post.tags.length > 0 && (
            <div className="feed-section-post-tags">
              {post.tags.map((tag, index) => (
                <span key={index} className="feed-section-post-tag">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  /**
   * Render sort options
   */
  private renderSortOptions = (): ReactNode => {
    const { sortOptions, sortOptionsRender } = this.props;
    const { currentSort } = this.state;

    if (!sortOptions || sortOptions.length === 0) return null;

    if (sortOptionsRender) {
      return sortOptionsRender(sortOptions);
    }

    return (
      <select
        className="feed-section-button"
        value={currentSort?.id || ''}
        onChange={(e) => {
          const selectedOption = sortOptions.find(option => option.id === e.target.value);
          if (selectedOption) {
            this.handleSortChange(selectedOption);
          }
        }}
      >
        {sortOptions.map(option => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
    );
  };

  /**
   * Render filter options
   */
  private renderFilterOptions = (): ReactNode => {
    const { filterOptions, filterOptionsRender } = this.props;
    const { currentFilters } = this.state;

    if (!filterOptions || filterOptions.length === 0) return null;

    if (filterOptionsRender) {
      return filterOptionsRender(filterOptions);
    }

    return (
      <div className="feed-section-filters">
        {filterOptions.map(filter => (
          <label key={filter.id} className="feed-section-filter">
            <input
              type="checkbox"
              checked={currentFilters.some(f => f.id === filter.id)}
              onChange={(e) => {
                const newFilters = e.target.checked
                  ? [...currentFilters, filter]
                  : currentFilters.filter(f => f.id !== filter.id);
                this.handleFilterChange(newFilters);
              }}
            />
            {filter.label}
          </label>
        ))}
      </div>
    );
  };

  /**
   * Render pagination
   */
  private renderPagination = (): ReactNode => {
    const { pagination, paginationRender } = this.props;
    const { currentPage } = this.state;

    if (!pagination) return null;

    if (paginationRender) {
      return paginationRender(pagination);
    }

    return (
      <Container variant="default" className="feed-section-pagination">
        <Button
          variant="ghost"
          size="sm"
          theme={this.props.theme}
          className="feed-section-pagination-button"
          disabled={!pagination.hasPreviousPage}
          onClick={() => this.handlePageChange(currentPage - 1)}
        >
          <Text variant="body2">← Previous</Text>
        </Button>

        <Text variant="body2" className="feed-section-pagination-info">
          Page {currentPage} of {pagination.totalPages}
        </Text>

        <Button
          variant="ghost"
          size="sm"
          theme={this.props.theme}
          className="feed-section-pagination-button"
          disabled={!pagination.hasNextPage}
          onClick={() => this.handlePageChange(currentPage + 1)}
        >
          <Text variant="body2">Next →</Text>
        </Button>
      </Container>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <Container variant="default" className="feed-section-loading">
        <Container variant="default" className="feed-section-spinner">⏳</Container>
        <Text variant="body2">{loadingMessage}</Text>
      </Container>
    );
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <Container variant="default" className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <Text variant="h4" className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 FeedSection Error
        </Text>

        <Text variant="body2" className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </Text>

        <Button
          variant="primary"
          size="sm"
          theme={theme}
          onClick={() => window.location.reload()}
        >
          <Text variant="body2">🔄 Reload</Text>
        </Button>
      </Container>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      variant = 'default',
      size = 'md',
      layout = 'list',
      bordered = false,
      disabled = false,
      readonly = false,
      loading = false,
      showSortOptions = true,
      showFilterOptions = true,
      showPagination = true,
      showLoadMore = false,
      showActions = true,
      showTimestamps = true,
      showAvatars = true,
      showVerificationBadges = true,
      showLikeCounts = true,
      showCommentCounts = true,
      showShareCounts = true,
      showViewCounts = true,
      showCategories = true,
      showTags = true,
      emptyMessage,
      errorMessage,
      maxPosts,
      postsPerPage,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, posts } = this.state;

    if (!isMounted) {
      return null;
    }

    if (loading) {
      return this.renderLoading();
    }

    const displayPosts = maxPosts ? posts.slice(0, maxPosts) : posts;

    const feedSectionStyles = createFeedSectionStyles(theme, {
      variant,
      size,
      layout,
      bordered,
      disabled,
      loading,
      hasPosts: displayPosts.length > 0,
      hasSortOptions: showSortOptions,
      hasFilterOptions: showFilterOptions,
      hasPagination: showPagination
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createFeedSectionAnimations();

    return (
      <div
        className={css`${feedSectionStyles} ${responsiveStyles} ${animations}`}
        ref={this.feedSectionRef}
        role="region"
        aria-label={ariaLabel || 'Feed Section'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        {(showSortOptions || showFilterOptions) && (
          <Container variant="default" className="feed-section-header">
            <Text variant="h2" className="feed-section-title">
              Feed ({displayPosts.length})
            </Text>

            <Container variant="default" className="feed-section-actions">
              {showSortOptions && this.renderSortOptions()}
              {showFilterOptions && this.renderFilterOptions()}
            </Container>
          </Container>
        )}

        <Container variant="default" className="feed-section-content">
          {displayPosts.length > 0 ? (
            <Container variant="default" className="feed-section-posts">
              {displayPosts.map((post, index) => this.renderPost(post, index))}
            </Container>
          ) : (
            <Container variant="default" className="feed-section-empty">
              <Container variant="default" className="feed-section-empty-icon">📭</Container>
              <Text variant="body2" className="feed-section-empty-text">{emptyMessage}</Text>
            </Container>
          )}
        </Container>

        {showPagination && this.renderPagination()}

        {showLoadMore && (
          <Container variant="default" className="feed-section-footer">
            <Button
              variant="ghost"
              size="md"
              theme={this.props.theme}
              className="feed-section-load-more"
              onClick={this.handleLoadMore}
              disabled={disabled || readonly}
            >
              <Text variant="body2">Load More</Text>
            </Button>
          </Container>
        )}
      </div>
    );
  }
}

export default FeedSection;
