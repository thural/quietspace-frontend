/**
 * Post Stats Component Styles - Enterprise Emotion CSS
 * 
 * Refactored from styled-components to @emotion/css with clean theme access
 * and comprehensive JSDoc documentation for better maintainability.
 * 
 * @author QuietSpace Frontend
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates post stats styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for post stats styling
 */
export const createPostStatsStyles = (theme: ThemeTokens): string => css`
  opacity: 0.75;
  margin-left: auto;
  gap: ${theme.spacing.sm};
  display: flex;
  align-items: center;
  transition: all 0.2s ease;
  color: ${theme.colors.text.secondary};
  
  &:hover {
    opacity: 1;
    color: ${theme.colors.text.primary};
  }
  
  .stat-item {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.xs};
    cursor: pointer;
    padding: ${theme.spacing.xs};
    border-radius: ${theme.radius.sm};
    transition: all 0.2s ease;
    
    &:hover {
      background-color: ${theme.colors.background.secondary};
    }
    
    &:active {
      transform: scale(0.95);
    }
    
    svg {
      font-size: ${theme.typography.fontSize.base};
      transition: all 0.2s ease;
    }
    
    .count {
      font-size: ${theme.typography.fontSize.sm};
      font-weight: ${theme.typography.fontWeight.normal};
      min-width: 12px;
      text-align: center;
    }
  }
  
  .stat-separator {
    width: 1px;
    height: ${theme.spacing.lg};
    background-color: ${theme.colors.border.light};
    margin: 0 ${theme.spacing.xs};
  }
  
  .stat-group {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};
    padding: ${theme.spacing.xs};
    border-radius: ${theme.radius.sm};
    transition: all 0.2s ease;
    
    &:hover {
      background-color: ${theme.colors.background.secondary};
    }
  }
  
  .stat-tooltip {
    position: relative;
    display: flex;
    align-items: center;
    
    .tooltip-content {
      position: absolute;
      bottom: 100%;
      left: 50%;
      transform: translateX(-50%);
      background-color: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
      padding: ${theme.spacing.xs} ${theme.spacing.sm};
      border-radius: ${theme.radius.sm};
      font-size: ${theme.typography.fontSize.sm};
      white-space: nowrap;
      opacity: 0;
      visibility: hidden;
      transition: all 0.2s ease;
      margin-bottom: ${theme.spacing.xs};
      box-shadow: ${theme.shadows.md};
      z-index: 1000;
      
      &::after {
        content: '';
        position: absolute;
        top: 100%;
        left: 50%;
        transform: translateX(-50%);
        border: 4px solid transparent;
        border-top-color: ${theme.colors.background.secondary};
      }
    }
    
    &:hover .tooltip-content {
      opacity: 1;
      visibility: visible;
    }
  }
  
  @media (max-width: ${theme.breakpoints.sm}) {
    flex-wrap: wrap;
    gap: ${theme.spacing.sm};
    margin-left: 0;
    margin-top: ${theme.spacing.sm};
  }
`;

/**
 * Creates post stat item styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Button variant ('default' | 'primary' | 'danger')
 * @returns {string} CSS string for post stat item styling
 */
export const createPostStatItemStyles = (theme: ThemeTokens, variant: 'default' | 'primary' | 'danger' = 'default'): string => css`
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  padding: ${theme.spacing.xs};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.base};
  color: ${variant === 'primary' ? theme.colors.brand[500] : variant === 'danger' ? '#dc2626' : theme.colors.text.secondary};
  transition: all 0.2s ease;
  position: relative;
  
  &:hover {
    color: ${variant === 'primary' ? theme.colors.brand[500] : variant === 'danger' ? '#dc2626' : theme.colors.text.primary};
    background-color: ${theme.colors.background.secondary};
  }
  
  &:active {
    transform: scale(0.95);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    color: ${theme.colors.text.secondary};
  }
  
  svg {
    font-size: ${theme.typography.fontSize.base};
    transition: all 0.2s ease;
  }
  
  .count {
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.normal};
    min-width: 12px;
    text-align: center;
  }
`;

/**
 * Creates post stat count styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isActive - Whether count is active
 * @returns {string} CSS string for post stat count styling
 */
export const createPostStatCountStyles = (theme: ThemeTokens, isActive: boolean = false): string => css`
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${isActive ? theme.typography.fontWeight.bold : theme.typography.fontWeight.normal};
  color: ${isActive ? theme.colors.text.primary : theme.colors.text.secondary};
  min-width: 12px;
  text-align: center;
  transition: all 0.2s ease;
`;

/**
 * Creates post stat icon styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isActive - Whether icon is active
 * @returns {string} CSS string for post stat icon styling
 */
export const createPostStatIconStyles = (theme: ThemeTokens, isActive: boolean = false): string => css`
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  
  svg {
    font-size: ${theme.typography.fontSize.base};
    color: ${isActive ? theme.colors.text.primary : theme.colors.text.secondary};
    transition: all 0.2s ease;
  }
  
  &:hover svg {
    color: ${theme.colors.brand[500]};
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createPostStatsStyles instead */
export const PostStats = 'legacy-post-stats-style';

/** @deprecated Use createPostStatItemStyles instead */
export const PostStatItem = 'legacy-post-stat-item-style';

/** @deprecated Use createPostStatCountStyles instead */
export const PostStatCount = 'legacy-post-stat-count-style';

/** @deprecated Use createPostStatIconStyles instead */
export const PostStatIcon = 'legacy-post-stat-icon-style';

export const PostStatStyles = {
  postStats: PostStats,
  statItem: PostStatItem,
  statCount: PostStatCount,
  statIcon: PostStatIcon,
};

export default PostStatStyles;