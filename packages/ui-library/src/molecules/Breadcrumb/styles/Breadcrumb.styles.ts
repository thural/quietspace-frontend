/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IBreadcrumbStyleConfig, BreadcrumbVariant, BreadcrumbSeparator } from '../interfaces/IBreadcrumb';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Breadcrumb component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IBreadcrumbStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createBreadcrumbStyles = (theme: ThemeTokens, config: IBreadcrumbStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { height: string; padding: string; fontSize: string; iconSize: string; gap: string }> = {
    xs: { height: '20px', padding: '2px 6px', fontSize: theme.typography.fontSize.xs, iconSize: '12px', gap: theme.spacing.xs },
    sm: { height: '24px', padding: '4px 8px', fontSize: theme.typography.fontSize.sm, iconSize: '14px', gap: theme.spacing.xs },
    md: { height: '28px', padding: '6px 12px', fontSize: theme.typography.fontSize.base, iconSize: '16px', gap: theme.spacing.sm },
    lg: { height: '32px', padding: '8px 16px', fontSize: theme.typography.fontSize.lg, iconSize: '18px', gap: theme.spacing.sm },
    xl: { height: '36px', padding: '10px 20px', fontSize: theme.typography.fontSize.xl, iconSize: '20px', gap: theme.spacing.md }
  };

  const variantColors = {
    default: {
      background: 'transparent',
      color: theme.colors.text.secondary,
      hover: {
        background: theme.colors.background.secondary,
        color: theme.colors.text.primary
      },
      active: {
        background: 'transparent',
        color: theme.colors.text.primary,
        fontWeight: theme.typography.fontWeight.semibold
      },
      disabled: {
        background: 'transparent',
        color: theme.colors.text.secondary,
        opacity: 0.5
      }
    },
    primary: {
      background: 'transparent',
      color: theme.colors.brand[500],
      hover: {
        background: theme.colors.brand[50],
        color: theme.colors.brand[600]
      },
      active: {
        background: 'transparent',
        color: theme.colors.brand[600],
        fontWeight: theme.typography.fontWeight.semibold
      },
      disabled: {
        background: 'transparent',
        color: theme.colors.brand[300],
        opacity: 0.5
      }
    },
    secondary: {
      background: 'transparent',
      color: theme.colors.text.secondary,
      hover: {
        background: theme.colors.background.secondary,
        color: theme.colors.text.primary
      },
      active: {
        background: theme.colors.background.secondary,
        color: theme.colors.text.primary,
        fontWeight: theme.typography.fontWeight.semibold
      },
      disabled: {
        background: 'transparent',
        color: theme.colors.text.secondary,
        opacity: 0.5
      }
    },
    outline: {
      background: 'transparent',
      color: theme.colors.brand[500],
      border: `1px solid ${theme.colors.brand[500]}`,
      hover: {
        background: theme.colors.brand[50],
        color: theme.colors.brand[600],
        borderColor: theme.colors.brand[600]
      },
      active: {
        background: theme.colors.brand[500],
        color: theme.colors.text.inverse,
        borderColor: theme.colors.brand[500]
      },
      disabled: {
        background: 'transparent',
        color: theme.colors.brand[300],
        borderColor: theme.colors.brand[300],
        opacity: 0.5
      }
    },
    ghost: {
      background: 'transparent',
      color: theme.colors.text.primary,
      hover: {
        background: theme.colors.background.secondary,
        color: theme.colors.text.primary
      },
      active: {
        background: theme.colors.background.secondary,
        color: theme.colors.text.primary,
        fontWeight: theme.typography.fontWeight.semibold
      },
      disabled: {
        background: 'transparent',
        color: theme.colors.text.secondary,
        opacity: 0.5
      }
    }
  };

  const colors = variantColors[config.variant || 'default'];

  const separatorStyles = {
    arrow: css`
      width: 0;
      height: 0;
      border-left: 4px solid ${theme.colors.text.secondary};
      border-top: 4px solid transparent;
      border-bottom: 4px solid transparent;
    `,
    slash: css`
      color: ${theme.colors.text.secondary};
      font-weight: ${theme.typography.fontWeight.medium};
    `,
    dot: css`
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background: ${theme.colors.text.secondary};
    `,
    chevron: css`
      color: ${theme.colors.text.secondary};
      font-size: ${sizeMap[config.size || 'md'].iconSize};
    `
  };

  return css`
    display: flex;
    align-items: center;
    gap: ${sizeMap[config.size || 'md'].gap};
    
    .breadcrumb-list {
      display: flex;
      align-items: center;
      gap: ${sizeMap[config.size || 'md'].gap};
      flex-wrap: wrap;
    }
    
    .breadcrumb-item {
      display: inline-flex;
      align-items: center;
      gap: ${sizeMap[config.size || 'md'].gap};
      height: ${sizeMap[config.size || 'md'].height};
      padding: ${sizeMap[config.size || 'md'].padding};
      background: ${colors.background};
      color: ${colors.color};
      border: ${colors.border || 'none'};
      border-radius: ${theme.radius.sm};
      font-size: ${sizeMap[config.size || 'md'].fontSize};
      font-weight: ${theme.typography.fontWeight.medium};
      text-decoration: none;
      cursor: pointer;
      transition: all 0.2s ease;
      white-space: nowrap;
      
      ${config.disabled ? css`
        background: ${colors.disabled.background};
        color: ${colors.disabled.color};
        border-color: ${colors.disabled.borderColor};
        cursor: not-allowed;
        pointer-events: none;
        opacity: ${colors.disabled.opacity};
      ` : ''}
      
      &:not(:disabled):hover {
        background: ${colors.hover.background};
        color: ${colors.hover.color};
        border-color: ${colors.hover.borderColor};
      }
      
      &:not(:disabled):active {
        transform: scale(0.95);
      }
      
      &.active {
        background: ${colors.active.background};
        color: ${colors.active.color};
        border-color: ${colors.active.borderColor};
        font-weight: ${colors.active.fontWeight};
        cursor: default;
        pointer-events: none;
      }
      
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
      }
      
      .breadcrumb-item-icon {
        flex-shrink: 0;
        font-size: ${sizeMap[config.size || 'md'].iconSize};
        color: inherit;
      }
      
      .breadcrumb-item-content {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    }
    
    .breadcrumb-separator {
      display: flex;
      align-items: center;
      justify-content: center;
      color: ${theme.colors.text.secondary};
      font-size: ${sizeMap[config.size || 'md'].iconSize};
      
      ${config.separator === 'arrow' ? separatorStyles.arrow : ''}
      ${config.separator === 'slash' ? separatorStyles.slash : ''}
      ${config.separator === 'dot' ? separatorStyles.dot : ''}
      ${config.separator === 'chevron' ? separatorStyles.chevron : ''}
      
      &.custom-separator {
        color: inherit;
        font-size: inherit;
      }
    }
    
    .breadcrumb-home {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: ${sizeMap[config.size || 'md'].height};
      width: ${sizeMap[config.size || 'md'].height};
      padding: 0;
      background: transparent;
      color: ${theme.colors.text.secondary};
      border: none;
      border-radius: ${theme.radius.sm};
      font-size: ${sizeMap[config.size || 'md'].iconSize};
      cursor: pointer;
      transition: all 0.2s ease;
      
      &:hover {
        color: ${theme.colors.text.primary};
        background: ${theme.colors.background.secondary};
      }
      
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
      }
      
      .breadcrumb-home-icon {
        font-size: ${sizeMap[config.size || 'md'].iconSize};
      }
    }
    
    .breadcrumb-ellipsis {
      color: ${theme.colors.text.secondary};
      font-size: ${sizeMap[config.size || 'md'].fontSize};
      cursor: default;
      
      &:hover {
        color: ${theme.colors.text.primary};
      }
    }
  `;
};

