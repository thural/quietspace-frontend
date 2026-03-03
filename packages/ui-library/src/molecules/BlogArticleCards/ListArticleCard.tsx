/**
 * List Article Card Component
 * 
 * Enterprise-grade list-style article card with horizontal layout,
 * compact display, and efficient space utilization.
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
 * List Article Card Props
 */
export interface IListArticleCardProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Article data */
  article: BlogArticle;
  
  /** Author data */
  author?: ArticleAuthor;
  
  /** Article metadata */
  metadata?: ArticleMetadata;
  
  /** Show thumbnail */
  showThumbnail?: boolean;
  
  /** Show category */
  showCategory?: boolean;
  
  /** Show reading time */
  showReadingTime?: boolean;
  
  /** Show author info */
  showAuthor?: boolean;
  
  /** Show actions */
  showActions?: boolean;
  
  /** Compact layout */
  compact?: boolean;
  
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
 * List Article Card Component
 * 
 * A comprehensive list-style article card that provides horizontal layout,
 * compact display, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a molecule component.
 */
export class ListArticleCard extends React.PureComponent<IListArticleCardProps> {
  static defaultProps: Partial<IListArticleCardProps> = {
    showThumbnail: true,
    showCategory: true,
    showReadingTime: false,
    showAuthor: true,
    showActions: false,
    compact: false,
    testId: 'list-article-card'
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
  private validateProps = (props: IListArticleCardProps): boolean => {
    if (!props.theme) {
      console.warn('ListArticleCard: theme prop is required');
      return false;
    }
    
    if (!props.article) {
      console.warn('ListArticleCard: article prop is required');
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
    return `${readingTime} min`;
  };

  /**
   * Format date
   */
  private formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  /**
   * Render article thumbnail
   */
  private renderArticleThumbnail = (): React.ReactNode => {
    const { theme, article, showThumbnail, compact } = this.props;
    
    if (!showThumbnail || !article.image) return null;
    
    const thumbnailSize = compact ? '80px' : '120px';
    
    return (
      <div style={{
        flexShrink: 0,
        marginRight: theme.spacing.lg
      }}>
        <img
          src={article.image}
          alt={article.title}
          style={{
            width: thumbnailSize,
            height: thumbnailSize,
            objectFit: 'cover',
            borderRadius: theme.radius.md
          }}
        />
      </div>
    );
  };

  /**
   * Render article content
   */
  private renderArticleContent = (): React.ReactNode => {
    const { theme, article, metadata, showCategory, showReadingTime, compact } = this.props;
    
    return (
      <div style={{ flex: 1, minWidth: 0 }}>
        {/* Header with Category and Date */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: theme.spacing.md,
          marginBottom: compact ? theme.spacing.xs : theme.spacing.sm
        }}>
          {/* Category */}
          {showCategory && article.category && (
            <Text
              theme={theme}
              variant="caption"
              weight="semibold"
              color="brand"
              style={{
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}
            >
              {article.category}
            </Text>
          )}
          
          {/* Date */}
          {metadata?.publishedAt && (
            <Text
              theme={theme}
              variant="caption"
              color="tertiary"
            >
              {this.formatDate(metadata.publishedAt)}
            </Text>
          )}
          
          {/* Reading Time */}
          {showReadingTime && metadata?.readingTime && (
            <Text
              theme={theme}
              variant="caption"
              color="tertiary"
            >
              {this.formatReadingTime(metadata.readingTime)}
            </Text>
          )}
        </div>
        
        {/* Title */}
        <Text
          theme={theme}
          variant={compact ? 'h4' : 'h3'}
          weight="semibold"
          color="primary"
          style={{ 
            marginBottom: compact ? theme.spacing.xs : theme.spacing.sm,
            cursor: 'pointer',
            lineHeight: 1.3,
            display: '-webkit-box',
            WebkitLineClamp: compact ? 2 : 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
          onClick={this.handleArticleClick}
        >
          {article.title}
        </Text>
        
        {/* Excerpt */}
        {!compact && article.excerpt && (
          <Text
            theme={theme}
            variant="body2"
            color="secondary"
            style={{ 
              marginBottom: theme.spacing.md,
              lineHeight: 1.5,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}
          >
            {article.excerpt}
          </Text>
        )}
        
        {/* Footer with Author and Actions */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: theme.spacing.md
        }}>
          {/* Author Info */}
          {this.renderAuthorInfo()}
          
          {/* Actions */}
          {this.renderActions()}
        </div>
      </div>
    );
  };

  /**
   * Render author info
   */
  private renderAuthorInfo = (): React.ReactNode => {
    const { theme, author, showAuthor, compact } = this.props;
    
    if (!showAuthor || !author) return null;
    
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: theme.spacing.sm
      }}>
        {/* Author Avatar */}
        {author.avatar && !compact && (
          <img
            src={author.avatar}
            alt={author.name}
            style={{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              objectFit: 'cover'
            }}
          />
        )}
        
        {/* Author Name */}
        <Text
          theme={theme}
          variant="caption"
          color="tertiary"
          style={{ cursor: 'pointer' }}
          onClick={this.handleAuthorClick}
        >
          {author.name}
        </Text>
      </div>
    );
  };

  /**
   * Render actions
   */
  private renderActions = (): React.ReactNode => {
    const { theme, showActions, compact } = this.props;
    
    if (!showActions) return null;
    
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: theme.spacing.sm
      }}>
        <Button
          theme={theme}
          variant="ghost"
          size={compact ? 'xs' : 'sm'}
          onClick={(e) => this.handleActionClick('bookmark', e)}
          style={{ padding: compact ? '4px 8px' : undefined }}
        >
          📚
        </Button>
        
        <Button
          theme={theme}
          variant="ghost"
          size={compact ? 'xs' : 'sm'}
          onClick={(e) => this.handleActionClick('share', e)}
          style={{ padding: compact ? '4px 8px' : undefined }}
        >
          🔗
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
      compact,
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
      variant: 'list',
      size: compact ? 'sm' : 'md'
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
          display: 'flex',
          alignItems: 'flex-start',
          background: theme.colors.background.primary,
          border: `1px solid ${theme.colors.border.primary}`,
          borderRadius: theme.radius.md,
          padding: compact ? theme.spacing.md : theme.spacing.lg,
          transition: 'all 0.2s ease',
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = theme.colors.background.secondary;
          e.currentTarget.style.borderColor = theme.colors.brand?.['500'] || '#3b82f6';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = theme.colors.background.primary;
          e.currentTarget.style.borderColor = theme.colors.border.primary;
        }}
      >
        {/* Article Thumbnail */}
        {this.renderArticleThumbnail()}
        
        {/* Article Content */}
        {this.renderArticleContent()}
      </article>
    );
  }
}

export default ListArticleCard;
