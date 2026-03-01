/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IPostCardProps, IPostCardState, PostData } from './interfaces/IPostCard';
import {
  createPostCardStyles,
  createPostHeaderStyles,
  createPostTitleStyles,
  createPostContentStyles,
  createPostAuthorStyles,
  createPostAvatarStyles,
  createPostAuthorNameStyles,
  createPostTimestampStyles,
  createPostImageStyles,
  createPostMetadataStyles,
  createPostActionsStyles,
  createPostActionButtonStyles,
  createPostCategoryStyles,
  createPostTagsStyles,
  createPostTagStyles,
  createResponsiveStyles
} from './styles/PostCard.styles';

/**
 * Post Card Component
 * 
 * Enterprise-grade post card display component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class PostCard extends PureComponent<IPostCardProps, IPostCardState> {
  constructor(props: IPostCardProps) {
    super(props);
    this.state = { error: null };
  }

  public override componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('PostCard caught an error:', error, errorInfo);
    this.setState({ error });
  }

  /**
   * Handle card click
   */
  private handleCardClick = (): void => {
    if (this.props.onClick) {
      this.props.onClick(this.props.post);
    }
  };

  /**
   * Handle like action
   */
  private handleLike = (): void => {
    if (this.props.onLike) {
      this.props.onLike(this.props.post.id);
    }
  };

  /**
   * Handle comment action
   */
  private handleComment = (): void => {
    if (this.props.onComment) {
      this.props.onComment(this.props.post.id);
    }
  };

  /**
   * Handle bookmark action
   */
  private handleBookmark = (): void => {
    if (this.props.onBookmark) {
      this.props.onBookmark(this.props.post.id);
    }
  };

  /**
   * Handle share action
   */
  private handleShare = (): void => {
    if (this.props.onShare) {
      this.props.onShare(this.props.post);
    }
  };

  /**
   * Truncate content to specified length
   */
  private truncateContent = (content: string): string => {
    if (!this.props.truncateContent || !this.props.maxContentLength) {
      return content;
    }
    return content.length > (this.props.maxContentLength || 200)
      ? content.substring(0, (this.props.maxContentLength || 200) - 3) + '...'
      : content;
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <div className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 Post Card Error
        </div>
        
        <p className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </p>
        
        <button
          onClick={() => window.location.reload()}
          className={css`
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            border: none;
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
              background: ${theme.colors.brand[600]};
            }
          `}
        >
          🔄 Reload
        </button>
      </div>
    );
  };

  public override render(): ReactNode {
    if (this.state.error) {
      return this.renderError(this.state.error);
    }

    const { 
      post, 
      theme, 
      size, 
      variant, 
      showAuthor, 
      showTimestamp, 
      showLikeButton, 
      showCommentButton, 
      showBookmarkButton, 
      showCategory, 
      showTags, 
      showImage,
      className, 
      testId 
    } = this.props;

    const cardStyles = createPostCardStyles(theme, {
      size,
      variant,
      showAuthor,
      showTimestamp,
      showLikeButton,
      showCommentButton,
      showBookmarkButton,
      showCategory,
      showTags,
      showImage
    });

    const headerStyles = createPostHeaderStyles(theme);
    const titleStyles = createPostTitleStyles(theme);
    const contentStyles = createPostContentStyles(theme, this.props.maxContentLength);
    const authorStyles = createPostAuthorStyles(theme);
    const avatarStyles = createPostAvatarStyles(theme);
    const authorNameStyles = createPostAuthorNameStyles(theme);
    const timestampStyles = createPostTimestampStyles(theme);
    const imageStyles = createPostImageStyles(theme);
    const metadataStyles = createPostMetadataStyles(theme);
    const actionsStyles = createPostActionsStyles(theme);
    const responsiveStyles = createResponsiveStyles(theme);

    const truncatedContent = this.truncateContent(post.content);

    return (
      <article 
        className={css`
          ${cardStyles}
          ${responsiveStyles}
          ${className || ''}
        `}
        data-testid={testId}
        onClick={this.handleCardClick}
        role="article"
        aria-labelledby={`post-title-${post.id}`}
      >
        {/* Post Header */}
        <header className={css`
          ${headerStyles}
        `}>
          <div className={css`
            ${titleStyles}
          `} id={`post-title-${post.id}`}>
            {post.title}
          </div>
        </header>

        {/* Post Content */}
        <div className={css`
          ${contentStyles}
        `}>
          {truncatedContent}
        </div>

        {/* Post Author */}
        {showAuthor && (
          <div className={css`
            ${authorStyles}
          `}>
            {post.authorAvatar && (
              <div className={css`
                ${avatarStyles}
              `}>
                <img 
                  src={post.authorAvatar} 
                  alt={`${post.authorName}'s avatar`}
                  className={css`
                    width: 100%;
                    height: 100%;
                  `}
                />
              </div>
            )}
            
            <div>
              <div className={css`
                ${authorNameStyles}
              `}>
                {post.authorName}
              </div>
              
              {showTimestamp && (
                <div className={css`
                  ${timestampStyles}
                `}>
                  {post.timestamp}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Post Image */}
        {showImage && post.imageUrl && (
          <div className={css`
            ${imageStyles}
          `}>
            <img 
              src={post.imageUrl} 
              alt={post.title}
              className={css`
                width: 100%;
                height: auto;
                object-fit: cover;
              `}
            />
          </div>
        )}

        {/* Post Metadata */}
        <div className={css`
          ${metadataStyles}
        `}>
          {showCategory && post.category && (
            <div className={css`
              ${createPostCategoryStyles(theme)}
            `}>
              {post.category}
            </div>
          )}
          
          {showTags && post.tags && post.tags.length > 0 && (
            <div className={css`
              ${createPostTagsStyles(theme)}
            `}>
              {post.tags.map((tag, index) => (
                <span 
                  key={index}
                  className={css`
                    ${createPostTagStyles(theme)}
                  `}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Post Actions */}
        <div className={css`
          ${actionsStyles}
        `}>
          {showLikeButton && (
            <button
              className={css`
                ${createPostActionButtonStyles(theme, 'like')}
              `}
              onClick={this.handleLike}
              aria-label={`Like post ${post.title}`}
            >
              ❤️ {post.likeCount || 0}
            </button>
          )}
          
          {showCommentButton && (
            <button
              className={css`
                ${createPostActionButtonStyles(theme, 'comment')}
              `}
              onClick={this.handleComment}
              aria-label={`Comment on post ${post.title}`}
            >
              💬 {post.commentCount || 0}
            </button>
          )}
          
          {showBookmarkButton && (
            <button
              className={css`
                ${createPostActionButtonStyles(theme, 'bookmark')}
              `}
              onClick={this.handleBookmark}
              aria-label={`Bookmark post ${post.title}`}
            >
              🔖 {post.isBookmarked ? 'Saved' : 'Save'}
            </button>
          )}
          
          {this.props.onShare && (
            <button
              className={css`
                ${createPostActionButtonStyles(theme, 'share')}
              `}
              onClick={this.handleShare}
              aria-label={`Share post ${post.title}`}
            >
              📤 Share
            </button>
          )}
        </div>
      </article>
    );
  }
}

export default PostCard;
