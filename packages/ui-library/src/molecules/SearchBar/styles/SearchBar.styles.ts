/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ISearchBarStyleConfig, SearchBarVariant, SearchBarSize } from '../interfaces/ISearchBar';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for SearchBar component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ISearchBarStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createSearchBarStyles = (theme: ThemeTokens, config: ISearchBarStyleConfig = {}): string => {
  const sizeMap: Record<SearchBarSize, { height: string; padding: string; fontSize: string; iconSize: string; gap: string }> = {
    xs: { height: '28px', padding: '4px 8px', fontSize: theme.typography.fontSize.xs, iconSize: '12px', gap: theme.spacing.xs },
    sm: { height: '32px', padding: '6px 12px', fontSize: theme.typography.fontSize.sm, iconSize: '14px', gap: theme.spacing.xs },
    md: { height: '40px', padding: '8px 16px', fontSize: theme.typography.fontSize.base, iconSize: '16px', gap: theme.spacing.sm },
    lg: { height: '48px', padding: '12px 20px', fontSize: theme.typography.fontSize.lg, iconSize: '18px', gap: theme.spacing.sm },
    xl: { height: '56px', padding: '16px 24px', fontSize: theme.typography.fontSize.xl, iconSize: '20px', gap: theme.spacing.md }
  };

  const variantColors = {
    default: {
      background: theme.colors.background.primary,
      color: theme.colors.text.primary,
      border: theme.colors.border.medium,
      placeholder: theme.colors.text.secondary,
      focus: {
        border: theme.colors.brand[500],
        boxShadow: `0 0 0 2px ${theme.colors.brand[100]}`
      },
      hover: {
        border: theme.colors.border.dark
      }
    },
    primary: {
      background: theme.colors.brand[50],
      color: theme.colors.brand[900],
      border: theme.colors.brand[300],
      placeholder: theme.colors.brand[500],
      focus: {
        border: theme.colors.brand[500],
        boxShadow: `0 0 0 2px ${theme.colors.brand[100]}`
      },
      hover: {
        border: theme.colors.brand[400]
      }
    },
    secondary: {
      background: theme.colors.background.secondary,
      color: theme.colors.text.primary,
      border: theme.colors.border.light,
      placeholder: theme.colors.text.secondary,
      focus: {
        border: theme.colors.brand[500],
        boxShadow: `0 0 0 2px ${theme.colors.brand[100]}`
      },
      hover: {
        border: theme.colors.border.medium
      }
    },
    outline: {
      background: 'transparent',
      color: theme.colors.text.primary,
      border: theme.colors.border.medium,
      placeholder: theme.colors.text.secondary,
      focus: {
        border: theme.colors.brand[500],
        boxShadow: `0 0 0 2px ${theme.colors.brand[100]}`
      },
      hover: {
        border: theme.colors.border.dark
      }
    },
    ghost: {
      background: 'transparent',
      color: theme.colors.text.primary,
      border: 'transparent',
      placeholder: theme.colors.text.secondary,
      focus: {
        border: theme.colors.brand[500],
        boxShadow: `0 0 0 2px ${theme.colors.brand[100]}`
      },
      hover: {
        background: theme.colors.background.secondary
      }
    }
  };

  const colors = variantColors[config.variant || 'default'];

  return css`
    display: flex;
    align-items: center;
    position: relative;
    width: 100%;
    max-width: 600px;
    
    .searchbar-container {
      display: flex;
      align-items: center;
      width: 100%;
      height: ${sizeMap[config.size || 'md'].height};
      background: ${colors.background};
      color: ${colors.color};
      border: 1px solid ${colors.border};
      border-radius: ${theme.radius.md};
      padding: ${sizeMap[config.size || 'md'].padding};
      gap: ${sizeMap[config.size || 'md'].gap};
      transition: all 0.2s ease;
      
      ${config.disabled ? css`
        opacity: 0.5;
        cursor: not-allowed;
        pointer-events: none;
      ` : ''}
      
      &:hover {
        border-color: ${colors.hover.border};
        ${config.variant === 'ghost' && css`
          background: ${colors.hover.background};
        `}
      }
      
      &:focus-within {
        border-color: ${colors.focus.border};
        box-shadow: ${colors.focus.boxShadow};
      }
    }
    
    .searchbar-input {
      flex: 1;
      background: transparent;
      border: none;
      outline: none;
      color: inherit;
      font-size: ${sizeMap[config.size || 'md'].fontSize};
      font-family: ${theme.typography.fontFamily.base};
      line-height: 1.4;
      
      &::placeholder {
        color: ${colors.placeholder};
      }
      
      &:disabled {
        cursor: not-allowed;
      }
    }
    
    .searchbar-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      color: ${colors.placeholder};
      font-size: ${sizeMap[config.size || 'md'].iconSize};
      flex-shrink: 0;
    }
    
    .searchbar-clear {
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: none;
      color: ${colors.placeholder};
      font-size: ${sizeMap[config.size || 'md'].iconSize};
      cursor: pointer;
      padding: 2px;
      border-radius: ${theme.radius.sm};
      transition: all 0.2s ease;
      flex-shrink: 0;
      
      &:hover {
        color: ${theme.colors.text.primary};
        background: ${theme.colors.background.secondary};
      }
      
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
      }
    }
    
    .searchbar-search {
      display: flex;
      align-items: center;
      justify-content: center;
      background: ${theme.colors.brand[500]};
      border: none;
      color: ${theme.colors.text.inverse};
      font-size: ${sizeMap[config.size || 'md'].iconSize};
      cursor: pointer;
      padding: 4px 8px;
      border-radius: ${theme.radius.sm};
      transition: all 0.2s ease;
      flex-shrink: 0;
      
      &:hover {
        background: ${theme.colors.brand[600]};
      }
      
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
      }
      
      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    }
    
    .searchbar-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      color: ${theme.colors.brand[500]};
      font-size: ${sizeMap[config.size || 'md'].iconSize};
      flex-shrink: 0;
      animation: searchbar-spin 1s linear infinite;
    }
    
    .searchbar-suggestions {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      background: ${theme.colors.background.primary};
      border: 1px solid ${theme.colors.border.medium};
      border-radius: ${theme.radius.md};
      box-shadow: ${theme.shadows.lg};
      max-height: 300px;
      overflow-y: auto;
      z-index: 1000;
      margin-top: ${theme.spacing.xs};
    }
    
    .searchbar-suggestion {
      display: flex;
      align-items: center;
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      gap: ${theme.spacing.sm};
      cursor: pointer;
      transition: background-color 0.2s ease;
      
      &:hover {
        background: ${theme.colors.background.secondary};
      }
      
      &.highlighted {
        background: ${theme.colors.brand[50]};
      }
      
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: -2px;
      }
    }
    
    .searchbar-suggestion-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      color: ${theme.colors.text.secondary};
      font-size: ${sizeMap[config.size || 'md'].iconSize};
      flex-shrink: 0;
    }
    
    .searchbar-suggestion-content {
      flex: 1;
      min-width: 0;
    }
    
    .searchbar-suggestion-label {
      font-size: ${sizeMap[config.size || 'md'].fontSize};
      color: ${theme.colors.text.primary};
      font-weight: ${theme.typography.fontWeight.medium};
      margin-bottom: 2px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    
    .searchbar-suggestion-description {
      font-size: ${theme.typography.fontSize.sm};
      color: ${theme.colors.text.secondary};
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    
    .searchbar-suggestion-category {
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.brand[500]};
      font-weight: ${theme.typography.fontWeight.semibold};
      text-transform: uppercase;
      margin-bottom: 2px;
    }
    
    .searchbar-no-results {
      padding: ${theme.spacing.md};
      text-align: center;
      color: ${theme.colors.text.secondary};
      font-size: ${theme.typography.fontSize.sm};
    }
  `;
};

/**
 * Creates responsive styles for SearchBar
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .searchbar-container {
      height: 36px;
      padding: 6px 12px;
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .searchbar-input {
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .searchbar-icon,
    .searchbar-clear,
    .searchbar-loading {
      font-size: 14px;
    }
    
    .searchbar-suggestions {
      max-height: 200px;
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .searchbar-container {
      height: 32px;
      padding: 4px 8px;
      font-size: ${theme.typography.fontSize.xs};
    }
    
    .searchbar-input {
      font-size: ${theme.typography.fontSize.xs};
    }
    
    .searchbar-icon,
    .searchbar-clear,
    .searchbar-loading {
      font-size: 12px;
    }
    
    .searchbar-suggestions {
      max-height: 150px;
    }
  }
`;

/**
 * Creates animation keyframes for search bar
 * @returns {string} CSS string for animations
 */
export const createSearchBarAnimations = (): string => css`
  @keyframes searchbar-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  @keyframes searchbar-fade-in {
    from {
      opacity: 0;
      transform: translateY(-8px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes searchbar-slide-down {
    from {
      opacity: 0;
      max-height: 0;
    }
    to {
      opacity: 1;
      max-height: 300px;
    }
  }
`;
