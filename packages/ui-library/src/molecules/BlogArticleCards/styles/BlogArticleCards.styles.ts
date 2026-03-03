/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  BlogArticleCardType, 
  BlogArticleCardVariant,
  BlogArticleCardSize 
} from '../interfaces/BlogArticleCards.types';

/**
 * Creates blog article card styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Blog article card configuration options
 * @returns {string} CSS class name
 */
export const createBlogArticleCardStyles = (
  theme: ThemeTokens,
  options: {
    type?: BlogArticleCardType;
    variant?: BlogArticleCardVariant;
    size?: BlogArticleCardSize;
    clickable?: boolean;
    hoverEffects?: boolean;
    hovered?: boolean;
    focused?: boolean;
  } = {}
): string => css`
  /* Blog article card container */
  position: relative;
  background: ${theme.colors.background.primary};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.radius.lg};
  overflow: hidden;
  transition: all 0.3s ease;
  cursor: ${options.clickable ? 'pointer' : 'default'};
  
  /* Size variations */
  ${options.size === 'sm' && css`
    min-height: 200px;
  `}
  
  ${options.size === 'md' && css`
    min-height: 300px;
  `}
  
  ${options.size === 'lg' && css`
    min-height: 400px;
  `}
  
  ${options.size === 'xl' && css`
    min-height: 500px;
  `}
  
  /* Type variations */
  ${options.type === 'featured' && css`
    border: 2px solid ${theme.colors.brand?.['500'] || '#3b82f6'};
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  `}
  
  ${options.type === 'compact' && css`
    display: flex;
    align-items: center;
    gap: ${theme.spacing.md};
    min-height: 120px;
    padding: ${theme.spacing.md};
  `}
  
  ${options.type === 'minimal' && css`
    border: none;
    background: transparent;
    padding: 0;
  `}
  
  ${options.type === 'detailed' && css`
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  `}
  
  /* Variant styles */
  ${options.variant === 'primary' && css`
    border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
    background: linear-gradient(135deg, ${theme.colors.brand?.['50'] || '#dbeafe'}, ${theme.colors.brand?.['500'] || '#3b82f6'});
    color: ${theme.colors.text.inverse || '#ffffff'};
  `}
  
  ${options.variant === 'secondary' && css`
    background: ${theme.colors.background.secondary};
    border-color: ${theme.colors.border.secondary};
  `}
  
  ${options.variant === 'success' && css`
    border-color: ${theme.colors.semantic?.success || '#10b981'};
    background: linear-gradient(135deg, ${theme.colors.semantic?.success || '#10b981'}20, ${theme.colors.semantic?.success || '#10b981'});
    color: ${theme.colors.text.inverse || '#ffffff'};
  `}
  
  ${options.variant === 'warning' && css`
    border-color: ${theme.colors.semantic?.warning || '#f59e0b'};
    background: linear-gradient(135deg, ${theme.colors.semantic?.warning || '#fef3c7'}, ${theme.colors.semantic?.warning || '#f59e0b'});
    color: ${theme.colors.text.inverse || '#ffffff'};
  `}
  
  ${options.variant === 'danger' && css`
    border-color: ${theme.colors.semantic?.error || '#ef4444'};
    background: linear-gradient(135deg, ${theme.colors.semantic?.error || '#fef2f2'}, ${theme.colors.semantic?.error || '#ef4444'});
    color: ${theme.colors.text.inverse || '#ffffff'};
  `}
  
  ${options.variant === 'info' && css`
    border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
    background: linear-gradient(135deg, ${theme.colors.brand?.['100'] || '#dbeafe'}, ${theme.colors.brand?.['500'] || '#3b82f6'});
    color: ${theme.colors.text.inverse || '#ffffff'};
  `}
  
  /* State styles */
  ${options.hovered && options.hoverEffects && css`
    transform: translateY(-4px);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.15);
  `}
  
  ${options.focused && options.clickable && css`
    outline: 2px solid ${theme.colors.brand?.['500'] || '#3b82f6'};
    outline-offset: 2px;
  `}
`;

/**
 * Creates article image styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Article image configuration options
 * @returns {string} CSS class name
 */
