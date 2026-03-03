/**
 * Blog Article Grid Component
 * 
 * Enterprise-grade blog article grid with responsive layouts,
 * filtering, and comprehensive article management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  IBlogArticleGridProps,
  BlogArticle,
  ArticleAuthor
} from './interfaces/BlogArticleCards.types';
import { createBlogArticleGridStyles } from './styles/BlogArticleCards.styles';

// Import components
import BlogArticleCard from './BlogArticleCard';

/**
 * Blog Article Grid Component
 * 
 * A comprehensive blog article grid that provides responsive layouts,
 * filtering, and article management with consistent styling.
 * Follows atomic design principles as a molecule component.
 */
export class BlogArticleGrid extends React.PureComponent<IBlogArticleGridProps> {
  static defaultProps: Partial<IBlogArticleGridProps> = {
    columns: 3,
    gap: 'md',
    responsive: true,
    cardType: 'default',
    cardVariant: 'default',
    cardSize: 'md',
    cardConfig: {
      showAuthor: true,
      showMetadata: true,
      showFeaturedImage: true,
      showExcerpt: true,
      showTags: true,
      showActions: true,
      clickable: true,
      hoverEffects: true
    },
    testId: 'blog-article-grid'
  };

  /**
   * Handle article click
   */
  private handleArticleClick = (article: BlogArticle): void => {
    const { onArticleClick } = this.props;
    
    if (onArticleClick) {
      onArticleClick(article);
    }
  };

  /**
   * Handle author click
   */
  private handleAuthorClick = (author: ArticleAuthor): void => {
    const { onAuthorClick } = this.props;
    
    if (onAuthorClick) {
      onAuthorClick(author);
    }
  };

  /**
   * Handle tag click
   */
  private handleTagClick = (tag: string): void => {
    const { onTagClick } = this.props;
    
    if (onTagClick) {
      onTagClick(tag);
    }
  };

  /**
   * Handle category click
   */
  private handleCategoryClick = (category: string): void => {
    const { onCategoryClick } = this.props;
    
    if (onCategoryClick) {
      onCategoryClick(category);
    }
  };

  /**
   * Handle bookmark toggle
   */
  private handleBookmarkToggle = (article: BlogArticle, bookmarked: boolean): void => {
    const { onBookmarkToggle } = this.props;
    
    if (onBookmarkToggle) {
      onBookmarkToggle(article, bookmarked);
    }
  };

  /**
   * Handle like toggle
   */
  private handleLikeToggle = (article: BlogArticle, liked: boolean): void => {
    const { onLikeToggle } = this.props;
    
    if (onLikeToggle) {
      onLikeToggle(article, liked);
    }
  };

  /**
   * Handle share
   */
  private handleShare = (article: BlogArticle): void => {
    const { onShare } = this.props;
    
    if (onShare) {
      onShare(article);
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IBlogArticleGridProps): boolean => {
    if (!props.articles || props.articles.length === 0) {
      console.warn('BlogArticleGrid: articles prop is required and cannot be empty');
      return false;
    }
    
    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('BlogArticleGrid component requires a theme prop');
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
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      articles,
      columns,
      gap,
      responsive,
      cardType,
      cardVariant,
      cardSize,
      cardConfig,
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const gridTheme = this.getTheme();

    // Generate styles
    const gridStyles = createBlogArticleGridStyles(gridTheme, {
      columns,
      gap,
      responsive
    });

    // Combine class names
    const combinedClassName = [
      gridStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
      >
        {articles.map((article) => (
          <BlogArticleCard
            key={article.id}
            theme={gridTheme}
            article={article}
            type={cardType}
            variant={cardVariant}
            size={cardSize}
            config={cardConfig}
            onClick={this.handleArticleClick}
            onAuthorClick={this.handleAuthorClick}
            onTagClick={this.handleTagClick}
            onCategoryClick={this.handleCategoryClick}
            onBookmarkToggle={this.handleBookmarkToggle}
            onLikeToggle={this.handleLikeToggle}
            onShare={this.handleShare}
          />
        ))}
      </div>
    );
  }
}

export default BlogArticleGrid;
