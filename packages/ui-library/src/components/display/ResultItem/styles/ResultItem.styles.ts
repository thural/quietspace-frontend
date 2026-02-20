/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

export const getTypeIcon = (type: string): string => {
    const icons = {
        user: '👤',
        post: '📝',
        content: '📄',
        page: '📃',
        file: '📁',
        generic: '📎'
    };

    return icons[type as keyof typeof icons] || icons.generic;
};

export const getTypeColor = (theme: ThemeTokens, type: string): string => {
    const colors = {
        user: theme.colors.brand?.[500] || '#3b82f6',
        post: '#10b981',
        content: '#f59e0b',
        page: '#8b5cf6',
        file: '#ef4444',
        generic: theme.colors.text.secondary
    };

    return colors[type as keyof typeof colors] || colors.generic;
};

export const createResultItemStyles = (
    theme: ThemeTokens,
    options: {
        variant?: 'default' | 'compact' | 'detailed' | 'card';
        hovered?: boolean;
    } = {}
): string => {
    const { variant = 'default', hovered = false } = options;

    return css`
    display: flex;
    align-items: flex-start;
    padding: ${theme.spacing.md};
    border-radius: ${theme.radius.sm};
    border: ${theme.border.sm} solid ${theme.colors.border.light};
    background-color: ${theme.colors.background.primary};
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    cursor: pointer;
    
    ${hovered && css`
      border-color: ${theme.colors.border.dark};
      box-shadow: ${theme.shadows.md};
      transform: translateY(-1px);
    `}
    
    ${variant === 'compact' && css`
      padding: ${theme.spacing.sm};
      gap: ${theme.spacing.sm};
    `}
    
    ${variant === 'card' && css`
      flex-direction: column;
      box-shadow: ${theme.shadows.sm};
      
      &:hover {
        box-shadow: ${theme.shadows.lg};
      }
    `}
  `;
};

export const createThumbnailStyles = (
    theme: ThemeTokens,
    options: {
        variant?: 'default' | 'compact' | 'detailed' | 'card';
        showThumbnail?: boolean;
    } = {}
): string => {
    const { variant = 'default', showThumbnail = true } = options;

    if (!showThumbnail) return css`display: none;`;

    const sizeMap = {
        default: theme.spacing.xl,
        compact: theme.spacing.lg,
        detailed: theme.spacing['3xl'],
        card: '100%'
    };

    return css`
    width: ${sizeMap[variant]};
    height: ${sizeMap[variant]};
    border-radius: ${theme.radius.sm};
    object-fit: cover;
    background-color: ${theme.colors.background.secondary};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${theme.typography.fontSize['2xl']};
    color: ${theme.colors.text.secondary};
    flex-shrink: 0;
    
    ${variant === 'card' && css`
      height: ${theme.spacing['3xl']};
      margin-bottom: ${theme.spacing.md};
    `}
  `;
};

export const createContentStyles = (
    theme: ThemeTokens,
    options: {
        variant?: 'default' | 'compact' | 'detailed' | 'card';
        showThumbnail?: boolean;
    } = {}
): string => {
    const { variant = 'default', showThumbnail = true } = options;

    return css`
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.xs};
    min-width: 0;
    
    ${variant === 'card' && css`
      gap: ${theme.spacing.sm};
    `}
    
    ${!showThumbnail && variant !== 'card' && css`
      margin-left: 0;
    `}
  `;
};

export const createTitleStyles = (
    theme: ThemeTokens,
    variant: 'default' | 'compact' | 'detailed' | 'card'
): string => {
    const sizeMap = {
        default: theme.typography.fontSize.base,
        compact: theme.typography.fontSize.sm,
        detailed: theme.typography.fontSize.lg,
        card: theme.typography.fontSize.base
    };

    const weightMap = {
        default: theme.typography.fontWeight.semibold,
        compact: theme.typography.fontWeight.semibold,
        detailed: theme.typography.fontWeight.bold,
        card: theme.typography.fontWeight.semibold
    };

    return css`
    font-size: ${sizeMap[variant]};
    font-weight: ${weightMap[variant]};
    color: ${theme.colors.text.primary};
    line-height: 1.4;
    margin: 0;
    
    &:hover {
      color: ${theme.colors.brand?.[500] || '#3b82f6'};
    }
  `;
};

export const createDescriptionStyles = (
    theme: ThemeTokens,
    variant: 'default' | 'compact' | 'detailed' | 'card'
): string => {
    const sizeMap = {
        default: theme.typography.fontSize.sm,
        compact: theme.typography.fontSize.xs,
        detailed: theme.typography.fontSize.base,
        card: theme.typography.fontSize.sm
    };

    return css`
    font-size: ${sizeMap[variant]};
    color: ${theme.colors.text.secondary};
    line-height: 1.5;
    margin: 0;
    
    ${variant === 'compact' && css`
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    `}
  `;
};

export const createAuthorStyles = (
    theme: ThemeTokens,
    variant: 'default' | 'compact' | 'detailed' | 'card'
): string => {
    const sizeMap = {
        default: theme.typography.fontSize.xs,
        compact: theme.typography.fontSize.xs,
        detailed: theme.typography.fontSize.sm,
        card: theme.typography.fontSize.xs
    };

    return css`
    display: flex;
    align-items: center;
    gap: ${theme.spacing.xs};
    font-size: ${sizeMap[variant]};
    color: ${theme.colors.text.secondary};
    
    .author-avatar {
      width: ${theme.spacing.lg};
      height: ${theme.spacing.lg};
      border-radius: ${theme.radius.full};
      object-fit: cover;
    }
    
    .author-name {
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${theme.colors.text.primary};
    }
    
    .author-username {
      color: ${theme.colors.text.secondary};
    }
  `;
};

export const createMetadataStyles = (
    theme: ThemeTokens,
    variant: 'default' | 'compact' | 'detailed' | 'card'
): string => {
    const sizeMap = {
        default: theme.typography.fontSize.xs,
        compact: theme.typography.fontSize.xs,
        detailed: theme.typography.fontSize.sm,
        card: theme.typography.fontSize.xs
    };

    return css`
    display: flex;
    align-items: center;
    gap: ${theme.spacing.md};
    font-size: ${sizeMap[variant]};
    color: ${theme.colors.text.secondary};
    flex-wrap: wrap;
    
    .metadata-item {
      display: flex;
      align-items: center;
      gap: ${theme.spacing.xs};
    }
    
    .metadata-separator {
      color: ${theme.colors.border.dark};
    }
  `;
};
