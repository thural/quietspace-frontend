/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  FAQVariant, 
  FAQSize,
  FAQItemType,
  FAQItemStatus,
  FAQSearchMode 
} from '../interfaces/FAQComponents.types';

/**
 * Creates FAQ component styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - FAQ configuration options
 * @returns {string} CSS class name
 */
export const createFAQStyles = (
  theme: ThemeTokens,
  options: {
    variant?: FAQVariant;
    size?: FAQSize;
    isSearchActive?: boolean;
  } = {}
): string => css`
  /* FAQ container */
  position: relative;
  background: ${theme.colors.background.primary};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.radius.lg};
  padding: ${getFAQPadding(options.variant || 'default', options.size || 'md')};
  transition: all 0.3s ease;
  
  /* Variant styles */
  ${options.variant === 'minimal' && css`
    border: none;
    background: transparent;
    padding: 0;
  `}
  
  ${options.variant === 'detailed' && css`
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  `}
  
  ${options.variant === 'sidebar' && css`
    border: none;
    border-right: 1px solid ${theme.colors.border.primary};
    border-radius: 0;
    padding: ${theme.spacing.lg};
    height: 100vh;
    overflow-y: auto;
  `}
  
  ${options.variant === 'card' && css`
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  `}
  
  /* Size variations */
  ${options.size === 'sm' && css`
    padding: ${theme.spacing.sm};
    
    .faq-item {
      padding: ${theme.spacing.sm};
      font-size: ${theme.typography.fontSize.sm};
    }
  `}
  
  ${options.size === 'lg' && css`
    padding: ${theme.spacing.xl};
    
    .faq-item {
      padding: ${theme.spacing.lg};
      font-size: ${theme.typography.fontSize.lg};
    }
  `}
`;

/**
 * Creates FAQ item styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - FAQ item configuration options
 * @returns {string} CSS class name
 */
