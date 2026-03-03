/**
 * Blog Article Cards - Molecule Components
 * 
 * Enterprise-grade blog article card components with content-focused layouts,
 * author information, and comprehensive metadata display.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Main components
export { default as BlogArticleCard } from './BlogArticleCard';
export { default as BlogArticleGrid } from './BlogArticleGrid';
export { default as FeaturedArticleCard } from './FeaturedArticleCard';
export { default as ListArticleCard } from './ListArticleCard';
export { default as MagazineArticleCard } from './MagazineArticleCard';
export { default as NewsletterArticleCard } from './NewsletterArticleCard';
export { default as GridArticleCard } from './GridArticleCard';

// Type exports
export type {
  IBlogArticleCardProps,
  IBlogArticleCardState,
  BlogArticleCardType,
  BlogArticleCardVariant,
  BlogArticleCardSize,
  BlogArticleCardConfig,
  BlogArticle,
  ArticleAuthor,
  ArticleMetadata,
  IBlogArticleGridProps,
  IBlogArticleListProps,
  IArticleAuthorProps,
  IFeaturedArticleCardProps,
  IListArticleCardProps,
  IMagazineArticleCardProps,
  INewsletterArticleCardProps,
  IGridArticleCardProps
} from './interfaces/BlogArticleCards.types';

// Style exports
export {
  createBlogArticleCardStyles,
  createArticleImageStyles,
  createArticleContentStyles,
  createArticleAuthorStyles,
  createArticleActionsStyles,
  createBlogArticleGridStyles
} from './styles/BlogArticleCards.styles';
