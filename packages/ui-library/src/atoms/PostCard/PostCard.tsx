/** @jsx jsx */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

import type { IPostData, IPostCardProps } from './types';

/**
 * Unified PostCard Component
 * 
 * Revolutionary atomic post card component with all capabilities
 * for maximum flexibility and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */
export class PostCard extends PureComponent<IPostCardProps> {
  public override render(): ReactNode {
    const {
      post,
      variant = 'default',
      size = 'md',
      layout = 'default',
      showHeader = true,
      showAuthor = true,
      showTimestamp = true,
      showActions = true,
      showMedia = true,
      showTags = true,
      showContent = true,
      maxContentLines,
      hasError = false,
      errorMessage,
      isLoading = false,
      onLike,
      onUnlike,
      onComment,
      onShare,
      onBookmark,
      onEdit,
      onDelete,
      onAuthorClick,
      onMediaClick,
      onTagClick,
      className,
      testId,
      theme
    } = this.props;

    if (hasError) {
      return this.renderError(errorMessage || 'An error occurred');
    }

    if (isLoading) {
      return this.renderLoading();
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
          box-shadow: ${variant === 'detailed' ? theme.shadows.md : 'none'};
          
          ${className || ''}
        `}
        data-testid={testId}
        data-component="PostCard"
        onKeyDown={this.handleKeyDown}
      >
        {/* Header Section */}
        {showHeader && this.renderHeader(post, variant, size, showAuthor, showTimestamp, onAuthorClick)}

        {/* Content Section */}
        {showContent && this.renderContent(post, variant, maxContentLines)}

        {/* Media Section */}
        {showMedia && post.media && post.media.length > 0 && this.renderMedia(post.media, variant, onMediaClick)}

        {/* Tags Section */}
        {showTags && post.tags && post.tags.length > 0 && this.renderTags(post.tags, variant, onTagClick)}

        {/* Actions Section */}
        {showActions && this.renderActions(post, variant, onLike, onUnlike, onComment, onShare, onBookmark, onEdit, onDelete)}
      </div>
    );
  }

  /**
   * Render header section with author and timestamp
   */
  private renderHeader = (
    post: IPostCardProps['post'],
    variant: string,
    size: string,
    showAuthor: boolean,
    showTimestamp: boolean,
    onAuthorClick?: (authorId: string) => void
  ): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: ${theme.spacing.md};
      `}>
        <div className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          flex: 1;
          min-width: 0;
        `}>
          {showAuthor && this.renderAuthor(post.author, variant, onAuthorClick)}

          {showTimestamp && (
            <span className={css`
              color: ${theme.colors.text.secondary};
              font-size: ${this.getTimestampFontSize(variant)};
              white-space: nowrap;
            `}>
              {this.formatTimestamp(post.createdAt)}
            </span>
          )}
        </div>

        {/* Menu button */}
        <button
          className={css`
            display: flex;
            align-items: center;
            justify-content: center;
            width: 32px;
            height: 32px;
            border: none;
            border-radius: ${theme.radius.sm};
            background: transparent;
            color: ${theme.colors.text.secondary};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
              background: ${theme.colors.background.secondary};
            }
            