/**
 * Creates responsive styles for Breadcrumb
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .breadcrumb-list {
      gap: ${theme.spacing.xs};
      
      .breadcrumb-item {
        height: 24px;
        padding: 4px 8px;
        font-size: ${theme.typography.fontSize.sm};
        
        .breadcrumb-item-icon {
          font-size: 14px;
        }
      }
      
      .breadcrumb-separator {
        font-size: 14px;
      }
      
      .breadcrumb-home {
        height: 24px;
        width: 24px;
        font-size: 14px;
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .breadcrumb-list {
      gap: ${theme.spacing.xs};
      
      .breadcrumb-item {
        height: 20px;
        padding: 2px 6px;
        font-size: ${theme.typography.fontSize.xs};
        
        .breadcrumb-item-icon {
          font-size: 12px;
        }
      }
      
      .breadcrumb-separator {
        font-size: 12px;
      }
      
      .breadcrumb-home {
        height: 20px;
        width: 20px;
        font-size: 12px;
      }
    }
  }
`;

/**
 * Creates animation keyframes for breadcrumb
 * @returns {string} CSS string for animations
 */
export const createBreadcrumbAnimations = (): string => css`
  @keyframes breadcrumb-fade-in {
    from {
      opacity: 0;
      transform: translateX(-8px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes breadcrumb-slide-in {
    from {
      opacity: 0;
      transform: translateY(-4px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes breadcrumb-pulse {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.05);
    }
  }
`;
