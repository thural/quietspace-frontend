/**
 * Blog Article Cards Interfaces
 * 
 * TypeScript interfaces for blog article card components
 * with content-focused layouts and author information.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Blog article card types
 */
export type BlogArticleCardType = 'default' | 'featured' | 'compact' | 'minimal' | 'detailed';

/**
 * Blog article card variants
 */
export type BlogArticleCardVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';

/**
 * Blog article card sizes
 */
export type BlogArticleCardSize = 'sm' | 'md' | 'lg' | 'xl';

/**
 * Article author interface
 */
export interface ArticleAuthor {
  /** Author ID */
  id: string;
  /** Author name */
  name: string;
  /** Author avatar */
  avatar?: string;
  /** Author bio */
  bio?: string;
  /** Author role/title */
  role?: string;
  /** Author social links */
  social?: {
    twitter?: string;
    linkedin?: string;
    github?: string;
    website?: string;
  };
  /** Author verification status */
  verified?: boolean;
}

/**
 * Article metadata interface
 */
export interface ArticleMetadata {
  /** Publication date */
  publishedAt: string | Date;
  /** Last updated date */
  updatedAt?: string | Date;
  /** Reading time in minutes */
  readingTime?: number;
  /** View count */
  viewCount?: number;
  /** Like count */
  likeCount?: number;
  /** Comment count */
  commentCount?: number;
  /** Share count */
  shareCount?: number;
  /** Article tags */
  tags?: string[];
  /** Article category */
  category?: string;
  /** Article language */
  language?: string;
  /** Article status */
  status?: 'draft' | 'published' | 'archived';
}

/**
 * Blog article interface
 */
export interface BlogArticle {
  /** Article ID */
  id: string;
  /** Article title */
  title: string;
  /** Article slug */
  slug: string;
  /** Article excerpt/summary */
  excerpt?: string;
  /** Article content */
  content?: string;
  /** Article author */
  author: ArticleAuthor;
  /** Article metadata */
  metadata: ArticleMetadata;
  /** Featured image */
  featuredImage?: string;
  /** Article images gallery */
  images?: string[];
  /** Article URL */
  url?: string;
  /** Is featured article */
  featured?: boolean;
  /** Is pinned article */
  pinned?: boolean;
  /** Is bookmarked */
  bookmarked?: boolean;
  /** Is liked */
  liked?: boolean;
  /** Article series */
  series?: {
    name: string;
    part?: number;
    total?: number;
  };
}

/**
 * Blog article card configuration
 */
export interface BlogArticleCardConfig {
  /** Show author info */
  showAuthor?: boolean;
  /** Show metadata */
  showMetadata?: boolean;
  /** Show featured image */
  showFeaturedImage?: boolean;
  /** Show excerpt */
  showExcerpt?: boolean;
  /** Show tags */
  showTags?: boolean;
  /** Show actions */
  showActions?: boolean;
  /** Show reading time */
  showReadingTime?: boolean;
  /** Show view count */
  showViewCount?: boolean;
  /** Show like count */
  showLikeCount?: boolean;
  /** Show comment count */
  showCommentCount?: boolean;
  /** Show share count */
  showShareCount?: boolean;
  /** Show bookmark button */
  showBookmark?: boolean;
  /** Show like button */
  showLike?: boolean;
  /** Show share button */
  showShare?: boolean;
  /** Clickable card */
  clickable?: boolean;
  /** Hover effects */
  hoverEffects?: boolean;
  /** Image lazy loading */
  lazyLoad?: boolean;
  /** Content truncation */
  truncateContent?: boolean;
  /** Max excerpt length */
  maxExcerptLength?: number;
}

/**
 * Blog article card props
 */