            &:focus-visible {
              outline: 2px solid ${theme.colors.brand[500]};
              outline-offset: 2px;
            }
          `}
          aria-label="More options"
        >
          ⋮
        </button>
      </div>
    );
  };

  /**
   * Render author information
   */
  private renderAuthor = (
    author: IPostCardProps['post']['author'],
    variant: string,
    onAuthorClick?: (authorId: string) => void
  ): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        display: flex;
        align-items: center;
        gap: ${theme.spacing.sm};
        cursor: ${onAuthorClick ? 'pointer' : 'default'};
        transition: transform 0.2s ease;
        
        ${onAuthorClick ? `
          &:hover {
            transform: scale(1.02);
          }
        ` : ''}
      `}
        onClick={() => onAuthorClick?.(author.id)}
        data-testid="post-author"
      >
        {/* Avatar */}
        <div className={css`
          width: ${this.getAuthorAvatarSize(variant)};
          height: ${this.getAuthorAvatarSize(variant)};
          background: ${author.avatar ? 'none' : theme.colors.brand[500]};
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 500;
          font-size: ${this.getAuthorAvatarFontSize(variant)};
          flex-shrink: 0;
          overflow: hidden;
          
          ${author.avatar ? `
            background-image: url(${author.avatar});
            background-size: cover;
            background-position: center;
          ` : ''}
        `}>
          {!author.avatar && (author.avatarFallback || author.name.charAt(0).toUpperCase())}
        </div>

        {/* Author info */}
        <div className={css`
          display: flex;
          flex-direction: column;
          min-width: 0;
        `}>
          <div className={css`
            display: flex;
            align-items: center;
            gap: ${theme.spacing.xs};
          `}>
            <span className={css`
              color: ${theme.colors.text.primary};
              font-weight: ${theme.typography.fontWeight.semibold};
              font-size: ${this.getAuthorNameFontSize(variant)};
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
            `}>
              {author.name}
            </span>

            {author.isVerified && (
              <span className={css`
                color: ${theme.colors.brand[500]};
                font-size: 14px;
              `}>
                ✓
              </span>
            )}
          </div>

          {author.isFollowing && (
            <span className={css`
              color: ${theme.colors.text.secondary};
              font-size: ${theme.typography.fontSize.xs};
            `}>
              Following
            </span>
          )}
        </div>
      </div>
    );
  };

  /**
   * Render content section
   */
  private renderContent = (
    post: IPostCardProps['post'],
    variant: string,
    maxContentLines?: number
  ): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        margin-bottom: ${theme.spacing.md};
      `}>
        {/* Title */}
        <h3 className={css`
          margin: 0 0 ${theme.spacing.sm} 0;
          color: ${theme.colors.text.primary};
          font-weight: ${theme.typography.fontWeight.semibold};
          font-size: ${this.getTitleFontSize(variant)};
          line-height: ${theme.typography.lineHeight.tight};
          ${maxContentLines ? `
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          ` : ''}
        `}>
          {post.title}
        </h3>

        {/* Content */}
        <p className={css`
          margin: 0;
          color: ${theme.colors.text.secondary};
          font-size: ${this.getContentFontSize(variant)};
          line-height: ${theme.typography.lineHeight.relaxed};
          white-space: pre-wrap;
          word-break: break-word;
          ${maxContentLines ? `
            display: -webkit-box;
            -webkit-line-clamp: ${maxContentLines};
            -webkit-box-orient: vertical;
            overflow: hidden;
          ` : ''}
        `}>
          {post.content}
        </p>
      </div>
    );
  };

  /**
   * Render media section
   */
  private renderMedia = (
    media: IPostCardProps['post']['media'],
    variant: string,
    onMediaClick?: (media: any) => void
  ): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        display: grid;
        grid-template-columns: ${media.length === 1 ? '1fr' : media.length === 2 ? '1fr 1fr' : 'repeat(3, 1fr)'};
        gap: ${theme.spacing.sm};
        margin-bottom: ${theme.spacing.md};
        border-radius: ${theme.radius.md};
        overflow: hidden;
      `}>
        {media.map((item, index) => (
          <div
            key={index}
            className={css`
              position: relative;
              aspect-ratio: 16/9;
              background: ${theme.colors.background.secondary};
              border-radius: ${theme.radius.sm};
              overflow: hidden;
              cursor: ${onMediaClick ? 'pointer' : 'default'};
              transition: transform 0.2s ease;
              
              ${onMediaClick ? `
                &:hover {
                  transform: scale(1.02);
                }
              ` : ''}
            `}
            onClick={() => onMediaClick?.(item)}
            data-testid={`media-${index}`}
          >
            {item.type === 'image' ? (
              <img
                src={item.thumbnail || item.url}
                alt={item.alt || 'Post image'}
                className={css`
                  width: 100%;
                  height: 100%;
                  object-fit: cover;
                `}
              />
            ) : item.type === 'video' ? (
              <div className={css`
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                background: ${theme.colors.background.tertiary};
                color: ${theme.colors.text.secondary};
                font-size: 24px;
              `}>
                ▶️
              </div>
            ) : (
              <div className={css`
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                background: ${theme.colors.background.tertiary};
                color: ${theme.colors.text.secondary};
                font-size: 24px;
              `}>
                📎
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  /**
   * Render tags section
   */
  private renderTags = (
    tags: string[],
    variant: string,
    onTagClick?: (tag: string) => void
  ): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        display: flex;
        flex-wrap: wrap;
        gap: ${theme.spacing.xs};
        margin-bottom: ${theme.spacing.md};
      `}>
        {tags.map((tag, index) => (
          <button
            key={index}
            onClick={() => onTagClick?.(tag)}
            className={css`
              padding: ${theme.spacing.xs} ${theme.spacing.sm};
              border: 1px solid ${theme.colors.border.medium};
              border-radius: ${theme.radius.sm};
              background: transparent;
              color: ${theme.colors.text.secondary};
              font-size: ${theme.typography.fontSize.sm};
              cursor: pointer;
              transition: all 0.2s ease;
              
              &:hover {
                background: ${theme.colors.background.secondary};
                color: ${theme.colors.text.primary};
                border-color: ${theme.colors.border.dark};
              }
              
              &:focus-visible {
                outline: 2px solid ${theme.colors.brand[500]};
                outline-offset: 2px;
              }
            `}
            data-testid={`tag-${tag}`}
          >
            #{tag}
          </button>
        ))}
      </div>
    );
  };

  /**
   * Render actions section
   */
  private renderActions = (
    post: IPostCardProps['post'],
    variant: string,
    onLike?: (postId: string) => void,
    onUnlike?: (postId: string) => void,
    onComment?: (postId: string) => void,
    onShare?: (postId: string) => void,
    onBookmark?: (postId: string) => void,
    onEdit?: (postId: string) => void,
    onDelete?: (postId: string) => void
  ): ReactNode => {
    const { theme } = this.props;
    const isOwner = post.metadata?.isOwner || false;

    return (
      <div className={css`
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: ${theme.spacing.md};
        padding-top: ${theme.spacing.sm};
        border-top: 1px solid ${theme.colors.border.light};
      `}>
        {/* Left actions */}
        <div className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
        `}>
          {/* Like button */}
          <button
            onClick={() => post.isLiked ? onUnlike?.(post.id) : onLike?.(post.id)}
            className={css`
              display: flex;
              align-items: center;
              justify-content: center;
              padding: ${theme.spacing.xs} ${theme.spacing.sm};
              border: none;
              border-radius: ${theme.radius.sm};
              background: ${post.isLiked ? theme.colors.brand[100] : 'transparent'};
              color: ${post.isLiked ? theme.colors.brand[600] : theme.colors.text.secondary};
              cursor: pointer;
              transition: all 0.2s ease;
              font-size: ${theme.typography.fontSize.sm};
              
              &:hover {
                background: ${post.isLiked ? theme.colors.brand[200] : theme.colors.background.secondary};
              }
              
              &:focus-visible {
                outline: 2px solid ${theme.colors.brand[500]};
                outline-offset: 2px;
              }
            `}
            data-testid="like-button"
            aria-label={`${post.isLiked ? 'Unlike' : 'Like'} post (${post.likeCount} likes)`}
          >
            <span className={css`
              margin-right: ${post.likeCount > 0 ? theme.spacing.xs : '0'};
            `}>
              {post.isLiked ? '❤️' : '🤍'}
            </span>
            {post.likeCount > 0 && post.likeCount}
          </button>

          {/* Comment button */}
          <button
            onClick={() => onComment?.(post.id)}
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
            data-testid="comment-button"
            aria-label={`Comment on post (${post.commentCount} comments)`}
          >
            <span className={css`
              margin-right: ${post.commentCount > 0 ? theme.spacing.xs : '0'};
            `}>
              💬
            </span>
            {post.commentCount > 0 && post.commentCount}
          </button>

          {/* Share button */}
          <button
            onClick={() => onShare?.(post.id)}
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
            data-testid="share-button"
            aria-label={`Share post (${post.shareCount} shares)`}
          >
            <span className={css`
              margin-right: ${post.shareCount > 0 ? theme.spacing.xs : '0'};
            `}>
              🔄
            </span>
            {post.shareCount > 0 && post.shareCount}
          </button>
        </div>

        {/* Right actions */}
        <div className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacing.xs};
        `}>
          {/* Bookmark button */}
          <button
            onClick={() => onBookmark?.(post.id)}
            className={css`
              display: flex;
              align-items: center;
              justify-content: center;
              padding: ${theme.spacing.xs} ${theme.spacing.sm};
              border: none;
              border-radius: ${theme.radius.sm};
              background: ${post.isBookmarked ? theme.colors.brand[100] : 'transparent'};
              color: ${post.isBookmarked ? theme.colors.brand[600] : theme.colors.text.secondary};
              cursor: pointer;
              transition: all 0.2s ease;
              font-size: ${theme.typography.fontSize.sm};
              
              &:hover {
                background: ${post.isBookmarked ? theme.colors.brand[200] : theme.colors.background.secondary};
              }
              
              &:focus-visible {
                outline: 2px solid ${theme.colors.brand[500]};
                outline-offset: 2px;
              }
            `}
            data-testid="bookmark-button"
            aria-label={`${post.isBookmarked ? 'Remove bookmark' : 'Bookmark post'}`}
          >
            {post.isBookmarked ? '🔖' : '📑'}
          </button>

          {/* Edit/Delete buttons for owner */}
          {isOwner && (
            <div className={css`
              display: flex;
              align-items: center;
              gap: ${theme.spacing.xs};
            `}>
              <button
                onClick={() => onEdit?.(post.id)}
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
                aria-label="Edit post"
              >
                ✏️
              </button>

              <button
                onClick={() => onDelete?.(post.id)}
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
                aria-label="Delete post"
              >
                🗑️
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        display: flex;
        flex-direction: column;
        gap: ${theme.spacing.md};
        padding: ${theme.spacing.lg};
        background: ${theme.colors.background.primary};
        border-radius: ${theme.radius.md};
        border: 1px solid ${theme.colors.border.light};
      `}>
        {/* Loading skeleton */}
        <div className={css`
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
        `}>
          <div className={css`
            width: 40px;
            height: 40px;
            background: ${theme.colors.background.secondary};
            border-radius: 50%;
            animation: pulse 2s infinite;
          `} />
          <div className={css`
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: ${theme.spacing.xs};
          `}>
            <div className={css`
              height: 16px;
              background: ${theme.colors.background.secondary};
              border-radius: ${theme.radius.sm};
              animation: pulse 2s infinite;
            `} />
            <div className={css`
              height: 12px;
              width: 100px;
              background: ${theme.colors.background.secondary};
              border-radius: ${theme.radius.sm};
              animation: pulse 2s infinite;
            `} />
          </div>
        </div>

        <div className={css`
          height: 120px;
          background: ${theme.colors.background.secondary};
          border-radius: ${theme.radius.sm};
          animation: pulse 2s infinite;
        `} />

        <div className={css`
          display: flex;
          gap: ${theme.spacing.sm};
        `}>
          <div className={css`
            height: 32px;
            width: 60px;
            background: ${theme.colors.background.secondary};
            border-radius: ${theme.radius.sm};
            animation: pulse 2s infinite;
          `} />
          <div className={css`
            height: 32px;
            width: 60px;
            background: ${theme.colors.background.secondary};
            border-radius: ${theme.radius.sm};
            animation: pulse 2s infinite;
          `} />
          <div className={css`
            height: 32px;
            width: 60px;
            background: ${theme.colors.background.secondary};
            border-radius: ${theme.radius.sm};
            animation: pulse 2s infinite;
          `} />
        </div>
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
          min-height: 200px;
          background: ${theme.colors.semantic.error}20;
          color: ${theme.colors.semantic.error};
          border-radius: ${theme.radius.md};
          padding: ${theme.spacing.lg};
          border: 1px solid ${theme.colors.semantic.error}40;
        `}
        data-testid="post-error"
      >
        <div className={css`
          text-align: center;
        `}>
          <h3 className={css`
            font-size: ${theme.typography.fontSize.lg};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${theme.colors.semantic.error};
            margin: 0 0 ${theme.spacing.sm} 0;
          `}>🚨 Post Error</h3>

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
   * Handle keyboard navigation
   */
  private handleKeyDown = (e: React.KeyboardEvent): void => {
    const { post, onLike, onComment, onShare } = this.props;

    switch (e.key) {
      case 'l':
      case 'L':
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault();
          if (post.isLiked) {
            // Handle unlike
          } else {
            onLike?.(post.id);
          }
        }
        break;
      case 'c':
      case 'C':
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault();
          onComment?.(post.id);
        }
        break;
      case 's':
      case 'S':
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault();
          onShare?.(post.id);
        }
        break;
    }
  };

  /**
   * Helper methods
   */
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
      minimal: sizeMap[size as keyof typeof sizeMap],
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
      minimal: sizeMap[size as keyof typeof sizeMap],
      compact: sizeMap[size as keyof typeof sizeMap],
      default: sizeMap[size as keyof typeof sizeMap],
      detailed: theme.spacing.xl
    };

    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  private getAuthorAvatarSize = (variant: string): string => {
    const variantMap = {
      minimal: '32px',
      compact: '36px',
      default: '40px',
      detailed: '44px'
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  private getAuthorAvatarFontSize = (variant: string): string => {
    const variantMap = {
      minimal: '12px',
      compact: '12px',
      default: '14px',
      detailed: '16px'
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  private getAuthorNameFontSize = (variant: string): string => {
    const variantMap = {
      minimal: '14px',
      compact: '14px',
      default: '16px',
      detailed: '18px'
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  private getTimestampFontSize = (variant: string): string => {
    const variantMap = {
      minimal: '10px',
      compact: '11px',
      default: '12px',
      detailed: '13px'
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  private getTitleFontSize = (variant: string): string => {
    const variantMap = {
      minimal: '16px',
      compact: '18px',
      default: '20px',
      detailed: '24px'
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  private getContentFontSize = (variant: string): string => {
    const variantMap = {
      minimal: '14px',
      compact: '15px',
      default: '16px',
      detailed: '18px'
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

export default PostCard;
