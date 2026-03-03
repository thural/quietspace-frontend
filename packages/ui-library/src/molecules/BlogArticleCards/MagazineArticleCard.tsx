/**
 * Magazine Article Card Component
 * 
 * Enterprise-grade magazine-style article card with editorial layout,
 * typography focus, and sophisticated design.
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
 * Magazine Article Card Props
 */
export interface IMagazineArticleCardProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Article data */
  article: BlogArticle;
  
  /** Author data */
  author?: ArticleAuthor;
  
  /** Article metadata */
  metadata?: ArticleMetadata;
  
  /** Magazine layout variant */
  layoutVariant?: 'classic' | 'modern' | 'minimal';
  
  /** Show issue number */
  showIssueNumber?: boolean;
  
  /** Show section header */
  showSectionHeader?: boolean;
  
  /** Show author info */
  showAuthor?: boolean;
  
  /** Show actions */
  showActions?: boolean;
  
  /** Issue number */
  issueNumber?: string;
  
  /** Section name */
  sectionName?: string;
  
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
 * Magazine Article Card Component
 * 
 * A comprehensive magazine-style article card that provides editorial layout,
 * typography focus, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a molecule component.
 */
export class MagazineArticleCard extends React.PureComponent<IMagazineArticleCardProps> {
  static defaultProps: Partial<IMagazineArticleCardProps> = {
    layoutVariant: 'classic',
    showIssueNumber: true,
    showSectionHeader: true,
    showAuthor: true,
    showActions: false,
    issueNumber: 'Vol. 1',
    sectionName: 'Featured',
    testId: 'magazine-article-card'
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
  private validateProps = (props: IMagazineArticleCardProps): boolean => {
    if (!props.theme) {
      console.warn('MagazineArticleCard: theme prop is required');
      return false;
    }
    
    if (!props.article) {
      console.warn('MagazineArticleCard: article prop is required');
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
   * Format date
   */
  private formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric'
    });
  };

