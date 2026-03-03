/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  TOCVariant, 
  TOCSize,
  TOCPosition,
  TOCItemLevel 
} from '../interfaces/TableOfContents.types';

/**
 * Creates table of contents styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - TOC configuration options
 * @returns {string} CSS class name
 */
export const createTableOfContentsStyles = (
  theme: ThemeTokens,
  options: {
    variant?: TOCVariant;
    size?: TOCSize;
    position?: TOCPosition;
    isSearchActive?: boolean;
  } = {}
): string => css`
  /* TOC container */
  position: relative;
  background: ${theme.colors.background.primary};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.radius.lg};
  padding: ${getTOCPadding(options.variant || 'default', options.size || 'md')};
  max-height: ${getTOCMaxHeight(options.variant || 'default')};
  overflow-y: auto;
  transition: all 0.3s ease;
  
  /* Position styles */
  ${options.position === 'floating' && css`
    position: fixed;
    top: 50%;
    transform: translateY(-50%);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
    z-index: 1000;
  `}
  
  ${options.position === 'sidebar' && css`
    position: sticky;
    top: 0;
    height: 100vh;
    overflow-y: auto;
  `}
  
  /* Variant styles */
  ${options.variant === 'minimal' && css`
    border: none;
    background: transparent;
    padding: 0;
    max-height: none;
  `}
  
  ${options.variant === 'detailed' && css`
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  `}
  
  ${options.variant === 'sidebar' && css`
    border: none;
    border-right: 1px solid ${theme.colors.border.primary};
    border-radius: 0;
    padding: ${theme.spacing.lg};
  `}
  
  ${options.variant === 'floating' && css`
    background: ${theme.colors.background.primary};
    backdrop-filter: blur(10px);
    background: rgba(255, 255, 255, 0.95);
  `}
  
  /* Size variations */
  ${options.size === 'sm' && css`
    padding: ${theme.spacing.sm};
    
    .toc-item {
      padding: ${theme.spacing.xs} ${theme.spacing.sm};
      font-size: ${theme.typography.fontSize.sm};
    }
  `}
  
  ${options.size === 'lg' && css`
    padding: ${theme.spacing.xl};
    
    .toc-item {
      padding: ${theme.spacing.md} ${theme.spacing.lg};
      font-size: ${theme.typography.fontSize.lg};
    }
  `}
`;

/**
 * Creates TOC item styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - TOC item configuration options
 * @returns {string} CSS class name
 */
export const createTOCItemStyles = (
  theme: ThemeTokens,
  options: {
    level: TOCItemLevel;
    active?: boolean;
    expanded?: boolean;
    showProgress?: boolean;
    showNumbers?: boolean;
    showIcons?: boolean;
    showBadges?: boolean;
    showExpandCollapse?: boolean;
  } = {}
): string => css`
  /* TOC item container */
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  padding: ${getTOCItemPadding(options.level)};
  margin: 0;
  border: none;
  background: transparent;
  color: ${options.active ? theme.colors.brand?.['500'] || '#3b82f6' : theme.colors.text.primary};
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  border-radius: ${theme.radius.md};
  
  /* Level-based indentation */
  padding-left: ${getTOCItemIndent(options.level)};
  
  /* Active state */
  ${options.active && css`
    background: ${theme.colors.brand?.['50'] || '#dbeafe'};
    color: ${theme.colors.brand?.['600'] || '#2563eb'};
    font-weight: ${theme.typography.fontWeight.semibold};
    
    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 3px;
      background: ${theme.colors.brand?.['500'] || '#3b82f6'};
      border-radius: 0 ${theme.radius.sm} ${theme.radius.sm} 0;
    }
  `}
  
  /* Hover state */
  &:hover {
    background: ${theme.colors.background.secondary};
    color: ${theme.colors.brand?.['500'] || '#3b82f6'};
  }
  
  /* Item content */
  .toc-item-content {
    flex: 1;
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};
    min-width: 0;
  }
  
  /* Item title */
  .toc-item-title {
    flex: 1;
    font-size: ${getTOCItemFontSize(options.level)};
    font-weight: options.active ? theme.typography.fontWeight.semibold : theme.typography.fontWeight.medium};
    line-height: 1.4;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  
  /* Item number */
  ${options.showNumbers && css`
    .toc-item-number {
      flex-shrink: 0;
      font-size: ${theme.typography.fontSize.xs};
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${options.active ? theme.colors.brand?.['500'] || '#3b82f6' : theme.colors.text.secondary};
      min-width: 20px;
      text-align: right;
    }
  `}
  
  /* Item icon */
  ${options.showIcons && css`
    .toc-item-icon {
      flex-shrink: 0;
      font-size: ${theme.typography.fontSize.sm};
      color: ${options.active ? theme.colors.brand?.['500'] || '#3b82f6' : theme.colors.text.secondary};
    }
  `}
  
  /* Item badge */
  ${options.showBadges && css`
    .toc-item-badge {
      flex-shrink: 0;
      background: ${theme.colors.brand?.['500'] || '#3b82f6'};
      color: ${theme.colors.text.inverse || '#ffffff'};
      font-size: ${theme.typography.fontSize.xs};
      font-weight: ${theme.typography.fontWeight.medium};
      padding: ${theme.spacing.xs} ${theme.spacing.sm};
      border-radius: ${theme.radius.full};
      min-width: 20px;
      text-align: center;
    }
  `}
  
  /* Progress indicator */
  ${options.showProgress && css`
    .toc-item-progress {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 2px;
      background: ${theme.colors.background.secondary};
      border-radius: ${theme.radius.full};
      overflow: hidden;
      
      .progress-fill {
        height: 100%;
        background: ${theme.colors.brand?.['500'] || '#3b82f6'};
        border-radius: ${theme.radius.full};
        transition: width 0.3s ease;
      }
    }
  `}
  
  /* Expand/Collapse button */
  ${options.showExpandCollapse && css`
    .toc-item-expand {
      flex-shrink: 0;
      background: none;
      border: none;
      color: ${theme.colors.text.secondary};
      cursor: pointer;
      padding: ${theme.spacing.xs};
      border-radius: ${theme.radius.sm};
      transition: all 0.2s ease;
      font-size: ${theme.typography.fontSize.sm};
      
      &:hover {
        background: ${theme.colors.background.secondary};
        color: ${theme.colors.text.primary};
      }
      
      &.expanded {
        transform: rotate(90deg);
      }
    }
  `}
`;

