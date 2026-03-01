/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ISearchResultsStyleConfig, SearchResultsVariant, SearchResultsLayout } from '../interfaces/ISearchResults';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for SearchResults component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ISearchResultsStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createSearchResultsStyles = (theme: ThemeTokens, config: ISearchResultsStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { padding: string; fontSize: string; gap: string; height: string; iconSize: string }> = {
    xs: { padding: '4px 8px', fontSize: theme.typography.fontSize.xs, gap: theme.spacing.xs, height: '24px', iconSize: '14px' },
    sm: { padding: '6px 12px', fontSize: theme.typography.fontSize.sm, gap: theme.spacing.xs, height: '32px', iconSize: '16px' },
    md: { padding: '8px 16px', fontSize: theme.typography.fontSize.base, gap: theme.spacing.sm, height: '40px', iconSize: '18px' },
    lg: { padding: '12px 20px', fontSize: theme.typography.fontSize.lg, gap: theme.spacing.sm, height: '48px', iconSize: '20px' },
    xl: { padding: '16px 24px', fontSize: theme.typography.fontSize.xl, gap: theme.spacing.md, height: '56px', iconSize: '24px' }
  };

  const variantColors = {
    default: {
      background: theme.colors.background.primary,
      border: theme.colors.border.light,
      hover: theme.colors.background.secondary,
      focus: theme.colors.brand[100],
      selected: theme.colors.brand[50],
      selectedBorder: theme.colors.brand[500],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.text.secondary,
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      error: theme.colors.semantic.error,
      info: theme.colors.brand[500]
    },
    primary: {
      background: theme.colors.brand[50],
      border: theme.colors.brand[200],
      hover: theme.colors.brand[100],
      focus: theme.colors.brand[200],
      selected: theme.colors.brand[100],
      selectedBorder: theme.colors.brand[600],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.brand[500],
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      error: theme.colors.semantic.error,
      info: theme.colors.brand[600]
    },
    secondary: {
      background: theme.colors.background.secondary,
      border: theme.colors.border.light,
      hover: theme.colors.background.tertiary,
      focus: theme.colors.semantic.success + '20',
      selected: theme.colors.semantic.success + '10',
      selectedBorder: theme.colors.semantic.success,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.semantic.success,
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      error: theme.colors.semantic.error,
      info: theme.colors.brand[500]
    },
    outline: {
      background: 'transparent',
      border: theme.colors.border.medium,
      hover: theme.colors.background.secondary,
      focus: theme.colors.brand[100],
      selected: theme.colors.brand[50],
      selectedBorder: theme.colors.brand[500],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.brand[500],
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      error: theme.colors.semantic.error,
      info: theme.colors.brand[500]
    },
    ghost: {
      background: 'transparent',
      border: 'transparent',
      hover: theme.colors.background.secondary,
      focus: theme.colors.brand[100],
      selected: theme.colors.brand[50],
      selectedBorder: theme.colors.brand[500],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.text.secondary,
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      error: theme.colors.semantic.error,
      info: theme.colors.brand[500]
    }
  };

  const colors = variantColors[config.variant || 'default'];
  const size = sizeMap[config.size || 'md'];

  // Layout styles
  const layoutStyles: Record<SearchResultsLayout, string> = {
    list: css`
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.sm};
    `,
    grid: css`
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: ${theme.spacing.md};
    `,
    masonry: css`
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      grid-auto-rows: max-content;
      gap: ${theme.spacing.md};
    `,
    carousel: css`
      display: flex;
      overflow-x: auto;
      gap: ${theme.spacing.md};
      scroll-snap-type: x mandatory;
      -webkit-overflow-scrolling: touch;
      
      &::-webkit-scrollbar {
        height: 8px;
      }
      
      &::-webkit-scrollbar-track {
        background: ${colors.border};
        border-radius: ${theme.radius.sm};
      }
      
      &::-webkit-scrollbar-thumb {
        background: ${colors.icon};
        border-radius: ${theme.radius.sm};
      }
    `
  };

  return css`
    .search-results {
      display: flex;
      flex-direction: column;
      width: 100%;
      position: relative;
      background: ${colors.background};
      border: 1px solid ${colors.border};
      border-radius: ${theme.radius.md};
      transition: all 0.2s ease;
      
      ${config.bordered ? css`
        border: 1px solid ${colors.border};
      ` : ''}
      
      ${config.disabled ? css`
        opacity: 0.5;
        pointer-events: none;
      ` : ''}
      
      &:hover {
        border-color: ${colors.hover};
      }
      
      &:focus-within {
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 2px ${colors.focus};
      }
      
      .search-results-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: ${size.padding};
        border-bottom: 1px solid ${colors.border};
        
        .search-results-info {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          font-size: ${size.fontSize};
          color: ${colors.textSecondary};
          
          .search-results-count {
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${colors.text};
          }
          
          .search-results-time {
            font-size: ${theme.typography.fontSize.sm};
          }
        }
        
        .search-results-actions {
          display: flex;
          gap: ${theme.spacing.sm};
          
          .search-results-button {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${colors.background};
            border: 1px solid ${colors.border};
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            color: ${colors.text};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover:not(:disabled) {
              background: ${colors.hover};
            }
            
            &:disabled {
              opacity: 0.5;
              cursor: not-allowed;
            }
          }
        }
      }
      
      .search-results-content {
        display: flex;
        flex: 1;
        position: relative;
        min-height: 200px;
        
        ${config.layout ? layoutStyles[config.layout] : ''}
        
        .search-results-item {
          display: flex;
          flex-direction: column;
          background: ${colors.background};
          border: 1px solid ${colors.border};
          border-radius: ${theme.radius.sm};
          padding: ${theme.spacing.md};
          cursor: pointer;
          transition: all 0.2s ease;
          scroll-snap-align: start;
          
          &:hover {
            background: ${colors.hover};
            border-color: ${colors.focus};
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          }
          
          &.selected {
            background: ${colors.selected};
            border-color: ${colors.selectedBorder};
          }
          
          &.highlighted {
            border-color: ${colors.info};
            box-shadow: 0 0 0 2px ${colors.focus};
          }
          
          .search-results-item-header {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            margin-bottom: ${theme.spacing.sm};
            
            .search-results-item-title {
              font-size: ${theme.typography.fontSize.lg};
              font-weight: ${theme.typography.fontWeight.semibold};
              color: ${colors.text};
              line-height: 1.4;
              margin: 0;
            }
            
            .search-results-item-type {
              display: flex;
              align-items: center;
              gap: ${theme.spacing.xs};
              padding: ${theme.spacing.xs} ${theme.spacing.sm};
              background: ${colors.info};
              color: ${theme.colors.text.inverse};
              border-radius: ${theme.radius.sm};
              font-size: ${theme.typography.fontSize.xs};
              font-weight: ${theme.typography.fontWeight.semibold};
              text-transform: uppercase;
            }
          }
          
          .search-results-item-content {
            display: flex;
            gap: ${theme.spacing.md};
            margin-bottom: ${theme.spacing.sm};
            
            .search-results-item-image {
              width: 60px;
              height: 60px;
              border-radius: ${theme.radius.sm};
              object-fit: cover;
              background: ${colors.border};
            }
            
            .search-results-item-description {
              flex: 1;
              font-size: ${theme.typography.fontSize.sm};
              color: ${colors.textSecondary};
              line-height: 1.5;
              margin: 0;
              
              /* Truncate text */
              display: -webkit-box;
              -webkit-line-clamp: 3;
              -webkit-box-orient: vertical;
              overflow: hidden;
            }
          }
          
          .search-results-item-footer {
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-size: ${theme.typography.fontSize.xs};
            color: ${colors.textSecondary};
            
            .search-results-item-meta {
              display: flex;
              align-items: center;
              gap: ${theme.spacing.sm};
              
              .search-results-item-category {
                padding: ${theme.spacing.xs} ${theme.spacing.sm};
                background: ${colors.border};
                border-radius: ${theme.radius.sm};
              }
              
              .search-results-item-score {
                display: flex;
                align-items: center;
                gap: ${theme.spacing.xs};
                color: ${colors.success};
              }
            }
            
            .search-results-item-timestamp {
              font-style: italic;
            }
          }
        }
      }
      
      .search-results-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: ${size.padding};
        border-top: 1px solid ${colors.border};
        
        .search-results-pagination {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          
          .search-results-pagination-button {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${colors.background};
            border: 1px solid ${colors.border};
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            color: ${colors.text};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover:not(:disabled) {
              background: ${colors.hover};
            }
            
            &:disabled {
              opacity: 0.5;
              cursor: not-allowed;
            }
            
            &.active {
              background: ${colors.info};
              color: ${theme.colors.text.inverse};
              border-color: ${colors.info};
            }
          }
        }
        
        .search-results-load-more {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          background: ${colors.info};
          color: ${theme.colors.text.inverse};
          border: none;
          border-radius: ${theme.radius.sm};
          font-size: ${theme.typography.fontSize.sm};
          cursor: pointer;
          transition: all 0.2s ease;
          
          &:hover:not(:disabled) {
            background: ${colors.hover};
          }
          
          &:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }
        }
      }
    }
    
    .search-results-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .search-results-error {
      margin-top: ${theme.spacing.xs};
      font-size: ${theme.typography.fontSize.sm};
      color: ${colors.error};
      line-height: 1.4;
    }
    
    .search-results-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
      text-align: center;
      
      .search-results-empty-icon {
        font-size: ${theme.typography.fontSize.xl};
        margin-bottom: ${theme.spacing.sm};
        opacity: 0.5;
      }
      
      .search-results-empty-text {
        margin-bottom: ${theme.spacing.sm};
      }
    }
  `;
};