export interface IBlogArticleCardProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Article data */
  article: BlogArticle;
  
  /** Card type */
  type?: BlogArticleCardType;
  
  /** Card variant */
  variant?: BlogArticleCardVariant;
  
  /** Card size */
  size?: BlogArticleCardSize;
  
  /** Card configuration */
  config?: BlogArticleCardConfig;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Card click handler */
  onClick?: (article: BlogArticle) => void;
  
  /** Author click handler */
  onAuthorClick?: (author: ArticleAuthor) => void;
  
  /** Tag click handler */
  onTagClick?: (tag: string) => void;
  
  /** Category click handler */
  onCategoryClick?: (category: string) => void;
  
  /** Bookmark toggle handler */
  onBookmarkToggle?: (article: BlogArticle, bookmarked: boolean) => void;
  
  /** Like toggle handler */
  onLikeToggle?: (article: BlogArticle, liked: boolean) => void;
  
  /** Share handler */
  onShare?: (article: BlogArticle) => void;
}

/**
 * Blog article card state
 */
export interface IBlogArticleCardState {
  /** Is hovered */
  isHovered: boolean;
  /** Is focused */
  isFocused: boolean;
  /** Is bookmarked */
  isBookmarked: boolean;
  /** Is liked */
  isLiked: boolean;
  /** Image loaded */
  imageLoaded: boolean;
  /** Image error */
  imageError: boolean;
}

/**
 * Blog article grid props
 */
export interface IBlogArticleGridProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Articles list */
  articles: BlogArticle[];
  
  /** Grid columns */
  columns?: number;
  
  /** Grid gap */
  gap?: 'sm' | 'md' | 'lg';
  
  /** Responsive breakpoints */
  responsive?: {
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  
  /** Default card type */
  cardType?: BlogArticleCardType;
  
  /** Default card variant */
  cardVariant?: BlogArticleCardVariant;
  
  /** Default card size */
  cardSize?: BlogArticleCardSize;
  
  /** Default card configuration */
  cardConfig?: BlogArticleCardConfig;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Article click handler */
  onArticleClick?: (article: BlogArticle) => void;
  
  /** Author click handler */
  onAuthorClick?: (author: ArticleAuthor) => void;
  
  /** Tag click handler */
  onTagClick?: (tag: string) => void;
  
  /** Category click handler */
  onCategoryClick?: (category: string) => void;
  
  /** Bookmark toggle handler */
  onBookmarkToggle?: (article: BlogArticle, bookmarked: boolean) => void;
  
  /** Like toggle handler */
  onLikeToggle?: (article: BlogArticle, liked: boolean) => void;
  
  /** Share handler */
  onShare?: (article: BlogArticle) => void;
}

/**
 * Blog article list props
 */
export interface IBlogArticleListProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Articles list */
  articles: BlogArticle[];
  
  /** List variant */
  variant?: 'default' | 'compact' | 'detailed';
  
  /** Show featured articles */
  showFeatured?: boolean;
  
  /** Show pinned articles */
  showPinned?: boolean;
  
  /** Sort by */
  sortBy?: 'date' | 'title' | 'views' | 'likes' | 'comments';
  
  /** Sort order */
  sortOrder?: 'asc' | 'desc';
  
  /** Filter by category */
  filterByCategory?: string;
  
  /** Filter by tags */
  filterByTags?: string[];
  
  /** Filter by author */
  filterByAuthor?: string;
  
  /** Pagination */
  pagination?: {
    page: number;
    limit: number;
    total: number;
  };
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Article click handler */
  onArticleClick?: (article: BlogArticle) => void;
  
  /** Author click handler */
  onAuthorClick?: (author: ArticleAuthor) => void;
  
  /** Tag click handler */
  onTagClick?: (tag: string) => void;
  
  /** Category click handler */
  onCategoryClick?: (category: string) => void;
  
  /** Page change handler */
  onPageChange?: (page: number) => void;
}

/**
 * Article author component props
 */
export interface IArticleAuthorProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Author data */
  author: ArticleAuthor;
  
  /** Show avatar */
  showAvatar?: boolean;
  
  /** Show bio */
  showBio?: boolean;
  
  /** Show social links */
  showSocial?: boolean;
  
  /** Show verification badge */
  showVerification?: boolean;
  
  /** Avatar size */
  avatarSize?: 'sm' | 'md' | 'lg';
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Author click handler */
  onClick?: (author: ArticleAuthor) => void;
  
  /** Social link click handler */
  onSocialClick?: (platform: string, url: string) => void;
}
