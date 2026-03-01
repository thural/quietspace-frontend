/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IPaginationStyleConfig, PaginationVariant, PaginationSize } from '../interfaces/IPagination';

/**
 * Creates base styles for Pagination component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IPaginationStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createPaginationStyles = (theme: ThemeTokens, config: IPaginationStyleConfig = {}): string => {
  const sizeMap: Record<PaginationSize, { height: string; padding: string; fontSize: string; minWidth: string; gap: string }> = {
    xs: { height: '24px', padding: '2px 6px', fontSize: theme.typography.fontSize.xs, minWidth: '24px', gap: theme.spacing.xs },
    sm: { height: '28px', padding: '4px 8px', fontSize: theme.typography.fontSize.sm, minWidth: '28px', gap: theme.spacing.xs },
    md: { height: '32px', padding: '6px 12px', fontSize: theme.typography.fontSize.base, minWidth: '32px', gap: theme.spacing.sm },
    lg: { height: '36px', padding: '8px 16px', fontSize: theme.typography.fontSize.lg, minWidth: '36px', gap: theme.spacing.sm },
    xl: { height: '40px', padding: '10px 20px', fontSize: theme.typography.fontSize.xl, minWidth: '40px', gap: theme.spacing.md }
  };

  const variantColors = {
    default: {
      background: theme.colors.background.primary,
      color: theme.colors.text.primary,
      border: theme.colors.border.medium,
      hover: {
        background: theme.colors.background.secondary,
        color: theme.colors.text.primary,
        border: theme.colors.brand[400]
      },
      active: {
        background: theme.colors.brand[500],
        color: theme.colors.text.inverse,
        border: theme.colors.brand[500]
      },
      disabled: {
        background: theme.colors.background.primary,
        color: theme.colors.text.secondary,
        border: theme.colors.border.light
      }
    },
    primary: {
      background: theme.colors.brand[500],
      color: theme.colors.text.inverse,
      border: theme.colors.brand[500],
      hover: {
        background: theme.colors.brand[600],
        color: theme.colors.text.inverse,
        border: theme.colors.brand[600]
      },
      active: {
        background: theme.colors.brand[600],
        color: theme.colors.text.inverse,
        border: theme.colors.brand[600]
      },
      disabled: {
        background: theme.colors.background.primary,
        color: theme.colors.text.secondary,
        border: theme.colors.border.light
      }
    },
    secondary: {
      background: theme.colors.background.secondary,
      color: theme.colors.text.primary,
      border: theme.colors.border.medium,
      hover: {
        background: theme.colors.background.tertiary,
        color: theme.colors.text.primary,
        border: theme.colors.border.dark
      },
      active: {
        background: theme.colors.brand[500],
        color: theme.colors.text.inverse,
        border: theme.colors.brand[500]
      },
      disabled: {
        background: theme.colors.background.primary,
        color: theme.colors.text.secondary,
        border: theme.colors.border.light
      }
    },
    outline: {
      background: 'transparent',
      color: theme.colors.brand[500],
      border: theme.colors.brand[500],
      hover: {
        background: theme.colors.brand[50],
        color: theme.colors.brand[600],
        border: theme.colors.brand[600]
      },
      active: {
        background: theme.colors.brand[500],
        color: theme.colors.text.inverse,
        border: theme.colors.brand[500]
      },
      disabled: {
        background: 'transparent',
        color: theme.colors.text.disabled,
        border: theme.colors.border.light
      }
    },
    ghost: {
      background: 'transparent',
      color: theme.colors.text.primary,
      border: 'transparent',
      hover: {
        background: theme.colors.background.secondary,
        color: theme.colors.text.primary,
        border: 'transparent'
      },
      active: {
        background: theme.colors.brand[500],
        color: theme.colors.text.inverse,
        border: 'transparent'
      },
      disabled: {
        background: 'transparent',
        color: theme.colors.text.disabled,
        border: 'transparent'
      }
    }
  };

  const colors = variantColors[config.variant || 'default'];

  return css`
    display: flex;
    align-items: center;
    gap: ${sizeMap[config.size || 'md'].gap};
    
    .pagination-list {
      display: flex;
      align-items: center;
      gap: ${sizeMap[config.size || 'md'].gap};
      
      .pagination-item {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: ${sizeMap[config.size || 'md'].height};
        min-width: ${sizeMap[config.size || 'md'].minWidth};
        padding: ${sizeMap[config.size || 'md'].padding};
        background: ${colors.background};
        color: ${colors.color};
        border: 1px solid ${colors.border};
        border-radius: ${theme.radius.sm};
        font-size: ${sizeMap[config.size || 'md'].fontSize};
        font-weight: ${theme.typography.fontWeight.medium};
        text-decoration: none;
        cursor: pointer;
        transition: all 0.2s ease;
        user-select: none;
        
        ${config.disabled ? css`
          background: ${colors.disabled.background};
          color: ${colors.disabled.color};
          border-color: ${colors.disabled.border};
          cursor: not-allowed;
          pointer-events: none;
        ` : ''}
        
        &:not(:disabled):hover {
          background: ${colors.hover.background};
          color: ${colors.hover.color};
          border-color: ${colors.hover.border};
        }
        
        &:not(:disabled):active {
          transform: scale(0.95);
        }
        
        &.active {
          background: ${colors.active.background};
          color: ${colors.active.color};
          border-color: ${colors.active.border};
          font-weight: ${theme.typography.fontWeight.semibold};
        }
        
        &:focus-visible {
          outline: 2px solid ${theme.colors.brand[500]};
          outline-offset: 2px;
        }
        
        &.ellipsis {
          background: transparent;
          border: none;
          color: ${theme.colors.text.secondary};
          cursor: default;
          
          &:hover {
            background: transparent;
            color: ${theme.colors.text.secondary};
          }
        }
      }
    }
    
    .pagination-info {
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};
      font-size: ${sizeMap[config.size || 'md'].fontSize};
      color: ${theme.colors.text.secondary};
      
      .pagination-total {
        font-weight: ${theme.typography.fontWeight.medium};
        color: ${theme.colors.text.primary};
      }
    }
    
    .pagination-options {
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};
      
      .pagination-size-changer {
        display: flex;
        align-items: center;
        gap: ${theme.spacing.xs};
        
        .pagination-select {
          height: ${sizeMap[config.size || 'md'].height};
          padding: 0 ${theme.spacing.sm};
          border: 1px solid ${theme.colors.border.medium};
          border-radius: ${theme.radius.sm};
          background: ${theme.colors.background.primary};
          color: ${theme.colors.text.primary};
          font-size: ${sizeMap[config.size || 'md'].fontSize};
          
          &:focus {
            outline: none;
            border-color: ${theme.colors.brand[500]};
            box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
          }
        }
        
        .pagination-label {
          font-size: ${sizeMap[config.size || 'md'].fontSize};
          color: ${theme.colors.text.secondary};
        }
      }
      
      .pagination-quick-jumper {
        display: flex;
        align-items: center;
        gap: ${theme.spacing.xs};
        
        .pagination-input {
          width: 50px;
          height: ${sizeMap[config.size || 'md'].height};
          padding: 0 ${theme.spacing.xs};
          border: 1px solid ${theme.colors.border.medium};
          border-radius: ${theme.radius.sm};
          background: ${theme.colors.background.primary};
          color: ${theme.colors.text.primary};
          font-size: ${sizeMap[config.size || 'md'].fontSize};
          text-align: center;
          
          &:focus {
            outline: none;
            border-color: ${theme.colors.brand[500]};
            box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
          }
        }
        
        .pagination-label {
          font-size: ${sizeMap[config.size || 'md'].fontSize};
          color: ${theme.colors.text.secondary};
        }
      }
    }
    
    ${config.simple ? css`
      .pagination-list {
        .pagination-item {
          min-width: auto;
          padding: ${sizeMap[config.size || 'md'].padding};
          
          &.ellipsis {
            padding: 0 ${theme.spacing.xs};
          }
        }
      }
    ` : ''}
    
    ${config.showSizeChanger || config.showQuickJumper || config.showTotal ? css`
      flex-wrap: wrap;
      
      .pagination-options {
        flex: 1;
        justify-content: flex-end;
      }
    ` : ''}
  `;
};

/**
 * Creates responsive styles for Pagination
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .pagination-list {
      .pagination-item {
        height: 28px;
        min-width: 28px;
        padding: 4px 8px;
        font-size: ${theme.typography.fontSize.sm};
      }
    }
    
    .pagination-info,
    .pagination-options {
      font-size: ${theme.typography.fontSize.sm};
      
      .pagination-select,
      .pagination-input {
        height: 28px;
        font-size: ${theme.typography.fontSize.sm};
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    flex-direction: column;
    align-items: stretch;
    gap: ${theme.spacing.md};
    
    .pagination-list {
      justify-content: center;
      
      .pagination-item {
        height: 24px;
        min-width: 24px;
        padding: 2px 6px;
        font-size: ${theme.typography.fontSize.xs};
      }
    }
    
    .pagination-options {
      justify-content: center;
      flex-wrap: wrap;
      
      .pagination-size-changer,
      .pagination-quick-jumper {
        flex-direction: column;
        align-items: center;
        gap: ${theme.spacing.xs};
      }
    }
  }
`;

/**
 * Creates animation keyframes for pagination
 * @returns {string} CSS string for animations
 */
export const createPaginationAnimations = (): string => css`
  @keyframes pagination-fade-in {
    from {
      opacity: 0;
      transform: translateY(-4px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes pagination-slide-in {
    from {
      opacity: 0;
      transform: translateX(-8px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes pagination-pulse {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.05);
    }
  }
`;