/**
 * Creates responsive styles for SearchResults
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .search-results {
      .search-results-header {
        padding: ${theme.spacing.sm};
        flex-direction: column;
        gap: ${theme.spacing.sm};
        
        .search-results-info {
          font-size: ${theme.typography.fontSize.sm};
        }
        
        .search-results-actions {
          width: 100%;
          justify-content: center;
          
          .search-results-button {
            flex: 1;
          }
        }
      }
      
      .search-results-content {
        min-height: 150px;
        
        .search-results-item {
          padding: ${theme.spacing.sm};
          
          .search-results-item-header {
            .search-results-item-title {
              font-size: ${theme.typography.fontSize.base};
            }
          }
          
          .search-results-item-content {
            .search-results-item-image {
              width: 40px;
              height: 40px;
            }
            
            .search-results-item-description {
              font-size: ${theme.typography.fontSize.xs};
            }
          }
        }
      }
      
      .search-results-footer {
        padding: ${theme.spacing.sm};
        flex-direction: column;
        gap: ${theme.spacing.sm};
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .search-results {
      .search-results-content {
        .search-results-item {
          .search-results-item-header {
            flex-direction: column;
            align-items: flex-start;
            gap: ${theme.spacing.xs};
          }
          
          .search-results-item-content {
            flex-direction: column;
            gap: ${theme.spacing.sm};
          }
          
          .search-results-item-footer {
            flex-direction: column;
            align-items: flex-start;
            gap: ${theme.spacing.xs};
          }
        }
      }
    }
  }
`;

/**
 * Creates animation keyframes for search results
 * @returns {string} CSS string for animations
 */
export const createSearchResultsAnimations = (): string => css`
  @keyframes search-results-fade-in {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes search-results-slide-in {
    from {
      opacity: 0;
      transform: translateX(-20px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes search-results-highlight {
    0%, 100% {
      background-color: transparent;
    }
    50% {
      background-color: rgba(59, 130, 246, 0.1);
    }
  }
  
  @keyframes search-results-loading-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  @keyframes search-results-pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
`;
