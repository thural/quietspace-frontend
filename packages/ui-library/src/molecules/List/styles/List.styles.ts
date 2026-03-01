/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IListStyleConfig, ListVariant, ListLayout } from '../interfaces/IList';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for List component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IListStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createListStyles = (theme: ThemeTokens, config: IListStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { padding: string; fontSize: string; gap: string; avatarSize: string; minHeight: string }> = {
    xs: { padding: '8px', fontSize: theme.typography.fontSize.xs, gap: theme.spacing.xs, avatarSize: '20px', minHeight: '32px' },
    sm: { padding: '12px', fontSize: theme.typography.fontSize.sm, gap: theme.spacing.xs, avatarSize: '24px', minHeight: '40px' },
    md: { padding: '16px', fontSize: theme.typography.fontSize.base, gap: theme.spacing.sm, avatarSize: '32px', minHeight: '48px' },
    lg: { padding: '20px', fontSize: theme.typography.fontSize.lg, gap: theme.spacing.sm, avatarSize: '40px', minHeight: '56px' },
    xl: { padding: '24px', fontSize: theme.typography.fontSize.xl, gap: theme.spacing.md, avatarSize: '48px', minHeight: '64px' }
  };

  const variantColors = {
    default: {
      background: theme.colors.background.primary,
      border: theme.colors.border.light,
      hover: theme.colors.background.secondary,
      selected: theme.colors.brand[100],
      selectedColor: theme.colors.brand[700],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      avatar: theme.colors.brand[500]
    },
    primary: {
      background: theme.colors.brand[50],
      border: theme.colors.brand[200],
      hover: theme.colors.brand[100],
      selected: theme.colors.brand[200],
      selectedColor: theme.colors.brand[800],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      avatar: theme.colors.brand[600]
    },
    secondary: {
      background: theme.colors.background.secondary,
      border: theme.colors.border.light,
      hover: theme.colors.background.tertiary,
      selected: theme.colors.semantic.success + '20',
      selectedColor: theme.colors.semantic.success,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      avatar: theme.colors.semantic.success
    },
    outline: {
      background: 'transparent',
      border: theme.colors.border.medium,
      hover: theme.colors.background.secondary,
      selected: theme.colors.brand[100],
      selectedColor: theme.colors.brand[700],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      avatar: theme.colors.brand[500]
    },
    ghost: {
      background: 'transparent',
      border: 'transparent',
      hover: theme.colors.background.secondary,
      selected: theme.colors.brand[100],
      selectedColor: theme.colors.brand[700],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      avatar: theme.colors.text.secondary
    }
  };

  const colors = variantColors[config.variant || 'default'];
  const size = sizeMap[config.size || 'md'];

  return css`
    display: flex;
    flex-direction: column;
    width: 100%;
    background: ${colors.background};
    border: ${config.bordered ? `1px solid ${colors.border}` : 'none'};
    border-radius: ${theme.radius.md};
    overflow: hidden;
    
    ${config.disabled ? css`
      opacity: 0.5;
      pointer-events: none;
    ` : ''}
    
    .list-container {
      display: flex;
      flex-direction: column;
      width: 100%;
      max-height: ${config.hasVirtual ? `${config.virtualHeight || 400}px` : 'none'};
      overflow-y: ${config.hasVirtual ? 'auto' : 'visible'};
    }
    
    .list-header {
      display: flex;
      align-items: center;
      padding: ${size.padding};
      background: ${colors.hover};
      border-bottom: ${config.bordered ? `1px solid ${colors.border}` : 'none'};
      font-weight: ${theme.typography.fontWeight.semibold};
      color: ${colors.text};
    }
    
    .list-content {
      display: flex;
      flex-direction: column;
      width: 100%;
      
      ${config.layout === 'vertical' && css`
        flex-direction: column;
      `}
      
      ${config.layout === 'horizontal' && css`
        flex-direction: row;
        overflow-x: auto;
      `}
      
      ${config.layout === 'grid' && css`
        display: grid;
        grid-template-columns: repeat(${config.gridColumns || 1}, 1fr);
        gap: ${config.gridGap || size.gap};
        padding: ${size.padding};
      `}
      
      ${config.layout === 'masonry' && css`
        display: grid;
        grid-template-columns: repeat(${config.gridColumns || 1}, 1fr);
        grid-auto-rows: auto;
        gap: ${config.gridGap || size.gap};
        padding: ${size.padding};
      `}
    }
    
    .list-item {
      display: flex;
      align-items: center;
      padding: ${size.padding};
      min-height: ${size.minHeight};
      background: ${colors.background};
      border-bottom: ${config.bordered ? `1px solid ${colors.border}` : 'none'};
      cursor: pointer;
      transition: all 0.2s ease;
      
      ${config.striped && css`
        &:nth-child(even) {
          background: ${colors.hover};
        }
      `}
      
      ${config.hoverable && css`
        &:hover {
          background: ${colors.hover};
        }
      `}
      
      &.selected {
        background: ${colors.selected};
        color: ${colors.selectedColor};
      }
      
      &.disabled {
        opacity: 0.5;
        cursor: not-allowed;
        pointer-events: none;
      }
      
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 1px;
      }
      
      .list-item-avatar {
        display: flex;
        align-items: center;
        justify-content: center;
        width: ${size.avatarSize};
        height: ${size.avatarSize};
        border-radius: 50%;
        background: ${colors.avatar};
        color: ${theme.colors.text.inverse};
        font-size: ${size.fontSize};
        font-weight: ${theme.typography.fontWeight.semibold};
        margin-right: ${size.gap};
        flex-shrink: 0;
      }
      
      .list-item-content {
        flex: 1;
        display: flex;
        flex-direction: column;
        min-width: 0;
        
        .list-item-title {
          font-size: ${size.fontSize};
          font-weight: ${theme.typography.fontWeight.medium};
          color: ${colors.text};
          margin-bottom: 2px;
          line-height: 1.4;
        }
        
        .list-item-description {
          font-size: ${theme.typography.fontSize.sm};
          color: ${colors.textSecondary};
          line-height: 1.4;
          margin: 0;
        }
      }
      
      .list-item-actions {
        display: flex;
        align-items: center;
        gap: ${theme.spacing.xs};
        margin-left: ${size.gap};
        flex-shrink: 0;
        
        .list-item-action {
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          color: ${colors.textSecondary};
          cursor: pointer;
          padding: 4px;
          border-radius: ${theme.radius.sm};
          transition: all 0.2s ease;
          
          &:hover {
            background: ${colors.hover};
            color: ${colors.text};
          }
          
          &:focus-visible {
            outline: 2px solid ${theme.colors.brand[500]};
            outline-offset: 1px;
          }
        }
      }
    }
    
    .list-footer {
      display: flex;
      align-items: center;
      padding: ${size.padding};
      background: ${colors.hover};
      border-top: ${config.bordered ? `1px solid ${colors.border}` : 'none'};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .list-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.base};
    }
    
    .list-empty {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.base};
      text-align: center;
    }
    
    .list-pagination {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: ${size.padding};
      border-top: ${config.bordered ? `1px solid ${colors.border}` : 'none'};
      background: ${colors.hover};
      
      .pagination-info {
        color: ${colors.textSecondary};
        font-size: ${theme.typography.fontSize.sm};
      }
      
      .pagination-controls {
        display: flex;
        align-items: center;
        gap: ${theme.spacing.sm};
        
        .pagination-button {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          background: ${colors.background};
          border: 1px solid ${colors.border};
          border-radius: ${theme.radius.sm};
          color: ${colors.text};
          cursor: pointer;
          transition: all 0.2s ease;
          
          &:hover:not(:disabled) {
            background: ${colors.hover};
            border-color: ${colors.border};
          }
          
          &:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }
          
          &.active {
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            border-color: ${theme.colors.brand[500]};
          }
        }
        
        .pagination-select {
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          background: ${colors.background};
          border: 1px solid ${colors.border};
          border-radius: ${theme.radius.sm};
          color: ${colors.text};
          
          &:focus {
            outline: 2px solid ${theme.colors.brand[500]};
            outline-offset: 1px;
          }
        }
      }
    }
  `;
};

