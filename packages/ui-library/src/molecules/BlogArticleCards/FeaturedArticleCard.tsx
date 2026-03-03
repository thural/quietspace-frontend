/**
 * Featured Article Card Component
 * 
 * Enterprise-grade featured article card with highlighted display,
 * prominent imagery, and comprehensive metadata.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  BlogArticle,
  ArticleAuthor,
  ArticleMetadata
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
 * Featured Article Card Props
 */
export interface IFeaturedArticleCardProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Article data */
  article: BlogArticle;
  
  /** Author data */
  author?: ArticleAuthor;
  
  /** Article metadata */
  metadata?: ArticleMetadata;
  
  /** Show featured badge */
  showFeaturedBadge?: boolean;
  
  /** Show reading time */
  showReadingTime?: boolean;
  
  /** Show author info */
  showAuthor?: boolean;
  
  /** Show actions */
  showActions?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On article click */
  onArticleClick?: (article: BlogArticle) => void;
  
  /** On author click */
  onAuthorClick?: (author: ArticleAuthor) => void;
  
  /** On action click */
  onActionClick?: (action: string, article: BlogArticle) => void;
}

/**
 * Featured Article Card Component
 * 
 * A comprehensive featured article card that provides highlighted display,
 * prominent imagery, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a molecule component.
 */
export class FeaturedArticleCard extends React.PureComponent<IFeaturedArticleCardProps> {
  static defaultProps: Partial<IFeaturedArticleCardProps> = {
    showFeaturedBadge: true,
    showReadingTime: true,
    showAuthor: true,
    showActions: true,
    testId: 'featured-article-card'
  };

  /**
   * Handle article click
   */
  private handleArticleClick = (): void => {
    const { article, onArticleClick } = this.props;
    
    if (onArticleClick) {
      onArticleClick(article);
    }
  };

  /**
   * Handle author click
   */
  private handleAuthorClick = (event: React.MouseEvent): void => {
    event.stopPropagation();
    const { author, onAuthorClick } = this.props;
    
    if (author && onAuthorClick) {
      onAuthorClick(author);
    }
  };

  /**
   * Handle action click
   */
  private handleActionClick = (action: string, event: React.MouseEvent): void => {
    event.stopPropagation();
    const { article, onActionClick } = this.props;
    
    if (onActionClick) {
      onActionClick(action, article);
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IFeaturedArticleCardProps): boolean => {
    if (!props.theme) {
      console.warn('FeaturedArticleCard: theme prop is required');
      return false;
    }
    
    if (!props.article) {
      console.warn('FeaturedArticleCard: article prop is required');
      return false;
    }
    
    return true;
  };

  /**
   * Get theme for styling
   */
  private getTheme = (): ThemeTokens => {
    this.validateTheme();
    return this.props.theme!;
  };

  /**
   * Format reading time
   */
  private formatReadingTime = (readingTime: number): string => {
    return `${readingTime} min read`;
  };

  /**
   * Format date
   */
  private formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  /**
   * Render featured badge
   */
  private renderFeaturedBadge = (): React.ReactNode => {
    const { theme, showFeaturedBadge } = this.props;
    
    if (!showFeaturedBadge) return null;
    
    return (
      <div style={{
        position: 'absolute',
        top: theme.spacing.md,
        left: theme.spacing.md,
        background: theme.colors.brand?.['500'] || '#3b82f6',
        color: theme.colors.text.inverse || '#ffffff',
        padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
        borderRadius: theme.radius.sm,
        fontSize: theme.typography.fontSize.xs,
        fontWeight: theme.typography.fontWeight.semibold,
        textTransform: 'uppercase',
        zIndex: 1
      }}>
        Featured
      </div>
    );
  };

  /**
   * Render article image
   */
  private renderArticleImage = (): React.ReactNode => {
    const { theme, article } = this.props;
    
    if (!article.image) return null;
    
    const imageStyles = createArticleImageStyles(theme);
    
    return (
      <div className={imageStyles} style={{ position: 'relative' }}>
        {this.renderFeaturedBadge()}
        <img
          src={article.image}
          alt={article.title}
          style={{
            width: '100%',
            height: '300px',
            objectFit: 'cover',
            borderRadius: theme.radius.lg
          }}
        />
      </div>
    );
  };

  /**
   * Render article content
   */
  private renderArticleContent = (): React.ReactNode => {
    const { theme, article, metadata } = this.props;
    
    const contentStyles = createArticleContentStyles(theme);
    
    return (
      <div className={contentStyles} style={{ padding: theme.spacing.lg }}>
        {/* Category */}
        {article.category && (
          <div style={{
            display: 'inline-block',
            background: theme.colors.background.secondary,
            color: theme.colors.brand?.['500'] || '#3b82f6',
            padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
            borderRadius: theme.radius.sm,
            fontSize: theme.typography.fontSize.xs,
            fontWeight: theme.typography.fontWeight.semibold,
            marginBottom: theme.spacing.md
          }}>
            {article.category}
          </div>
        )}
        
        {/* Title */}
        <Text
          theme={theme}
          variant="h2"
          weight="bold"
          color="primary"
          style={{ 
            marginBottom: theme.spacing.md,
            cursor: 'pointer',
            lineHeight: 1.3
          }}
          onClick={this.handleArticleClick}
        >
          {article.title}
        </Text>
        
        {/* Excerpt */}
        {article.excerpt && (
          <Text
            theme={theme}
            variant="body1"
            color="secondary"
            style={{ 
              marginBottom: theme.spacing.lg,
              lineHeight: 1.6
            }}
          >
            {article.excerpt}
          </Text>
        )}
        
        {/* Metadata */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: theme.spacing.lg,
          fontSize: theme.typography.fontSize.sm,
          color: theme.colors.text.tertiary
        }}>
          {/* Date */}
          {metadata?.publishedAt && (
            <span>
              {this.formatDate(metadata.publishedAt)}
            </span>
          )}
          
          {/* Reading Time */}
          {metadata?.readingTime && (
            <span>
              {this.formatReadingTime(metadata.readingTime)}
            </span>
          )}
          
          {/* Views */}
          {metadata?.views && (
            <span>
              {metadata.views.toLocaleString()} views
            </span>
          )}
        </div>
      </div>
    );
  };

