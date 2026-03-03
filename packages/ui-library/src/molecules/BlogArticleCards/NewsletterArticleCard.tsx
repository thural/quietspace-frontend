/**
 * Newsletter Article Card Component
 * 
 * Enterprise-grade newsletter format article card with email-friendly layout,
  * subscription focus, and digest styling.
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
 * Newsletter Article Card Props
 */
export interface INewsletterArticleCardProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Article data */
  article: BlogArticle;
  
  /** Author data */
  author?: ArticleAuthor;
  
  /** Article metadata */
  metadata?: ArticleMetadata;
  
  /** Newsletter format variant */
  formatVariant?: 'digest' | 'featured' | 'compact';
  
  /** Show newsletter header */
  showNewsletterHeader?: boolean;
  
  /** Show subscription prompt */
  showSubscriptionPrompt?: boolean;
  
  /** Show author info */
  showAuthor?: boolean;
  
  /** Show reading indicator */
  showReadingIndicator?: boolean;
  
  /** Newsletter name */
  newsletterName?: string;
  
  /** Issue date */
  issueDate?: Date;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On article click */
  onArticleClick?: (article: BlogArticle) => void;
  
  /** On author click */
  onAuthorClick?: (author: ArticleAuthor) => void;
  
  /** On subscribe click */
  onSubscribeClick?: () => void;
  
  /** On action click */
  onActionClick?: (action: string, article: BlogArticle) => void;
}

/**
 * Newsletter Article Card Component
 * 
 * A comprehensive newsletter format article card that provides email-friendly layout,
 * subscription focus, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a molecule component.
 */
