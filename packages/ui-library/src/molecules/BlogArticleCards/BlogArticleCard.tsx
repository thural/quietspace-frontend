/**
 * Blog Article Card Component
 * 
 * Enterprise-grade blog article card with content-focused layouts,
 * author information, and comprehensive metadata display.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  IBlogArticleCardProps, 
  IBlogArticleCardState,
  BlogArticle,
  ArticleAuthor,
  BlogArticleCardType,
  BlogArticleCardVariant,
  BlogArticleCardSize
} from './interfaces/BlogArticleCards.types';
import {
  createBlogArticleCardStyles,
  createArticleImageStyles,
  createArticleContentStyles,
  createArticleAuthorStyles,
  createArticleActionsStyles
} from './styles/BlogArticleCards.styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';

/**
 * Blog Article Card Component
 * 
 * A comprehensive blog article card component that provides content-focused
 * layouts, author information, metadata display, and interactive features.
 * Follows atomic design principles as a molecule component.
 */
export class BlogArticleCard extends React.PureComponent<IBlogArticleCardProps, IBlogArticleCardState> {
  static defaultProps: Partial<IBlogArticleCardProps> = {
    type: 'default',
    variant: 'default',
    size: 'md',
    config: {
      showAuthor: true,
      showMetadata: true,
      showFeaturedImage: true,
      showExcerpt: true,
      showTags: true,
      showActions: true,
      showReadingTime: true,
      showViewCount: false,
      showLikeCount: true,
      showCommentCount: true,
      showShareCount: false,
      showBookmark: true,
      showLike: true,
      showShare: true,
      clickable: true,
      hoverEffects: true,
      lazyLoad: true,
      truncateContent: true,
      maxExcerptLength: 150
    },
    testId: 'blog-article-card'
  };

  private imageRef = React.createRef<HTMLImageElement>();

  constructor(props: IBlogArticleCardProps) {
    super(props);
    
    this.state = {
      isHovered: false,
      isFocused: false,
      isBookmarked: props.article.bookmarked || false,
      isLiked: props.article.liked || false,
      imageLoaded: false,
      imageError: false
    };
  }

  /**
   * Component did mount - initialize state
   */
  public componentDidMount(): void {
    this.updateStateFromProps();
  }

  /**
   * Component did update - handle prop changes
   */
  public componentDidUpdate(prevProps: IBlogArticleCardProps): void => {
    if (prevProps.article.bookmarked !== this.props.article.bookmarked ||
        prevProps.article.liked !== this.props.article.liked) {
      this.updateStateFromProps();
    }
  }

  /**
   * Update state from props
   */
  private updateStateFromProps = (): void => {
    const { article } = this.props;
    
    this.setState({
      isBookmarked: article.bookmarked || false,
      isLiked: article.liked || false
    });
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
    this.setState({ isHovered: true });
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    this.setState({ isHovered: false });
  };

  /**
   * Handle focus
   */
  private handleFocus = (): void => {
    this.setState({ isFocused: true });
  };

  /**
   * Handle blur
   */
  private handleBlur = (): void => {
    this.setState({ isFocused: false });
  };

  /**
   * Handle card click
   */
  private handleCardClick = (): void => {
    const { article, onClick, config } = this.props;
    
    if (config?.clickable && onClick) {
      onClick(article);
    }
  };

  /**
   * Handle author click
   */
  private handleAuthorClick = (event: React.MouseEvent): void => {
    event.stopPropagation();
    
    const { article, onAuthorClick } = this.props;
    
    if (onAuthorClick) {
      onAuthorClick(article.author);
    }
  };

  /**
   * Handle tag click
   */
  private handleTagClick = (tag: string, event: React.MouseEvent): void => {
    event.stopPropagation();
    
    const { onTagClick } = this.props;
    
    if (onTagClick) {
      onTagClick(tag);
    }
  };

  /**
   * Handle category click
   */
  private handleCategoryClick = (event: React.MouseEvent): void => {
    event.stopPropagation();
    
    const { article, onCategoryClick } = this.props;
    
    if (onCategoryClick && article.metadata.category) {
      onCategoryClick(article.metadata.category);
    }
  };

  /**
   * Handle bookmark toggle
   */
  private handleBookmarkToggle = (event: React.MouseEvent): void => {
    event.stopPropagation();
    
    const { article, onBookmarkToggle } = this.props;
    const newBookmarked = !this.state.isBookmarked;
    
    this.setState({ isBookmarked: newBookmarked });
    
    if (onBookmarkToggle) {
      onBookmarkToggle(article, newBookmarked);
    }
  };