/**
 * Creates responsive styles for List
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .list-item {
      padding: 12px;
      min-height: 40px;
    }
    
    .list-item-avatar {
      width: 24px;
      height: 24px;
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .list-item-title {
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .list-item-description {
      font-size: ${theme.typography.fontSize.xs};
    }
    
    .list-content[layout="grid"] {
      grid-template-columns: 1fr;
    }
    
    .list-content[layout="masonry"] {
      grid-template-columns: 1fr;
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .list-item {
      padding: 8px;
      min-height: 32px;
    }
    
    .list-item-avatar {
      width: 20px;
      height: 20px;
      font-size: ${theme.typography.fontSize.xs};
    }
    
    .list-item-title {
      font-size: ${theme.typography.fontSize.xs};
    }
    
    .list-item-description {
      font-size: ${theme.typography.fontSize.xs};
    }
    
    .list-pagination {
      flex-direction: column;
      gap: ${theme.spacing.sm};
      align-items: stretch;
      
      .pagination-controls {
        justify-content: center;
      }
    }
  }
`;

/**
 * Creates animation keyframes for list
 * @returns {string} CSS string for animations
 */
export const createListAnimations = (): string => css`
  @keyframes list-item-in {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes list-item-out {
    from {
      opacity: 1;
      transform: translateY(0);
    }
    to {
      opacity: 0;
      transform: translateY(-10px);
    }
  }
  
  @keyframes list-item-highlight {
    0%, 100% {
      background: transparent;
    }
    50% {
      background: rgba(59, 130, 246, 0.1);
    }
  }
  
  @keyframes list-loading-pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
  
  @keyframes list-item-loading {
    0%, 100% {
      opacity: 0.3;
    }
    50% {
      opacity: 0.8;
    }
  }
`;
