/**
 * Blog Article Card Component
 * 
 * Enterprise-grade blog article card with content-focused layouts,
 * author information, and comprehensive metadata display.
 * Refactored to use Container, Text, Button, Image, and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Enhanced Atomic Design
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
import Container from '../../atoms/Container';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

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
      <Container variant="default" className={imageStyles}>
        {!imageLoaded && !imageError && (
          <Text variant="h1">📷</Text>
        )}
        
        {imageError && (
          <Text variant="h1">❌</Text>
        )}
        
        <Image
          ref={this.imageRef}
          src={article.featuredImage}
          alt={article.title}
          className="article-image"
          loading={config?.lazyLoad ? 'lazy' : 'eager'}
          onLoad={this.handleImageLoad}
          onError={this.handleImageError}
          style={{ display: imageLoaded ? 'block' : 'none' }}
        />
      </Container>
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
      <Container variant="default" className={authorStyles}>
        {article.author.avatar && (
          <Image
            src={article.author.avatar}
            alt={article.author.name}
            className="author-avatar"
            onClick={this.handleAuthorClick}
          />
        )}
        
        <Container variant="default" className="author-info">
          <Container variant="default" className="author-name" onClick={this.handleAuthorClick}>
            <Text variant="body2">{article.author.name}</Text>
            {article.author.verified && (
              <Text variant="caption" className="verification-badge">✓</Text>
            )}
          </Container>
          
          {article.author.role && (
            <Container variant="default" className="author-role">
              <Text variant="caption">{article.author.role}</Text>
            </Container>
          )}
        </Container>
      </Container>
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
      <Container variant="default" className="article-metadata">
        {config?.showReadingTime && metadata.readingTime && (
          <Text variant="caption">📖 {metadata.readingTime} min read</Text>
        )}
        
        <Text variant="caption">📅 {this.formatDate(metadata.publishedAt)}</Text>
        
        {config?.showViewCount && metadata.viewCount && (
          <Text variant="caption">👁️ {metadata.viewCount.toLocaleString()} views</Text>
        )}
        
        {config?.showLikeCount && metadata.likeCount && (
          <Text variant="caption">❤️ {metadata.likeCount.toLocaleString()}</Text>
        )}
        
        {config?.showCommentCount && metadata.commentCount && (
          <Text variant="caption">💬 {metadata.commentCount.toLocaleString()}</Text>
        )}
        
        {config?.showShareCount && metadata.shareCount && (
          <Text variant="caption">🔗 {metadata.shareCount.toLocaleString()}</Text>
        )}
      </Container>
    );
  };

  /**
   * Render article tags
   */
  private renderArticleTags = (): React.ReactNode => {
    const { theme, article, config } = this.props;
    
    if (!config?.showTags || !article.metadata.tags || article.metadata.tags.length === 0) return null;
    
    return (
      <Container variant="default" className="article-tags">
        {article.metadata.tags.slice(0, 3).map((tag, index) => (
          <Text
            key={index}
            variant="caption"
            className="tag"
            onClick={(e) => this.handleTagClick(tag, e)}
          >
            #{tag}
          </Text>
        ))}
        
        {article.metadata.tags.length > 3 && (
          <Text variant="caption" className="tag">+{article.metadata.tags.length - 3}</Text>
        )}
      </Container>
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
      <Container variant="default" className={actionsStyles}>
        {config?.showBookmark && (
          <Button
            variant={isBookmarked ? 'primary' : 'ghost'}
            size="xs"
            className={`action-button ${isBookmarked ? 'active' : ''}`}
            onClick={this.handleBookmarkToggle}
            title={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
            theme={theme}
          >
            <Text variant="body2">{isBookmarked ? '🔖' : '📑'}</Text>
          </Button>
        )}
        
        {config?.showLike && (
          <Button
            variant={isLiked ? 'primary' : 'ghost'}
            size="xs"
            className={`action-button ${isLiked ? 'active' : ''}`}
            onClick={this.handleLikeToggle}
            title={isLiked ? 'Unlike' : 'Like'}
            theme={theme}
          >
            <Text variant="body2">{isLiked ? '❤️' : '🤍'}</Text>
          </Button>
        )}
        
        {config?.showShare && (
          <Button
            variant="ghost"
            size="xs"
            className="action-button"
            onClick={this.handleShare}
            title="Share article"
            theme={theme}
          >
            <Text variant="body2">🔗</Text>
          </Button>
        )}
      </Container>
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
      <Container
        variant="default"
        as="article"
        className={combinedClassName}
        testId={testId}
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
        <Container variant="default" className={contentStyles}>
          {/* Article Title */}
          <Text variant="h2" className="article-title">
            {article.title}
          </Text>
          
          {/* Article Excerpt */}
          {config?.showExcerpt && article.excerpt && (
            <Text variant="body1" className="article-excerpt">
              {config?.truncateContent && config?.maxExcerptLength
                ? this.truncateText(article.excerpt, config.maxExcerptLength)
                : article.excerpt}
            </Text>
          )}
          
          {/* Article Author */}
          {this.renderArticleAuthor()}
          
          {/* Article Metadata */}
          {this.renderArticleMetadata()}
          
          {/* Article Tags */}
          {this.renderArticleTags()}
          
          {/* Article Actions */}
          {this.renderArticleActions()}
        </Container>
        
        {/* Featured Badge */}
        {article.featured && (
          <Container variant="default" style={{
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
            <Text variant="caption">⭐ Featured</Text>
          </Container>
        )}
        
        {/* Pinned Badge */}
        {article.pinned && (
          <Container variant="default" style={{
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
            <Text variant="caption">📌 Pinned</Text>
          </Container>
        )}
      </Container>
    );
  }
}

export default BlogArticleCard;