export const createArticleImageStyles = (
  theme: ThemeTokens,
  options: {
    size?: BlogArticleCardSize;
    type?: BlogArticleCardType;
    loaded?: boolean;
    error?: boolean;
  } = {}
): string => css`
  /* Article image container */
  position: relative;
  width: 100%;
  overflow: hidden;
  
  /* Type variations */
  ${options.type === 'compact' && css`
    width: 120px;
    height: 120px;
    flex-shrink: 0;
  `}
  
  ${options.type === 'minimal' && css`
    width: 80px;
    height: 80px;
    border-radius: ${theme.radius.md};
  `}
  
  ${options.type !== 'compact' && options.type !== 'minimal' && css`
    height: ${getImageHeight(options.size || 'md')};
  `}
  
  /* Image styles */
  .article-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
    
    &:hover {
      transform: scale(1.05);
    }
  }
  
  /* Loading state */
  ${!options.loaded && css`
    background: ${theme.colors.background.secondary};
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${theme.colors.text.secondary};
    font-size: 2rem;
  `}
  
  /* Error state */
  ${options.error && css`
    background: ${theme.colors.background.disabled || '#f3f4f6'};
    color: ${theme.colors.text.disabled || '#9ca3af'};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
  `}
`;

/**
 * Creates article content styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Article content configuration options
 * @returns {string} CSS class name
 */
export const createArticleContentStyles = (
  theme: ThemeTokens,
  options: {
    type?: BlogArticleCardType;
    variant?: BlogArticleCardVariant;
  } = {}
): string => css`
  /* Article content container */
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  padding: ${options.type === 'compact' ? 0 : theme.spacing.md};
  flex: 1;
  
  /* Article title */
  .article-title {
    font-size: ${getArticleTitleSize(options.type || 'default')};
    font-weight: ${theme.typography.fontWeight.semibold};
    color: ${getArticleTextColor(theme, options.variant || 'default')};
    line-height: 1.3;
    margin: 0;
    
    &:hover {
      color: ${theme.colors.brand?.['500'] || '#3b82f6'};
    }
  }
  
  /* Article excerpt */
  .article-excerpt {
    font-size: ${theme.typography.fontSize.sm};
    color: ${getArticleSecondaryTextColor(theme, options.variant || 'default')};
    line-height: 1.6;
    margin: 0;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  
  /* Article metadata */
  .article-metadata {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.md};
    font-size: ${theme.typography.fontSize.xs};
    color: ${getArticleSecondaryTextColor(theme, options.variant || 'default')};
    margin-top: auto;
  }
  
  /* Article tags */
  .article-tags {
    display: flex;
    flex-wrap: wrap;
    gap: ${theme.spacing.xs};
    margin-top: ${theme.spacing.sm};
  }
  
  .tag {
    background: ${theme.colors.background.secondary};
    color: ${theme.colors.text.secondary};
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    border-radius: ${theme.radius.sm};
    font-size: ${theme.typography.fontSize.xs};
    font-weight: ${theme.typography.fontWeight.medium};
    cursor: pointer;
    transition: all 0.2s ease;
    
    &:hover {
      background: ${theme.colors.brand?.['500'] || '#3b82f6'};
      color: ${theme.colors.text.inverse || '#ffffff'};
    }
  }
`;

/**
 * Creates article author styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Article author configuration options
 * @returns {string} CSS class name
 */
export const createArticleAuthorStyles = (
  theme: ThemeTokens,
  options: {
    size?: 'sm' | 'md' | 'lg';
    showAvatar?: boolean;
    showBio?: boolean;
    showVerification?: boolean;
  } = {}
): string => css`
  /* Article author container */
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  
  /* Author avatar */
  ${options.showAvatar && css`
    .author-avatar {
      width: ${getAuthorAvatarSize(options.size || 'md')};
      height: ${getAuthorAvatarSize(options.size || 'md')};
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid ${theme.colors.border.primary};
    }
  `}
  
  /* Author info */
  .author-info {
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.xs};
    
    .author-name {
      font-size: ${theme.typography.fontSize.sm};
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${theme.colors.text.primary};
      cursor: pointer;
      
      &:hover {
        color: ${theme.colors.brand?.['500'] || '#3b82f6'};
      }
    }
    
    .author-role {
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.secondary};
    }
    
    .author-bio {
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.secondary};
      line-height: 1.4;
    }
  `}
  
  /* Verification badge */
  ${options.showVerification && css`
    .verification-badge {
      width: 16px;
      height: 16px;
      background: ${theme.colors.semantic?.success || '#10b981'};
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 10px;
      margin-left: ${theme.spacing.xs};
    }
  `}