  /**
   * Handle like toggle
   */
  private handleLikeToggle = (event: React.MouseEvent): void => {
    event.stopPropagation();
    
    const { article, onLikeToggle } = this.props;
    const newLiked = !this.state.isLiked;
    
    this.setState({ isLiked: newLiked });
    
    if (onLikeToggle) {
      onLikeToggle(article, newLiked);
    }
  };

  /**
   * Handle share
   */
  private handleShare = (event: React.MouseEvent): void => {
    event.stopPropagation();
    
    const { article, onShare } = this.props;
    
    if (onShare) {
      onShare(article);
    }
  };

  /**
   * Handle image load
   */
  private handleImageLoad = (): void => {
    this.setState({ imageLoaded: true, imageError: false });
  };

  /**
   * Handle image error
   */
  private handleImageError = (): void => {
    this.setState({ imageError: true, imageLoaded: false });
  };

  /**
   * Format date
   */
  private formatDate = (date: string | Date): string => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  /**
   * Truncate text
   */
  private truncateText = (text: string, maxLength: number): string => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IBlogArticleCardProps): boolean => {
    if (!props.article) {
      console.warn('BlogArticleCard: article prop is required');
      return false;
    }
    
    if (!props.article.title) {
      console.warn('BlogArticleCard: article title is required');
      return false;
    }
    
    if (!props.article.author) {
      console.warn('BlogArticleCard: article author is required');
      return false;
    }
    
    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('BlogArticleCard component requires a theme prop');
    }
  };

  /**
   * Get theme for styling
   */
  private getTheme = (): ThemeTokens => {
    this.validateTheme();
    return this.props.theme!;
  };

  /**
   * Render featured image
   */
  private renderFeaturedImage = (): React.ReactNode => {
    const { theme, article, config, type, size } = this.props;
    const { imageLoaded, imageError } = this.state;
    
    if (!config?.showFeaturedImage || !article.featuredImage) return null;
    
    const imageStyles = createArticleImageStyles(theme, {
      size,
      type,
      loaded: imageLoaded,
      error: imageError
    });
    
    return (
      <div className={imageStyles}>
        {!imageLoaded && !imageError && (
          <div>📷</div>
        )}
        
        {imageError && (
          <div>❌</div>
        )}
        
        <img
          ref={this.imageRef}
          src={article.featuredImage}
          alt={article.title}
          className="article-image"
          loading={config?.lazyLoad ? 'lazy' : 'eager'}
          onLoad={this.handleImageLoad}
          onError={this.handleImageError}
          style={{ display: imageLoaded ? 'block' : 'none' }}
        />
      </div>
    );
  };

  /**
   * Render article author
   */
  private renderArticleAuthor = (): React.ReactNode => {
    const { theme, article, config } = this.props;
    
    if (!config?.showAuthor) return null;
    
    const authorStyles = createArticleAuthorStyles(theme, {
      size: 'md',
      showAvatar: true,
      showBio: false,
      showVerification: true
    });
    
    return (
      <div className={authorStyles}>
        {article.author.avatar && (
          <img
            src={article.author.avatar}
            alt={article.author.name}
            className="author-avatar"
            onClick={this.handleAuthorClick}
          />
        )}
        
        <div className="author-info">
          <div className="author-name" onClick={this.handleAuthorClick}>
            {article.author.name}
            {article.author.verified && (
              <span className="verification-badge">✓</span>
            )}
          </div>
          
          {article.author.role && (
            <div className="author-role">{article.author.role}</div>
          )}
        </div>
      </div>
    );
  };

  /**
   * Render article metadata
   */
  private renderArticleMetadata = (): React.ReactNode => {
    const { theme, article, config } = this.props;
    
    if (!config?.showMetadata) return null;
    
    const metadata = article.metadata;
    
    return (
      <div className="article-metadata">
        {config?.showReadingTime && metadata.readingTime && (
          <span>📖 {metadata.readingTime} min read</span>
        )}
        
        <span>📅 {this.formatDate(metadata.publishedAt)}</span>
        
        {config?.showViewCount && metadata.viewCount && (
          <span>👁️ {metadata.viewCount.toLocaleString()} views</span>
        )}
        
        {config?.showLikeCount && metadata.likeCount && (
          <span>❤️ {metadata.likeCount.toLocaleString()}</span>
        )}
        
        {config?.showCommentCount && metadata.commentCount && (
          <span>💬 {metadata.commentCount.toLocaleString()}</span>
        )}
        
        {config?.showShareCount && metadata.shareCount && (
          <span>🔗 {metadata.shareCount.toLocaleString()}</span>
        )}
      </div>
    );
  };

  /**
   * Render article tags
   */
  private renderArticleTags = (): React.ReactNode => {
    const { theme, article, config } = this.props;
    
    if (!config?.showTags || !article.metadata.tags || article.metadata.tags.length === 0) return null;
    
    return (
      <div className="article-tags">
        {article.metadata.tags.slice(0, 3).map((tag, index) => (
          <span
            key={index}
            className="tag"
            onClick={(e) => this.handleTagClick(tag, e)}
          >
            #{tag}
          </span>
        ))}
        
        {article.metadata.tags.length > 3 && (
          <span className="tag">+{article.metadata.tags.length - 3}</span>
        )}
      </div>
    );
  };

  /**
   * Render article actions
   */
  private renderArticleActions = (): React.ReactNode => {
    const { theme, config, variant } = this.props;
    const { isBookmarked, isLiked } = this.state;
    
    if (!config?.showActions) return null;
    
    const actionsStyles = createArticleActionsStyles(theme, { variant });
    
    return (
      <div className={actionsStyles}>
        {config?.showBookmark && (
          <button
            className={`action-button ${isBookmarked ? 'active' : ''}`}
            onClick={this.handleBookmarkToggle}
            title={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
          >
            {isBookmarked ? '🔖' : '📑'}
          </button>
        )}
        
        {config?.showLike && (
          <button
            className={`action-button ${isLiked ? 'active' : ''}`}
            onClick={this.handleLikeToggle}
            title={isLiked ? 'Unlike' : 'Like'}
          >
            {isLiked ? '❤️' : '🤍'}
          </button>
        )}
        
        {config?.showShare && (
          <button
            className="action-button"
            onClick={this.handleShare}
            title="Share article"
          >
            🔗
          </button>
        )}
      </div>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      article,
      type,
      variant,
      size,
      config,
      className,
      testId
    } = this.props;

    const { isHovered, isFocused } = this.state;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const cardTheme = this.getTheme();

    // Generate styles
    const cardStyles = createBlogArticleCardStyles(cardTheme, {
      type,
      variant,
      size,
      clickable: config?.clickable,
      hoverEffects: config?.hoverEffects,
      hovered: isHovered,
      focused: isFocused
    });
    
    const contentStyles = createArticleContentStyles(cardTheme, { type, variant });

    // Combine class names
    const combinedClassName = [
      cardStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <article
        className={combinedClassName}
        data-testid={testId}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        onClick={this.handleCardClick}
        role={config?.clickable ? 'button' : 'article'}
        tabIndex={config?.clickable ? 0 : undefined}
        aria-label={`Article: ${article.title}`}
      >
        {/* Featured Image */}
        {this.renderFeaturedImage()}
        
        {/* Article Content */}
        <div className={contentStyles}>
          {/* Article Title */}
          <h2 className="article-title">
            {article.title}
          </h2>
          
          {/* Article Excerpt */}
          {config?.showExcerpt && article.excerpt && (
            <p className="article-excerpt">
              {config?.truncateContent && config?.maxExcerptLength
                ? this.truncateText(article.excerpt, config.maxExcerptLength)
                : article.excerpt}
            </p>
          )}
          
          {/* Article Author */}
          {this.renderArticleAuthor()}
          
          {/* Article Metadata */}
          {this.renderArticleMetadata()}
          
          {/* Article Tags */}
          {this.renderArticleTags()}
          
          {/* Article Actions */}
          {this.renderArticleActions()}
        </div>
        
        {/* Featured Badge */}
        {article.featured && (
          <div style={{
            position: 'absolute',
            top: cardTheme.spacing.sm,
            right: cardTheme.spacing.sm,
            background: cardTheme.colors.brand?.['500'] || '#3b82f6',
            color: cardTheme.colors.text.inverse || '#ffffff',
            padding: `${cardTheme.spacing.xs} ${cardTheme.spacing.sm}`,
            borderRadius: cardTheme.radius.sm,
            fontSize: cardTheme.typography.fontSize.xs,
            fontWeight: cardTheme.typography.fontWeight.medium
          }}>
            ⭐ Featured
          </div>
        )}
        
        {/* Pinned Badge */}
        {article.pinned && (
          <div style={{
            position: 'absolute',
            top: cardTheme.spacing.sm,
            left: cardTheme.spacing.sm,
            background: cardTheme.colors.semantic?.warning || '#f59e0b',
            color: cardTheme.colors.text.inverse || '#ffffff',
            padding: `${cardTheme.spacing.xs} ${cardTheme.spacing.sm}`,
            borderRadius: cardTheme.radius.sm,
            fontSize: cardTheme.typography.fontSize.xs,
            fontWeight: cardTheme.typography.fontWeight.medium
          }}>
            📌 Pinned
          </div>
        )}
      </article>
    );
  }
}

export default BlogArticleCard;