export const createFAQItemStyles = (
  theme: ThemeTokens,
  options: {
    type?: FAQItemType;
    status?: FAQItemStatus;
    expanded?: boolean;
    featured?: boolean;
    pinned?: boolean;
    showHelpfulVoting?: boolean;
    showViewCounts?: boolean;
    showAuthors?: boolean;
    showTags?: boolean;
  } = {}
): string => css`
  /* FAQ item container */
  position: relative;
  background: ${theme.colors.background.primary};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.radius.md};
  margin-bottom: ${theme.spacing.sm};
  overflow: hidden;
  transition: all 0.3s ease;
  
  /* Featured item */
  ${options.featured && css`
    border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
    box-shadow: 0 2px 8px rgba(59, 130, 246, 0.2);
  `}
  
  /* Pinned item */
  ${options.pinned && css`
    border-color: ${theme.colors.semantic?.warning || '#f59e0b'};
    box-shadow: 0 2px 8px rgba(245, 158, 11, 0.2);
  `}
  
  /* Expanded state */
  ${options.expanded && css`
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  `}
  
  /* Question header */
  .faq-question {
    padding: ${theme.spacing.md};
    background: ${options.featured ? theme.colors.brand?.['50'] || '#dbeafe' : theme.colors.background.secondary};
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${theme.spacing.md};
    transition: all 0.2s ease;
    
    &:hover {
      background: ${options.featured ? theme.colors.brand?.['100'] || '#bfdbfe' : theme.colors.background.primary};
    }
    
    .question-content {
      flex: 1;
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};
    }
    
    .question-title {
      font-size: ${theme.typography.fontSize.md};
      font-weight: ${theme.typography.fontWeight.semibold};
      color: ${theme.colors.text.primary};
      line-height: 1.4;
      margin: 0;
    }
    
    .expand-icon {
      flex-shrink: 0;
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.secondary};
      transition: transform 0.3s ease;
      
      &.expanded {
        transform: rotate(180deg);
      }
    }
  }
  
  /* Answer content */
  .faq-answer {
    padding: ${theme.spacing.md};
    border-top: 1px solid ${theme.colors.border.primary};
    background: ${theme.colors.background.primary};
    
    .answer-content {
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.primary};
      line-height: 1.6;
      margin-bottom: ${theme.spacing.md};
    }
    
    /* Item metadata */
    .faq-metadata {
      display: flex;
      align-items: center;
      gap: ${theme.spacing.md};
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.secondary};
      padding-top: ${theme.spacing.sm};
      border-top: 1px solid ${theme.colors.border.primary};
      
      .metadata-item {
        display: flex;
        align-items: center;
        gap: ${theme.spacing.xs};
      }
    }
    
    /* Tags */
    ${options.showTags && css`
      .faq-tags {
        display: flex;
        flex-wrap: wrap;
        gap: ${theme.spacing.xs};
        margin-top: ${theme.spacing.sm};
        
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
      }
    `}
    
    /* Helpful voting */
    ${options.showHelpfulVoting && css`
      .faq-voting {
        display: flex;
        align-items: center;
        gap: ${theme.spacing.sm};
        margin-top: ${theme.spacing.md};
        padding-top: ${theme.spacing.sm};
        border-top: 1px solid ${theme.colors.border.primary};
        
        .voting-question {
          font-size: ${theme.typography.fontSize.sm};
          color: ${theme.colors.text.secondary};
          margin-right: ${theme.spacing.sm};
        }
        
        .voting-buttons {
          display: flex;
          gap: ${theme.spacing.sm};
          
          .voting-button {
            background: none;
            border: 1px solid ${theme.colors.border.primary};
            color: ${theme.colors.text.secondary};
            padding: ${theme.spacing.xs} ${theme.spacing.sm};
            border-radius: ${theme.radius.sm};
            cursor: pointer;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            gap: ${theme.spacing.xs};
            font-size: ${theme.typography.fontSize.xs};
            
            &:hover {
              background: ${theme.colors.background.secondary};
              color: ${theme.colors.text.primary};
            }
            
            &.helpful:hover {
              background: ${theme.colors.semantic?.success || '#10b981'};
              color: ${theme.colors.text.inverse || '#ffffff'};
              border-color: ${theme.colors.semantic?.success || '#10b981'};
            }
            
            &.not-helpful:hover {
              background: ${theme.colors.semantic?.error || '#ef4444'};
              color: ${theme.colors.text.inverse || '#ffffff'};
              border-color: ${theme.colors.semantic?.error || '#ef4444'};
            }
          }
        }
      }
    `}
  }
`;

/**
 * Creates FAQ search styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Search configuration options
 * @returns {string} CSS class name
 */
export const createFAQSearchStyles = (
  theme: ThemeTokens,
  options: {
    mode?: FAQSearchMode;
    active?: boolean;
  } = {}
): string => css`
  /* Search container */
  position: relative;
  margin-bottom: ${theme.spacing.lg};
  
  /* Search input */
  .search-input {
    width: 100%;
    padding: ${theme.spacing.md} ${theme.spacing.md} ${theme.spacing.md} 3rem;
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
    left: ${theme.spacing.md};
    top: 50%;
    transform: translateY(-50%);
    color: ${theme.colors.text.secondary};
    font-size: ${theme.typography.fontSize.sm};
  }
  
  /* Clear button */
  .search-clear {
    position: absolute;
    right: ${theme.spacing.md};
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
      max-height: 300px;
      overflow-y: auto;
      z-index: 10;
      
      .search-result-item {
        padding: ${theme.spacing.md};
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
        
        .result-category {
          font-size: ${theme.typography.fontSize.xs};
          color: ${theme.colors.text.secondary};
        }
      }
    }
  `}