`;

/**
 * Creates article actions styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Article actions configuration options
 * @returns {string} CSS class name
 */
export const createArticleActionsStyles = (
  theme: ThemeTokens,
  options: {
    variant?: BlogArticleCardVariant;
  } = {}
): string => css`
  /* Article actions container */
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  margin-top: ${theme.spacing.md};
  padding-top: ${theme.spacing.md};
  border-top: 1px solid ${theme.colors.border.primary};
  
  /* Action button */
  .action-button {
    background: none;
    border: none;
    color: ${getArticleSecondaryTextColor(theme, options.variant || 'default')};
    cursor: pointer;
    padding: ${theme.spacing.xs};
    border-radius: ${theme.radius.sm};
    display: flex;
    align-items: center;
    gap: ${theme.spacing.xs};
    font-size: ${theme.typography.fontSize.xs};
    transition: all 0.2s ease;
    
    &:hover {
      background: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
    }
    
    &.active {
      color: ${theme.colors.brand?.['500'] || '#3b82f6'};
    }
  }
`;

/**
 * Creates blog article grid styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Grid configuration options
 * @returns {string} CSS class name
 */
export const createBlogArticleGridStyles = (
  theme: ThemeTokens,
  options: {
    columns?: number;
    gap?: 'sm' | 'md' | 'lg';
    responsive?: boolean;
  } = {}
): string => css`
  /* Blog article grid container */
  display: grid;
  gap: ${getBlogArticleGridGap(theme, options.gap || 'md')};
  grid-template-columns: repeat(${options.columns || 3}, 1fr);
  
  /* Responsive styles */
  ${options.responsive && css`
    @media (max-width: ${theme.breakpoints.sm}) {
      grid-template-columns: 1fr;
      gap: ${theme.spacing.sm};
    }
    
    @media (max-width: ${theme.breakpoints.md}) {
      grid-template-columns: repeat(2, 1fr);
      gap: ${theme.spacing.md};
    }
    
    @media (max-width: ${theme.breakpoints.lg}) {
      grid-template-columns: repeat(3, 1fr);
      gap: ${theme.spacing.lg};
    }
  `}
`;

/* Utility functions */
const getImageHeight = (size: BlogArticleCardSize): string => {
  const heightMap: Record<BlogArticleCardSize, string> = {
    sm: '150px',
    md: '200px',
    lg: '250px',
    xl: '300px'
  };
  return heightMap[size] || heightMap.md;
};

const getArticleTitleSize = (type: BlogArticleCardType): string => {
  const sizeMap: Record<BlogArticleCardType, string> = {
    default: '1.25rem',
    featured: '1.5rem',
    compact: '1rem',
    minimal: '0.875rem',
    detailed: '1.375rem'
  };
  return sizeMap[type] || sizeMap.default;
};

const getArticleTextColor = (theme: ThemeTokens, variant: BlogArticleCardVariant): string => {
  const colorMap: Record<BlogArticleCardVariant, string> = {
    primary: theme.colors.text.inverse || '#ffffff',
    secondary: theme.colors.text.primary,
    success: theme.colors.text.inverse || '#ffffff',
    warning: theme.colors.text.inverse || '#ffffff',
    danger: theme.colors.text.inverse || '#ffffff',
    info: theme.colors.text.inverse || '#ffffff',
    default: theme.colors.text.primary
  };
  return colorMap[variant] || colorMap.default;
};

const getArticleSecondaryTextColor = (theme: ThemeTokens, variant: BlogArticleCardVariant): string => {
  const colorMap: Record<BlogArticleCardVariant, string> = {
    primary: theme.colors.text.inverse || '#ffffff',
    secondary: theme.colors.text.secondary,
    success: theme.colors.text.inverse || '#ffffff',
    warning: theme.colors.text.inverse || '#ffffff',
    danger: theme.colors.text.inverse || '#ffffff',
    info: theme.colors.text.inverse || '#ffffff',
    default: theme.colors.text.secondary
  };
  return colorMap[variant] || colorMap.default;
};

const getAuthorAvatarSize = (size: 'sm' | 'md' | 'lg'): string => {
  const sizeMap: Record<'sm' | 'md' | 'lg', string> = {
    sm: '32px',
    md: '40px',
    lg: '48px'
  };
  return sizeMap[size] || sizeMap.md;
};

const getBlogArticleGridGap = (theme: ThemeTokens, gap: string): string => {
  const gapMap: Record<string, string> = {
    sm: theme.spacing.sm || '8px',
    md: theme.spacing.md || '16px',
    lg: theme.spacing.lg || '24px'
  };
  return gapMap[gap] || gapMap.md;
};
