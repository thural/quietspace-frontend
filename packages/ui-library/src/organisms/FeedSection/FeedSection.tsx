/** @jsx jsx */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../utils/types';
import type { IFeedSectionProps, IFeedSectionState } from './interfaces/IFeedSection';
import {
  createFeedSectionStyles,
  createPostStyles,
  createFeedHeaderStyles,
  createFilterStyles,
  createLoadMoreStyles,
  createResponsiveStyles
} from './styles/FeedSection.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * FeedSection Organism Component
 * 
 * Enterprise-grade feed section component with molecular composition
 * following class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class FeedSection extends PureComponent<IFeedSectionProps, IFeedSectionState> {
  constructor(props: IFeedSectionProps) {
    super(props);
    this.state = {
      isLoading: false,
      hasMore: true,
      activeFilter: props.defaultFilter || 'all',
      sortBy: props.defaultSort || 'latest'
    };
  }

  /**
   * Handle filter change
   */
  private handleFilterChange = (filter: string): void => {
    this.setState({ activeFilter: filter });

    if (this.props.onFilterChange) {
      this.props.onFilterChange(filter);
    }
  };

  /**
   * Handle sort change
   */
  private handleSortChange = (sort: string): void => {
    this.setState({ sortBy: sort });

    if (this.props.onSortChange) {
      this.props.onSortChange(sort);
    }
  };

  /**
   * Handle load more
   */
  private handleLoadMore = (): void => {
    this.setState({ isLoading: true });

    if (this.props.onLoadMore) {
      this.props.onLoadMore();
    }
  };

  /**
   * Handle post interaction
   */
  private handlePostInteraction = (postId: string, action: string, data?: any): void => {
    if (this.props.onPostInteraction) {
      this.props.onPostInteraction(postId, action, data);
    }
  };

  /**
   * Get feed section CSS classes
   */
  private getFeedSectionClasses = (): string => {
    const { theme, variant = 'default', size = 'md', className } = this.props;

    const baseStyles = createFeedSectionStyles(theme, variant, size);
    const responsiveStyles = createResponsiveStyles(theme);

    return css`
      ${baseStyles}
      ${responsiveStyles}
      ${className || ''}
    `;
  };

  /**
   * Render feed header
   */
  private renderFeedHeader = (): ReactNode => {
    const { theme, title, showFilters = true, showSort = true, filters = ['all', 'posts', 'media'], sortOptions = ['latest', 'popular', 'oldest'] } = this.props;
    const { activeFilter, sortBy } = this.state;

    const headerStyles = createFeedHeaderStyles(theme);

    return (
      <div className={css`
        ${headerStyles}
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: ${theme.spacing.lg};
        flex-wrap: wrap;
        gap: ${theme.spacing.md};
      `}>
        {title && (
          <h2 className={css`
            font-size: ${theme.typography.fontSize['2xl']};
            font-weight: ${theme.typography.fontWeight.bold};
            color: ${theme.colors.text.primary};
            margin: 0;
          `}>
            {title}
          </h2>
        )}

        <div className={css`
          display: flex;
          gap: ${theme.spacing.md};
          align-items: center;
          flex-wrap: wrap;
        `}>
          {showFilters && (
            <div className={css`
              display: flex;
              gap: ${theme.spacing.sm};
            `}>
              {filters.map((filter: string) => (
                <button
                  key={filter}
                  className={css`
                    background-color: ${activeFilter === filter ? theme.colors.brand[500] : theme.colors.neutral[100]};
                    color: ${activeFilter === filter ? theme.colors.background.transparent : theme.colors.text.primary};
                    border: 1px solid ${activeFilter === filter ? theme.colors.brand[500] : theme.colors.neutral[200]};
                    padding: ${theme.spacing.sm} ${theme.spacing.md};
                    border-radius: ${theme.radius.md};
                    font-size: ${theme.typography.fontSize.sm};
                    font-weight: ${theme.typography.fontWeight.medium};
                    cursor: pointer;
                    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
                    
                    &:hover {
                      background-color: ${activeFilter === filter ? theme.colors.brand[600] : theme.colors.neutral[200]};
                      border-color: ${activeFilter === filter ? theme.colors.brand[600] : theme.colors.neutral[300]};
                    }
                  `}
                  onClick={() => this.handleFilterChange(filter)}
                >
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                </button>
              ))}
            </div>
          )}

          {showSort && (
            <div className={css`
              display: flex;
              gap: ${theme.spacing.sm};
            `}>
              {sortOptions.map((sort: string) => (
                <button
                  key={sort}
                  className={css`
                    background-color: ${sortBy === sort ? theme.colors.brand[500] : theme.colors.neutral[100]};
                    color: ${sortBy === sort ? theme.colors.background.transparent : theme.colors.text.primary};
                    border: 1px solid ${sortBy === sort ? theme.colors.brand[500] : theme.colors.neutral[200]};
                    padding: ${theme.spacing.sm} ${theme.spacing.md};
                    border-radius: ${theme.radius.md};
                    font-size: ${theme.typography.fontSize.sm};
                    font-weight: ${theme.typography.fontWeight.medium};
                    cursor: pointer;
                    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
                    
                    &:hover {
                      background-color: ${sortBy === sort ? theme.colors.brand[600] : theme.colors.neutral[200]};
                      border-color: ${sortBy === sort ? theme.colors.brand[600] : theme.colors.neutral[300]};
                    }
                  `}
                  onClick={() => this.handleSortChange(sort)}
                >
                  {sort.charAt(0).toUpperCase() + sort.slice(1)}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  /**
   * Render post item
   */
  private renderPost = (post: any, index: number): ReactNode => {
    const { theme, showAuthor = true, showDate = true, showActions = true } = this.props;

    const postStyles = createPostStyles(theme);

    return (
      <div
        key={post.id || index}
        className={css`
          ${postStyles}
          margin-bottom: ${theme.spacing.lg};
        `}
      >
        {post.author && showAuthor && (
          <div className={css`
            display: flex;
            align-items: center;
            gap: ${theme.spacing.sm};
            margin-bottom: ${theme.spacing.md};
          `}>
            {post.author.avatar && (
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className={css`
                  width: 40px;
                  height: 40px;
                  border-radius: ${theme.radius.full};
                  object-fit: cover;
                `}
              />
            )}

            <div className={css`
              flex: 1;
            `}>
              <div className={css`
                font-weight: ${theme.typography.fontWeight.semibold};
                color: ${theme.colors.text.primary};
                font-size: ${theme.typography.fontSize.base};
              `}>
                {post.author.name}
              </div>

              <div className={css`
                font-size: ${theme.typography.fontSize.sm};
                color: ${theme.colors.text.secondary};
              `}>
                @{post.author.username}
              </div>
            </div>

            {showDate && post.date && (
              <div className={css`
                font-size: ${theme.typography.fontSize.sm};
                color: ${theme.colors.text.secondary};
                margin-left: auto;
              `}>
                {new Date(post.date).toLocaleDateString()}
              </div>
            )}
          </div>
        )}

        {post.content && (
          <div className={css`
            line-height: 1.6;
            color: ${theme.colors.text.primary};
            margin-bottom: ${theme.spacing.md};
          `}>
            {post.content}
          </div>
        )}

        {post.media && (
          <div className={css`
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: ${theme.spacing.md};
            margin-bottom: ${theme.spacing.md};
          `}>
            {post.media.map((media: any, mediaIndex: number) => (
              <div
                key={media.id || mediaIndex}
                className={css`
                  background-color: ${theme.colors.neutral[50]};
                  border-radius: ${theme.radius.md};
                  overflow: hidden;
                `}
              >
                {media.type === 'image' && (
                  <img
                    src={media.url}
                    alt={media.caption}
                    className={css`
                      width: 100%;
                      height: 200px;
                      object-fit: cover;
                    `}
                  />
                )}

                {media.type === 'video' && (
                  <video
                    src={media.url}
                    className={css`
                      width: 100%;
                      height: 200px;
                      object-fit: cover;
                    `}
                    controls
                  />
                )}

                {media.caption && (
                  <div className={css`
                    padding: ${theme.spacing.sm};
                    font-size: ${theme.typography.fontSize.sm};
                    color: ${theme.colors.text.secondary};
                    background-color: rgba(0, 0, 0, 0.7);
                  `}>
                    {media.caption}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {showActions && (
          <div className={css`
            display: flex;
            gap: ${theme.spacing.sm};
            justify-content: flex-end;
          `}>
            {post.likes !== undefined && (
              <button
                className={css`
                  background-color: ${post.isLiked ? theme.colors.semantic.error : theme.colors.neutral[100]};
                  color: ${post.isLiked ? theme.colors.background.transparent : theme.colors.text.primary};
                  border: 1px solid ${post.isLiked ? theme.colors.semantic.error : theme.colors.neutral[200]};
                  padding: ${theme.spacing.sm} ${theme.spacing.md};
                  border-radius: ${theme.radius.md};
                  font-size: ${theme.typography.fontSize.sm};
                  cursor: pointer;
                  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
                  display: flex;
                  align-items: center;
                  gap: ${theme.spacing.xs};
                  
                  &:hover {
                    background-color: ${post.isLiked ? theme.colors.semantic.error : theme.colors.neutral[200]};
                    border-color: ${post.isLiked ? theme.colors.semantic.error : theme.colors.neutral[300]};
                  }
                `}
                onClick={() => this.handlePostInteraction(post.id, 'like', { isLiked: !post.isLiked })}
              >
                <span>❤️</span>
                <span>{post.likes || 0}</span>
              </button>
            )}

            {post.comments !== undefined && (
              <button
                className={css`
                  background-color: ${theme.colors.neutral[100]};
                  color: ${theme.colors.text.primary};
                  border: 1px solid ${theme.colors.neutral[200]};
                  padding: ${theme.spacing.sm} ${theme.spacing.md};
                  border-radius: ${theme.radius.md};
                  font-size: ${theme.typography.fontSize.sm};
                  cursor: pointer;
                  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
                  display: flex;
                  align-items: center;
                  gap: ${theme.spacing.xs};
                  
                  &:hover {
                    background-color: ${theme.colors.neutral[200]};
                    border-color: ${theme.colors.neutral[300]};
                  }
                `}
                onClick={() => this.handlePostInteraction(post.id, 'comment')}
              >
                <span>💬</span>
                <span>{post.comments || 0}</span>
              </button>
            )}

            {post.share && (
              <button
                className={css`
                  background-color: ${theme.colors.neutral[100]};
                  color: ${theme.colors.text.primary};
                  border: 1px solid ${theme.colors.neutral[200]};
                  padding: ${theme.spacing.sm} ${theme.spacing.md};
                  border-radius: ${theme.radius.md};
                  font-size: ${theme.typography.fontSize.sm};
                  cursor: pointer;
                  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
                  display: flex;
                  align-items: center;
                  gap: ${theme.spacing.xs};
                  
                  &:hover {
                    background-color: ${theme.colors.neutral[200]};
                    border-color: ${theme.colors.neutral[300]};
                  }
                `}
                onClick={() => this.handlePostInteraction(post.id, 'share')}
              >
                <span>🔗</span>
              </button>
            )}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render load more button
   */
  private renderLoadMore = (): ReactNode => {
    const { theme, loadMoreText = 'Load More' } = this.props;
    const { isLoading, hasMore } = this.state;

    if (!hasMore) return null;

    const loadMoreStyles = createLoadMoreStyles(theme);

    return (
      <Container variant="default" className={css`
        text-align: center;
        padding: ${theme.spacing.xl} 0;
      `}>
        <Button
          variant="primary"
          size="md"
          theme={theme}
          className={css`
            ${loadMoreStyles}
            ${isLoading && css`
              opacity: 0.7;
              cursor: not-allowed;
            `}
          `}
          onClick={this.handleLoadMore}
          disabled={isLoading}
        >
          <Text variant="body2">{isLoading ? 'Loading...' : loadMoreText}</Text>
        </Button>
      </Container>
    );
  };

  /**
   * Render empty state
   */
  private renderEmptyState = (): ReactNode => {
    const { theme, emptyMessage = 'No posts to display', emptyIcon } = this.props;

    return (
      <Container variant="default" className={css`
        text-align: center;
        padding: ${theme.spacing['3xl']} ${theme.spacing.xl};
        color: ${theme.colors.text.secondary};
      `}>
        {emptyIcon && (
          <Container variant="default" className={css`
            font-size: ${theme.typography.fontSize['4xl']};
            margin-bottom: ${theme.spacing.lg};
          `}>
            <Text variant="body1">{emptyIcon}</Text>
          </Container>
        )}

        <Container variant="default" className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.medium};
        `}>
          <Text variant="body1">{emptyMessage}</Text>
        </Container>
      </Container>
    );
  };

  render(): ReactNode {
    const { theme, style, testId, posts = [] } = this.props;
    const { isLoading } = this.state;

    return (
      <div
        style={style}
        test-id={testId}
        className={this.getFeedSectionClasses()}
        role="feed"
        aria-label="Feed section"
      >
        {this.renderFeedHeader()}

        {posts && posts.length > 0 ? (
          <Container variant="default" className={css`
            min-height: 400px;
          `}>
            {posts.map((post: any, index: number) =>
              this.renderPost(post, index)
            )}

            {this.renderLoadMore()}
          </Container>
        ) : (
          this.renderEmptyState()
        )}

        {isLoading && (
          <Container variant="default" className={css`
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
          `}>
            <Container variant="default" className={css`
              background-color: ${theme.colors.background.primary};
              padding: ${theme.spacing.lg};
              border-radius: ${theme.radius.md};
              box-shadow: ${theme.shadows.lg};
            `}>
              <Text variant="body1">Loading...</Text>
            </Container>
          </Container>
        )}
      </div>
    );
  }
}

export default FeedSection;