/**
 * Creates TOC search styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Search configuration options
 * @returns {string} CSS class name
 */
export const createTOCSearchStyles = (
  theme: ThemeTokens,
  options: {
    active?: boolean;
  } = {}
): string => css`
  /* Search container */
  position: relative;
  margin-bottom: ${theme.spacing.md};
  
  /* Search input */
  .search-input {
    width: 100%;
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    border: 1px solid ${theme.colors.border.primary};
    border-radius: ${theme.radius.md};
    font-size: ${theme.typography.fontSize.sm};
    background: ${theme.colors.background.primary};
    color: ${theme.colors.text.primary};
    transition: all 0.2s ease;
    
    &:focus {
      outline: none;
      border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }
    
    &::placeholder {
      color: ${theme.colors.text.secondary};
    }
  }
  
  /* Search icon */
  .search-icon {
    position: absolute;
    left: ${theme.spacing.sm};
    top: 50%;
    transform: translateY(-50%);
    color: ${theme.colors.text.secondary};
    font-size: ${theme.typography.fontSize.sm};
  }
  
  /* Clear button */
  .search-clear {
    position: absolute;
    right: ${theme.spacing.sm};
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    color: ${theme.colors.text.secondary};
    cursor: pointer;
    padding: ${theme.spacing.xs};
    border-radius: ${theme.radius.sm};
    transition: all 0.2s ease;
    
    &:hover {
      background: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
    }
  }
  
  /* Search results */
  ${options.active && css`
    .search-results {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      background: ${theme.colors.background.primary};
      border: 1px solid ${theme.colors.border.primary};
      border-radius: ${theme.radius.md};
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      max-height: 200px;
      overflow-y: auto;
      z-index: 10;
      
      .search-result-item {
        padding: ${theme.spacing.sm} ${theme.spacing.md};
        border-bottom: 1px solid ${theme.colors.border.primary};
        cursor: pointer;
        transition: all 0.2s ease;
        
        &:last-child {
          border-bottom: none;
        }
        
        &:hover {
          background: ${theme.colors.background.secondary};
        }
        
        .result-title {
          font-size: ${theme.typography.fontSize.sm};
          font-weight: ${theme.typography.fontWeight.medium};
          color: ${theme.colors.text.primary};
          margin-bottom: ${theme.spacing.xs};
        }
        
        .result-level {
          font-size: ${theme.typography.fontSize.xs};
          color: ${theme.colors.text.secondary};
        }
      }
    }
  `}
`;

/**
 * Creates TOC progress styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Progress configuration options
 * @returns {string} CSS class name
 */
