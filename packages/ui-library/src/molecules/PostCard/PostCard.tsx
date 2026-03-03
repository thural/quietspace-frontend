import { css } from '@emotion/css';
import { PureComponent, ReactNode } from 'react';
import type { IPostCardProps, IPostCardState } from './interfaces/IPostCard';
import {
  createPostActionButtonStyles,
  createPostActionsStyles,
  createPostAuthorNameStyles,
  createPostAuthorStyles,
  createPostAvatarStyles,
  createPostCardStyles,
  createPostCategoryStyles,
  createPostContentStyles,
  createPostHeaderStyles,
  createPostImageStyles,
  createPostMetadataStyles,
  createPostTagsStyles,
  createPostTagStyles,
  createPostTimestampStyles,
  createPostTitleStyles,
  createResponsiveStyles
} from './styles/PostCard.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Container from '../../atoms/Container';
import Text from '../../atoms/Text';
import Avatar from '../../atoms/Avatar';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * Post Card Component
 * 
 * Enterprise-grade post card display component with atomic composition.
 * Refactored to use Avatar, Image, and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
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
          🚨 Post Card Error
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
          <Container variant="default" className={css`
            ${titleStyles}
          `} id={`post-title-${post.id}`}>
            <Text variant="h2" weight="semibold">
              {post.title}
            </Text>
          </Container>
        </header>

        {/* Post Content */}
        <Container variant="default" className={css`
          ${contentStyles}
        `}>
          <Text variant="body1" color="primary">
            {truncatedContent}
          </Text>
        </Container>

        {/* Post Author */}
        {showAuthor && (
          <Container variant="default" className={css`
            ${authorStyles}
          `}>
            <Avatar
              theme={theme}
              src={post.authorAvatar}
              alt={`${post.authorName}'s avatar`}
              size="md"
              shape="circle"
              className={css`
                ${avatarStyles}
              `}
            />

            <Container variant="default">
              <Container variant="default" className={css`
                ${authorNameStyles}
              `}>
                <Text variant="body1" weight="medium">
                  {post.authorName}
                </Text>
              </Container>

              {showTimestamp && (
                <Container variant="default" className={css`
                  ${timestampStyles}
                `}>
                  <Text variant="caption" color="secondary">
                    {post.timestamp}
                  </Text>
                </Container>
              )}
            </Container>
          </Container>
        )}

        {/* Post Image */}
        {showImage && post.imageUrl && (
          <Container variant="default" className={css`
            ${imageStyles}
          `}>
            <Image
              theme={theme}
              src={post.imageUrl}
              alt={post.title}
              fit="cover"
              radius="md"
              className={css`
                width: 100%;
                height: auto;
              `}
            />
          </Container>
        )}

        {/* Post Metadata */}
        <Container variant="default" className={css`
          ${metadataStyles}
        `}>
          {showCategory && post.category && (
            <Container variant="default" className={css`
              ${createPostCategoryStyles(theme)}
            `}>
              <Text variant="caption" color="secondary">
                {post.category}
              </Text>
            </Container>
          )}

          {showTags && post.tags && post.tags.length > 0 && (
            <Container variant="default" className={css`
              ${createPostTagsStyles(theme)}
            `}>
              {post.tags.map((tag, index) => (
                <Text
                  key={index}
                  variant="caption"
                  color="secondary"
                  className={css`
                    ${createPostTagStyles(theme)}
                  `}
                  as="span"
                >
                  #{tag}
                </Text>
              ))}
            </Container>
          )}
        </Container>

        {/* Post Actions */}
        <Container variant="default" className={css`
          ${actionsStyles}
        `}>
          {showLikeButton && (
            <Button
              variant="ghost"
              size="sm"
              theme={theme}
              className={css`
                ${createPostActionButtonStyles(theme, 'like')}
              `}
              onClick={this.handleLike}
              aria-label={`Like post ${post.title}`}
            >
              <Text variant="body2">❤️ {post.likeCount || 0}</Text>
            </Button>
          )}

          {showCommentButton && (
            <Button
              variant="ghost"
              size="sm"
              theme={theme}
              className={css`
                ${createPostActionButtonStyles(theme, 'comment')}
              `}
              onClick={this.handleComment}
              aria-label={`Comment on post ${post.title}`}
            >
              <Text variant="body2">💬 {post.commentCount || 0}</Text>
            </Button>
          )}

          {showBookmarkButton && (
            <Button
              variant="ghost"
              size="sm"
              theme={theme}
              className={css`
                ${createPostActionButtonStyles(theme, 'bookmark')}
              `}
              onClick={this.handleBookmark}
              aria-label={`Bookmark post ${post.title}`}
            >
              <Text variant="body2">
                {post.isBookmarked ? '🔖 Saved' : '🔖 Save'}
              </Text>
            </Button>
          )}

          {this.props.onShare && (
            <Button
              variant="ghost"
              size="sm"
              theme={theme}
              className={css`
                ${createPostActionButtonStyles(theme, 'share')}
              `}
              onClick={this.handleShare}
              aria-label={`Share post ${post.title}`}
            >
              <Text variant="body2">📤 Share</Text>
            </Button>
          )}
        </Container>

        {/* Post Status Indicator */}
        {post.status && (
          <StatusIndicator
            theme={theme}
            status={post.status}
            text={post.statusText}
            position="absolute"
            size="sm"
            variant="subtle"
            className={css`
              top: 8px;
              right: 8px;
            `}
          />
        )}
      </article>
    );
  }
}

export default PostCard;