export class NewsletterArticleCard extends React.PureComponent<INewsletterArticleCardProps> {
  static defaultProps: Partial<INewsletterArticleCardProps> = {
    formatVariant: 'digest',
    showNewsletterHeader: true,
    showSubscriptionPrompt: true,
    showAuthor: true,
    showReadingIndicator: true,
    newsletterName: 'Weekly Digest',
    issueDate: new Date(),
    testId: 'newsletter-article-card'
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
   * Handle subscribe click
   */
  private handleSubscribeClick = (event: React.MouseEvent): void => {
    event.stopPropagation();
    const { onSubscribeClick } = this.props;
    
    if (onSubscribeClick) {
      onSubscribeClick();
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
  private validateProps = (props: INewsletterArticleCardProps): boolean => {
    if (!props.theme) {
      console.warn('NewsletterArticleCard: theme prop is required');
      return false;
    }
    
    if (!props.article) {
      console.warn('NewsletterArticleCard: article prop is required');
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
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  /**
   * Render newsletter header
   */
  private renderNewsletterHeader = (): React.ReactNode => {
    const { theme, showNewsletterHeader, newsletterName, issueDate } = this.props;
    
    if (!showNewsletterHeader) return null;
    
    return (
      <div style={{
        background: theme.colors.brand?.['500'] || '#3b82f6',
        color: theme.colors.text.inverse || '#ffffff',
        padding: theme.spacing.lg,
        textAlign: 'center',
        borderRadius: theme.radius.lg,
        marginBottom: theme.spacing.lg
      }}>
        <Text
          theme={theme}
          variant="h3"
          weight="bold"
          color="inverse"
          style={{ marginBottom: theme.spacing.sm }}
        >
          {newsletterName}
        </Text>
        <Text
          theme={theme}
          variant="body2"
          color="inverse"
        >
          {this.formatDate(issueDate)}
        </Text>
      </div>
    );
  };

  /**
   * Render article image
   */
  private renderArticleImage = (): React.ReactNode => {
    const { theme, article, formatVariant } = this.props;
    
    if (!article.image || formatVariant === 'compact') return null;
    
    const imageHeight = formatVariant === 'featured' ? '300px' : '200px';
    
    return (
      <div style={{
        marginBottom: theme.spacing.lg,
        borderRadius: theme.radius.md,
        overflow: 'hidden'
      }}>
        <img
          src={article.image}
          alt={article.title}
          style={{
            width: '100%',
            height: imageHeight,
            objectFit: 'cover'
          }}
        />
      </div>
    );
  };

  /**
   * Render article content
   */
  private renderArticleContent = (): React.ReactNode => {
    const { theme, article, formatVariant, metadata } = this.props;
    
    return (
      <div>
        {/* Reading Indicator */}
        {this.renderReadingIndicator()}
        
        {/* Category */}
        {article.category && formatVariant !== 'compact' && (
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
                letterSpacing: '1px'
              }}
            >
              {article.category}
            </Text>
          </div>
        )}
        
        {/* Title */}
        <Text
          theme={theme}
          variant={formatVariant === 'compact' ? 'h4' : 'h2'}
          weight="bold"
          color="primary"
          style={{ 
            marginBottom: theme.spacing.md,
            lineHeight: 1.3,
            cursor: 'pointer'
          }}
          onClick={this.handleArticleClick}
        >
          {article.title}
        </Text>
        
        {/* Subtitle */}
        {article.subtitle && formatVariant !== 'compact' && (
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
   * Render reading indicator
   */
  private renderReadingIndicator = (): React.ReactNode => {
    const { theme, showReadingIndicator, metadata } = this.props;
    
    if (!showReadingIndicator || !metadata?.readingTime) return null;
    
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: theme.spacing.sm,
        marginBottom: theme.spacing.md,
        fontSize: theme.typography.fontSize.sm,
        color: theme.colors.text.tertiary
      }}>
        <span>⏱️</span>
        <span>{metadata.readingTime} min read</span>
      </div>
    );
  };

  /**
   * Render metadata
   */
  private renderMetadata = (): React.ReactNode => {
    const { theme, metadata, showAuthor, author, formatVariant } = this.props;
    
    if (formatVariant === 'compact') return null;
    
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: theme.spacing.md,
        borderTop: `1px solid ${theme.colors.border.primary}`,
        marginBottom: theme.spacing.lg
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
        
        {/* Date */}
        {metadata?.publishedAt && (
          <Text
            theme={theme}
            variant="caption"
            color="tertiary"
          >
            {metadata.publishedAt.toLocaleDateString()}
          </Text>
        )}
      </div>
    );
  };

  /**
   * Render subscription prompt
   */
  private renderSubscriptionPrompt = (): React.ReactNode => {
    const { theme, showSubscriptionPrompt, newsletterName } = this.props;
    
    if (!showSubscriptionPrompt) return null;
    
    return (
      <div style={{
        background: theme.colors.background.secondary,
        border: `2px solid ${theme.colors.brand?.['500'] || '#3b82f6'}`,
        borderRadius: theme.radius.md,
        padding: theme.spacing.lg,
        textAlign: 'center',
        marginBottom: theme.spacing.lg
      }}>
        <Text
          theme={theme}
          variant="h4"
          weight="bold"
          color="primary"
          style={{ marginBottom: theme.spacing.sm }}
        >
          Enjoy this article?
        </Text>
        <Text
          theme={theme}
          variant="body2"
          color="secondary"
          style={{ marginBottom: theme.spacing.lg }}
        >
          Get more great content like this delivered to your inbox weekly.
        </Text>
        <Button
          theme={theme}
          variant="primary"
          size="lg"
          onClick={this.handleSubscribeClick}
        >
          Subscribe to {newsletterName}
        </Button>
      </div>
    );
  };

  /**
   * Render actions
   */
  private renderActions = (): React.ReactNode => {
    const { theme, formatVariant } = this.props;
    
    return (
      <div style={{
        display: 'flex',
        gap: theme.spacing.md,
        justifyContent: 'center',
        paddingTop: theme.spacing.md,
        borderTop: `1px solid ${theme.colors.border.primary}`
      }}>
        <Button
          theme={theme}
          variant="outline"
          size={formatVariant === 'compact' ? 'sm' : 'md'}
          onClick={(e) => this.handleActionClick('read', e)}
        >
          📖 Read Full Article
        </Button>
        
        <Button
          theme={theme}
          variant="outline"
          size={formatVariant === 'compact' ? 'sm' : 'md'}
          onClick={(e) => this.handleActionClick('share', e)}
        >
          🔗 Share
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
      formatVariant,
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
      variant: 'newsletter',
      size: formatVariant === 'compact' ? 'sm' : 'lg'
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
          transition: 'all 0.3s ease'
        }}
      >
        {/* Newsletter Header */}
        {this.renderNewsletterHeader()}
        
        <div style={{ padding: formatVariant === 'compact' ? theme.spacing.lg : theme.spacing.xl }}>
          {/* Article Image */}
          {this.renderArticleImage()}
          
          {/* Article Content */}
          {this.renderArticleContent()}
          
          {/* Subscription Prompt */}
          {this.renderSubscriptionPrompt()}
          
          {/* Actions */}
          {this.renderActions()}
        </div>
      </article>
    );
  }
}

export default NewsletterArticleCard;