export const createTOCProgressStyles = (
  theme: ThemeTokens,
  options: {
    size?: 'sm' | 'md' | 'lg';
    showPercentage?: boolean;
    color?: string;
  } = {}
): string => css`
  /* Progress container */
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: ${options.size === 'sm' ? '2px' : options.size === 'lg' ? '4px' : '3px'};
  background: ${theme.colors.background.secondary};
  z-index: 1000;
  
  /* Progress fill */
  .progress-fill {
    height: 100%;
    background: ${options.color || theme.colors.brand?.['500'] || '#3b82f6'};
    transition: width 0.3s ease;
  }
  
  /* Progress percentage */
  ${options.showPercentage && css`
    position: fixed;
    top: ${options.size === 'sm' ? '8px' : options.size === 'lg' ? '16px' : '12px'};
    right: ${theme.spacing.md};
    background: ${theme.colors.brand?.['500'] || '#3b82f6'};
    color: ${theme.colors.text.inverse || '#ffffff'};
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    border-radius: ${theme.radius.md};
    font-size: ${theme.typography.fontSize.xs};
    font-weight: ${theme.typography.fontWeight.medium};
    z-index: 1001;
  `}
`;

/**
 * Creates navigation tree styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Navigation tree configuration options
 * @returns {string} CSS class name
 */
export const createNavigationTreeStyles = (
  theme: ThemeTokens,
  options: {
    showProgress?: boolean;
    showNumbers?: boolean;
    showIcons?: boolean;
    showBadges?: boolean;
    maxDepth?: number;
  } = {}
): string => css`
  /* Navigation tree container */
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  
  /* Tree item */
  .tree-item {
    display: flex;
    flex-direction: column;
    
    .tree-item-content {
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};
    }
    
    .tree-children {
      margin-left: ${theme.spacing.lg};
      margin-top: ${theme.spacing.xs};
    }
  }
  
  /* Tree item indentation based on depth */
  .tree-item[data-level="2"] .tree-children {
    margin-left: ${theme.spacing.xl};
  }
  
  .tree-item[data-level="3"] .tree-children {
    margin-left: ${theme.spacing['2xl']};
  }
  
  .tree-item[data-level="4"] .tree-children {
    margin-left: ${theme.spacing['3xl']};
  }
  
  .tree-item[data-level="5"] .tree-children {
    margin-left: ${theme.spacing['4xl']};
  }
  
  .tree-item[data-level="6"] .tree-children {
    margin-left: ${theme.spacing['5xl']};
  }
`;

/* Utility functions */
const getTOCPadding = (variant: TOCVariant, size: TOCSize): string => {
  const paddingMap: Record<TOCVariant, Record<TOCSize, string>> = {
    default: {
      sm: '1rem',
      md: '1.5rem',
      lg: '2rem'
    },
    minimal: {
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem'
    },
    detailed: {
      sm: '1.5rem',
      md: '2rem',
      lg: '2.5rem'
    },
    sidebar: {
      sm: '1rem',
      md: '1.5rem',
      lg: '2rem'
    },
    floating: {
      sm: '1rem',
      md: '1.5rem',
      lg: '2rem'
    }
  };
  return paddingMap[variant]?.[size] || paddingMap.default.md;
};

const getTOCMaxHeight = (variant: TOCVariant): string => {
  const heightMap: Record<TOCVariant, string> = {
    default: '400px',
    minimal: 'none',
    detailed: '500px',
    sidebar: '100vh',
    floating: '600px'
  };
  return heightMap[variant] || heightMap.default;
};

const getTOCItemPadding = (level: TOCItemLevel): string => {
  const paddingMap: Record<TOCItemLevel, string> = {
    1: '0.75rem 1rem',
    2: '0.75rem 1rem 0.75rem 2rem',
    3: '0.75rem 1rem 0.75rem 3rem',
    4: '0.75rem 1rem 0.75rem 4rem',
    5: '0.75rem 1rem 0.75rem 5rem',
    6: '0.75rem 1rem 0.75rem 6rem'
  };
  return paddingMap[level] || paddingMap[1];
};

const getTOCItemIndent = (level: TOCItemLevel): string => {
  const indentMap: Record<TOCItemLevel, string> = {
    1: '1rem',
    2: '2rem',
    3: '3rem',
    4: '4rem',
    5: '5rem',
    6: '6rem'
  };
  return indentMap[level] || indentMap[1];
};

const getTOCItemFontSize = (level: TOCItemLevel): string => {
  const fontSizeMap: Record<TOCItemLevel, string> = {
    1: '1rem',
    2: '0.9rem',
    3: '0.8rem',
    4: '0.75rem',
    5: '0.7rem',
    6: '0.65rem'
  };
  return fontSizeMap[level] || fontSizeMap[1];
};