`;

/**
 * Creates FAQ category styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Category configuration options
 * @returns {string} CSS class name
 */
export const createFAQCategoryStyles = (
  theme: ThemeTokens,
  options: {
    expanded?: boolean;
    showItemCount?: boolean;
    showDescription?: boolean;
    collapsible?: boolean;
  } = {}
): string => css`
  /* Category container */
  margin-bottom: ${theme.spacing.lg};
  
  /* Category header */
  .category-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${theme.spacing.md};
    padding: ${theme.spacing.md};
    background: ${theme.colors.background.secondary};
    border-radius: ${theme.radius.md};
    cursor: pointer;
    transition: all 0.2s ease;
    
    &:hover {
      background: ${theme.colors.background.primary};
    }
    
    .category-info {
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};
      flex: 1;
      
      .category-icon {
        flex-shrink: 0;
        font-size: ${theme.typography.fontSize.lg};
        color: ${theme.colors.brand?.['500'] || '#3b82f6'};
      }
      
      .category-details {
        .category-name {
          font-size: ${theme.typography.fontSize.md};
          font-weight: ${theme.typography.fontWeight.semibold};
          color: ${theme.colors.text.primary};
          margin: 0;
        }
        
        .category-description {
          font-size: ${theme.typography.fontSize.sm};
          color: ${theme.colors.text.secondary};
          margin: 0;
        }
      }
    }
    
    .category-meta {
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};
      
      .item-count {
        background: ${theme.colors.brand?.['500'] || '#3b82f6'};
        color: ${theme.colors.text.inverse || '#ffffff'};
        padding: ${theme.spacing.xs} ${theme.spacing.sm};
        border-radius: ${theme.radius.full};
        font-size: ${theme.typography.fontSize.xs};
        font-weight: ${theme.typography.fontWeight.medium};
      }
      
      .expand-icon {
        flex-shrink: 0;
        font-size: ${theme.typography.fontSize.sm};
        color: ${theme.colors.text.secondary};
        transition: transform 0.3s ease;
        
        &.expanded {
          transform: rotate(180deg);
        }
      }
    }
  }
  
  /* Category content */
  .category-content {
    margin-top: ${theme.spacing.md};
    padding-left: ${theme.spacing.lg};
    
    &.collapsed {
      display: none;
    }
  }
`;

/**
 * Creates FAQ accordion styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Accordion configuration options
 * @returns {string} CSS class name
 */
export const createFAQAccordionStyles = (
  theme: ThemeTokens,
  options: {
    allowMultipleOpen?: boolean;
  } = {}
): string => css`
  /* Accordion container */
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  
  /* Accordion item */
  .accordion-item {
    border: 1px solid ${theme.colors.border.primary};
    border-radius: ${theme.radius.md};
    overflow: hidden;
    transition: all 0.3s ease;
    
    &.open {
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
    
    .accordion-header {
      padding: ${theme.spacing.md};
      background: ${theme.colors.background.secondary};
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: ${theme.spacing.md};
      transition: all 0.2s ease;
      
      &:hover {
        background: ${theme.colors.background.primary};
      }
      
      .header-content {
        flex: 1;
        font-size: ${theme.typography.fontSize.md};
        font-weight: ${theme.typography.fontWeight.semibold};
        color: ${theme.colors.text.primary};
      }
      
      .expand-icon {
        flex-shrink: 0;
        font-size: ${theme.typography.fontSize.sm};
        color: ${theme.colors.text.secondary};
        transition: transform 0.3s ease;
        
        &.expanded {
          transform: rotate(180deg);
        }
      }
    }
    
    .accordion-content {
      padding: ${theme.spacing.md};
      border-top: 1px solid ${theme.colors.border.primary};
      background: ${theme.colors.background.primary};
      
      &.collapsed {
        display: none;
      }
    }
  }
`;

/* Utility functions */
const getFAQPadding = (variant: FAQVariant, size: FAQSize): string => {
  const paddingMap: Record<FAQVariant, Record<FAQSize, string>> = {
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
    card: {
      sm: '1rem',
      md: '1.5rem',
      lg: '2rem'
    }
  };
  return paddingMap[variant]?.[size] || paddingMap.default.md;
};
