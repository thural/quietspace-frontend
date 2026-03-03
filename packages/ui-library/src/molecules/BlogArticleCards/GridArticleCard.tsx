/**
 * Grid Article Card Component
 * 
 * Enterprise-grade grid layout article card with optimized space usage,
 * consistent sizing, and flexible grid integration.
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
 * Grid Article Card Props
 */
export interface IGridArticleCardProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Article data */
  article: BlogArticle;
  
  /** Author data */
  author?: ArticleAuthor;
  
  /** Article metadata */
  metadata?: ArticleMetadata;
  
  /** Grid size variant */
  gridSize?: 'small' | 'medium' | 'large';
  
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
  
  /** Hover effect */
  hoverEffect?: boolean;
  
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
 * Grid Article Card Component
 * 
 * A comprehensive grid layout article card that provides optimized space usage,
 * consistent sizing, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a molecule component.
 */
export class GridArticleCard extends React.PureComponent<IGridArticleCardProps> {
  static defaultProps: Partial<IGridArticleCardProps> = {
    gridSize: 'medium',
    showThumbnail: true,
    showCategory: true,
    showReadingTime: false,
    showAuthor: false,
    showActions: false,
    hoverEffect: true,
    testId: 'grid-article-card'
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
  private validateProps = (props: IGridArticleCardProps): boolean => {
    if (!props.theme) {
      console.warn('GridArticleCard: theme prop is required');
      return false;
    }
    
    if (!props.article) {
      console.warn('GridArticleCard: article prop is required');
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
   * Get grid dimensions based on size
   */
  private getGridDimensions = (): { height: string; imageHeight: string } => {
    const { gridSize } = this.props;
    
    switch (gridSize) {
      case 'small':
        return { height: '280px', imageHeight: '120px' };
      case 'large':
        return { height: '420px', imageHeight: '200px' };
      default:
        return { height: '350px', imageHeight: '160px' };
    }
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
      day: 'numeric'
    });
  };

  /**
   * Render article image
   */
  private renderArticleImage = (): React.ReactNode => {
    const { theme, article, showThumbnail } = this.props;
    const { imageHeight } = this.getGridDimensions();
    
    if (!showThumbnail || !article.image) return null;
    
    return (
      <div style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: theme.radius.md
      }}>
        <img
          src={article.image}
          alt={article.title}
          style={{
            width: '100%',
            height: imageHeight,
            objectFit: 'cover',
            transition: 'transform 0.3s ease'
          }}
        />
        
        {/* Category Badge */}
        {this.renderCategoryBadge()}
      </div>
    );
  };

  /**
   * Render category badge
   */
  private renderCategoryBadge = (): React.ReactNode => {
    const { theme, article, showCategory } = this.props;
    
    if (!showCategory || !article.category) return null;
    
    return (
      <div style={{
        position: 'absolute',
        top: theme.spacing.sm,
        left: theme.spacing.sm,
        background: theme.colors.brand?.['500'] || '#3b82f6',
        color: theme.colors.text.inverse || '#ffffff',
        padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
        borderRadius: theme.radius.sm,
        fontSize: theme.typography.fontSize.xs,
        fontWeight: theme.typography.fontWeight.semibold,
        textTransform: 'uppercase'
      }}>
        {article.category}
      </div>
    );
  };

  /**
   * Render article content
   */
  private renderArticleContent = (): React.ReactNode => {
    const { theme, article, metadata, gridSize, showReadingTime } = this.props;
    
    const titleSize = gridSize === 'small' ? 'h5' : gridSize === 'large' ? 'h3' : 'h4';
    const excerptLines = gridSize === 'small' ? 2 : gridSize === 'large' ? 4 : 3;
    
    return (
      <div style={{
        padding: theme.spacing.md,
        display: 'flex',
        flexDirection: 'column',
        height: '100%'
      }}>
        {/* Title */}
        <Text
          theme={theme}
          variant={titleSize}
          weight="semibold"
          color="primary"
          style={{ 
            marginBottom: theme.spacing.sm,
            cursor: 'pointer',
            lineHeight: 1.3,
            display: '-webkit-box',
            WebkitLineClamp: gridSize === 'small' ? 2 : 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            flex: 1
          }}
          onClick={this.handleArticleClick}
        >
          {article.title}
        </Text>
        
        {/* Excerpt */}
        {article.excerpt && gridSize !== 'small' && (
          <Text
            theme={theme}
            variant="body2"
            color="secondary"
            style={{ 
              marginBottom: theme.spacing.md,
              lineHeight: 1.5,
              display: '-webkit-box',
              WebkitLineClamp: excerptLines,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              flex: gridSize === 'large' ? 2 : 1
            }}
          >
            {article.excerpt}
          </Text>
        )}
        
        {/* Metadata */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: theme.typography.fontSize.xs,
          color: theme.colors.text.tertiary,
          marginTop: 'auto'
        }}>
          {/* Date */}
          {metadata?.publishedAt && (
            <span>
              {this.formatDate(metadata.publishedAt)}
            </span>
          )}
          
          {/* Reading Time */}
          {showReadingTime && metadata?.readingTime && (
            <span>
              {this.formatReadingTime(metadata.readingTime)}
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
    
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: theme.spacing.sm,
        padding: theme.spacing.md,
        borderTop: `1px solid ${theme.colors.border.primary}`
      }}>
        {/* Author Avatar */}
        {author.avatar && (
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
    const { theme, showActions } = this.props;
    
    if (!showActions) return null;
    
    return (
      <div style={{
        display: 'flex',
        gap: theme.spacing.sm,
        padding: theme.spacing.md,
        borderTop: `1px solid ${theme.colors.border.primary}`
      }}>
        <Button
          theme={theme}
          variant="ghost"
          size="xs"
          onClick={(e) => this.handleActionClick('bookmark', e)}
          style={{ padding: '4px 8px' }}
        >
          📚
        </Button>
        
        <Button
          theme={theme}
          variant="ghost"
          size="xs"
          onClick={(e) => this.handleActionClick('share', e)}
          style={{ padding: '4px 8px' }}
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
      gridSize,
      hoverEffect,
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const articleTheme = this.getTheme();
    const { height } = this.getGridDimensions();

    // Generate styles
    const cardStyles = createBlogArticleCardStyles(articleTheme, {
      variant: 'grid',
      size: gridSize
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
          borderRadius: theme.radius.md,
          overflow: 'hidden',
          height: height,
          display: 'flex',
          flexDirection: 'column',
          transition: hoverEffect ? 'all 0.3s ease' : 'none',
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => {
          if (hoverEffect) {
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.12)';
            e.currentTarget.style.borderColor = theme.colors.brand?.['500'] || '#3b82f6';
            
            // Scale image on hover
            const img = e.currentTarget.querySelector('img');
            if (img) {
              img.style.transform = 'scale(1.05)';
            }
          }
        }}
        onMouseLeave={(e) => {
          if (hoverEffect) {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
            e.currentTarget.style.borderColor = theme.colors.border.primary;
            
            // Reset image scale
            const img = e.currentTarget.querySelector('img');
            if (img) {
              img.style.transform = 'scale(1)';
            }
          }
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

export default GridArticleCard;