  /**
   * Render magazine header
   */
  private renderMagazineHeader = (): React.ReactNode => {
    const { theme, showIssueNumber, showSectionHeader, issueNumber, sectionName } = this.props;
    
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: theme.spacing.lg,
        paddingBottom: theme.spacing.md,
        borderBottom: `2px solid ${theme.colors.brand?.['500'] || '#3b82f6'}`
      }}>
        {/* Issue Number */}
        {showIssueNumber && (
          <Text
            theme={theme}
            variant="caption"
            weight="semibold"
            color="brand"
            style={{
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}
          >
            {issueNumber}
          </Text>
        )}
        
        {/* Section Header */}
        {showSectionHeader && (
          <Text
            theme={theme}
            variant="h4"
            weight="bold"
            color="primary"
            style={{
              textTransform: 'uppercase',
              letterSpacing: '2px',
              textAlign: 'center',
              flex: 1
            }}
          >
            {sectionName}
          </Text>
        )}
        
        {/* Date */}
        {this.props.metadata?.publishedAt && (
          <Text
            theme={theme}
            variant="caption"
            color="tertiary"
          >
            {this.formatDate(this.props.metadata.publishedAt)}
          </Text>
        )}
      </div>
    );
  };

  /**
   * Render article image
   */
  private renderArticleImage = (): React.ReactNode => {
    const { theme, article, layoutVariant } = this.props;
    
    if (!article.image) return null;
    
    const imageHeight = layoutVariant === 'modern' ? '200px' : '250px';
    
    return (
      <div style={{
        marginBottom: theme.spacing.lg,
        position: 'relative'
      }}>
        <img
          src={article.image}
          alt={article.title}
          style={{
            width: '100%',
            height: imageHeight,
            objectFit: 'cover',
            borderRadius: layoutVariant === 'minimal' ? '0' : theme.radius.md
          }}
        />
        
        {/* Overlay for modern layout */}
        {layoutVariant === 'modern' && (
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
            padding: theme.spacing.lg
          }}>
            <Text
              theme={theme}
              variant="h3"
              weight="bold"
              color="inverse"
              style={{ marginBottom: theme.spacing.sm }}
            >
              {article.title}
            </Text>
          </div>
        )}
      </div>
    );
  };

  /**
   * Render article content
   */
  private renderArticleContent = (): React.ReactNode => {
    const { theme, article, layoutVariant, metadata } = this.props;
    
    // Skip title rendering for modern layout (it's in the image overlay)
    if (layoutVariant === 'modern') {
      return (
        <div>
          {/* Excerpt */}
          {article.excerpt && (
            <Text
              theme={theme}
              variant="body1"
              color="secondary"
              style={{ 
                marginBottom: theme.spacing.lg,
                lineHeight: 1.7,
                fontStyle: 'italic'
              }}
            >
              {article.excerpt}
            </Text>
          )}
          
          {/* Metadata */}
          {this.renderMetadata()}
        </div>
      );
    }
    
    return (
      <div>
        {/* Category */}
        {article.category && (
          <div style={{
            display: 'inline-block',
            marginBottom: theme.spacing.md
          }}>
            <Text
              theme={theme}
              variant="caption"
              weight="semibold"
              color="brand"
              style={{
                textTransform: 'uppercase',
                letterSpacing: '1px',
                borderBottom: `1px solid ${theme.colors.brand?.['500'] || '#3b82f6'}`,
                paddingBottom: theme.spacing.xs
              }}
            >
              {article.category}
            </Text>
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
            lineHeight: 1.2,
            cursor: 'pointer',
            fontFamily: layoutVariant === 'classic' ? 'serif' : 'sans-serif'
          }}
          onClick={this.handleArticleClick}
        >
          {article.title}
        </Text>
        
        {/* Subtitle */}
        {article.subtitle && (
          <Text
            theme={theme}
            variant="h4"
            weight="medium"
            color="secondary"
            style={{ 
              marginBottom: theme.spacing.lg,
              lineHeight: 1.4,
              fontStyle: 'italic'
            }}
          >
            {article.subtitle}
          </Text>
        )}
        
        {/* Excerpt */}
        {article.excerpt && (
          <Text
            theme={theme}
            variant="body1"
            color="secondary"
            style={{ 
              marginBottom: theme.spacing.lg,
              lineHeight: 1.7
            }}
          >
            {article.excerpt}
          </Text>
        )}
        
        {/* Metadata */}
        {this.renderMetadata()}
      </div>
    );
  };

  /**
   * Render metadata
   */
  private renderMetadata = (): React.ReactNode => {
    const { theme, metadata, showAuthor, author } = this.props;
    
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: theme.spacing.md,
        borderTop: `1px solid ${theme.colors.border.primary}`
      }}>
        {/* Author Info */}
        {showAuthor && author && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing.sm
          }}>
            {author.avatar && (
              <img
                src={author.avatar}
                alt={author.name}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  objectFit: 'cover'
                }}
              />
            )}
            <div>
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
        )}
        
        {/* Reading Time */}
        {metadata?.readingTime && (
          <Text
            theme={theme}
            variant="caption"
            color="tertiary"
          >
            {metadata.readingTime} min read
          </Text>
        )}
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
        gap: theme.spacing.md,
        marginTop: theme.spacing.lg,
        paddingTop: theme.spacing.md,
        borderTop: `1px solid ${theme.colors.border.primary}`
      }}>
        <Button
          theme={theme}
          variant="outline"
          size="sm"
          onClick={(e) => this.handleActionClick('bookmark', e)}
        >
          📚 Save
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
          Read Article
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
      layoutVariant,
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
      variant: 'magazine',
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
          border: layoutVariant === 'minimal' ? 'none' : `1px solid ${theme.colors.border.primary}`,
          borderRadius: layoutVariant === 'minimal' ? '0' : theme.radius.lg,
          overflow: 'hidden',
          transition: 'all 0.3s ease'
        }}
      >
        {/* Magazine Header */}
        {this.renderMagazineHeader()}
        
        <div style={{ padding: theme.spacing.xl }}>
          {/* Article Image */}
          {this.renderArticleImage()}
          
          {/* Article Content */}
          {this.renderArticleContent()}
          
          {/* Actions */}
          {this.renderActions()}
        </div>
      </article>
    );
  }
}

export default MagazineArticleCard;