  /**
   * Render author info
   */
  private renderAuthorInfo = (): React.ReactNode => {
    const { theme, author, showAuthor } = this.props;
    
    if (!showAuthor || !author) return null;
    
    const authorStyles = createArticleAuthorStyles(theme);
    
    return (
      <div className={authorStyles} style={{
        display: 'flex',
        alignItems: 'center',
        gap: theme.spacing.md,
        padding: `${theme.spacing.lg} ${theme.spacing.lg} 0`,
        borderTop: `1px solid ${theme.colors.border.primary}`
      }}>
        {/* Author Avatar */}
        {author.avatar && (
          <img
            src={author.avatar}
            alt={author.name}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              objectFit: 'cover'
            }}
          />
        )}
        
        {/* Author Info */}
        <div style={{ flex: 1 }}>
          <Text
            theme={theme}
            variant="body2"
            weight="medium"
            color="primary"
            style={{ cursor: 'pointer' }}
            onClick={this.handleAuthorClick}
          >
            {author.name}
          </Text>
          {author.title && (
            <Text
              theme={theme}
              variant="caption"
              color="tertiary"
            >
              {author.title}
            </Text>
          )}
        </div>
      </div>
    );
  };

  /**
   * Render actions
   */
  private renderActions = (): React.ReactNode => {
    const { theme, showActions } = this.props;
    
    if (!showActions) return null;
    
    const actionsStyles = createArticleActionsStyles(theme);
    
    return (
      <div className={actionsStyles} style={{
        display: 'flex',
        gap: theme.spacing.md,
        padding: `${theme.spacing.md} ${theme.spacing.lg} ${theme.spacing.lg}`
      }}>
        <Button
          theme={theme}
          variant="outline"
          size="sm"
          onClick={(e) => this.handleActionClick('bookmark', e)}
        >
          📚 Bookmark
        </Button>
        
        <Button
          theme={theme}
          variant="outline"
          size="sm"
          onClick={(e) => this.handleActionClick('share', e)}
        >
          🔗 Share
        </Button>
        
        <Button
          theme={theme}
          variant="primary"
          size="sm"
          onClick={this.handleArticleClick}
        >
          Read More
        </Button>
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
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const articleTheme = this.getTheme();

    // Generate styles
    const cardStyles = createBlogArticleCardStyles(articleTheme, {
      variant: 'featured',
      size: 'lg'
    });

    // Combine class names
    const combinedClassName = [
      cardStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <article
        className={combinedClassName}
        data-testid={testId}
        style={{
          background: theme.colors.background.primary,
          border: `1px solid ${theme.colors.border.primary}`,
          borderRadius: theme.radius.lg,
          overflow: 'hidden',
          transition: 'all 0.3s ease',
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-4px)';
          e.currentTarget.style.boxShadow = '0 12px 24px rgba(0, 0, 0, 0.1)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.05)';
        }}
      >
        {/* Article Image */}
        {this.renderArticleImage()}
        
        {/* Article Content */}
        {this.renderArticleContent()}
        
        {/* Author Info */}
        {this.renderAuthorInfo()}
        
        {/* Actions */}
        {this.renderActions()}
      </article>
    );
  }
}

export default FeaturedArticleCard;
