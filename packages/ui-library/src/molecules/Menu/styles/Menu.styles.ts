/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IMenuStyleConfig, MenuVariant, MenuMode, MenuTheme } from '../interfaces/IMenu';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Menu component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IMenuStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createMenuStyles = (theme: ThemeTokens, config: IMenuStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { padding: string; fontSize: string; gap: string; iconSize: string; height: string }> = {
    xs: { padding: '4px 8px', fontSize: theme.typography.fontSize.xs, gap: theme.spacing.xs, iconSize: '14px', height: '28px' },
    sm: { padding: '6px 12px', fontSize: theme.typography.fontSize.sm, gap: theme.spacing.xs, iconSize: '16px', height: '32px' },
    md: { padding: '8px 16px', fontSize: theme.typography.fontSize.base, gap: theme.spacing.sm, iconSize: '18px', height: '40px' },
    lg: { padding: '12px 20px', fontSize: theme.typography.fontSize.lg, gap: theme.spacing.sm, iconSize: '20px', height: '48px' },
    xl: { padding: '16px 24px', fontSize: theme.typography.fontSize.xl, gap: theme.spacing.md, iconSize: '24px', height: '56px' }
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
      icon: theme.colors.text.secondary,
      danger: theme.colors.semantic.error,
      dangerHover: theme.colors.semantic.error + '20'
    },
    primary: {
      background: theme.colors.brand[50],
      border: theme.colors.brand[200],
      hover: theme.colors.brand[100],
      selected: theme.colors.brand[200],
      selectedColor: theme.colors.brand[800],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      icon: theme.colors.brand[500],
      danger: theme.colors.semantic.error,
      dangerHover: theme.colors.semantic.error + '20'
    },
    secondary: {
      background: theme.colors.background.secondary,
      border: theme.colors.border.light,
      hover: theme.colors.background.tertiary,
      selected: theme.colors.semantic.success + '20',
      selectedColor: theme.colors.semantic.success,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      icon: theme.colors.semantic.success,
      danger: theme.colors.semantic.error,
      dangerHover: theme.colors.semantic.error + '20'
    },
    outline: {
      background: 'transparent',
      border: theme.colors.border.medium,
      hover: theme.colors.background.secondary,
      selected: theme.colors.brand[100],
      selectedColor: theme.colors.brand[700],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      icon: theme.colors.brand[500],
      danger: theme.colors.semantic.error,
      dangerHover: theme.colors.semantic.error + '20'
    },
    ghost: {
      background: 'transparent',
      border: 'transparent',
      hover: theme.colors.background.secondary,
      selected: theme.colors.brand[100],
      selectedColor: theme.colors.brand[700],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      icon: theme.colors.text.secondary,
      danger: theme.colors.semantic.error,
      dangerHover: theme.colors.semantic.error + '20'
    }
  };

  const themeColors = {
    light: {
      background: theme.colors.background.primary,
      text: theme.colors.text.primary,
      border: theme.colors.border.light,
      shadow: theme.colors.shadow.light
    },
    dark: {
      background: theme.colors.text.primary,
      text: theme.colors.text.inverse,
      border: theme.colors.border.medium,
      shadow: theme.colors.shadow.dark
    }
  };

  const colors = variantColors[config.variant || 'default'];
  const themeColor = themeColors[config.menuTheme || 'light'];
  const size = sizeMap[config.size || 'md'];

  return css`
    display: flex;
    background: ${themeColor.background};
    border: ${config.bordered ? `1px solid ${colors.border}` : 'none'};
    border-radius: ${theme.radius.md};
    overflow: hidden;
    
    ${config.mode === 'horizontal' && css`
      flex-direction: row;
      overflow-x: auto;
    `}
    
    ${config.mode === 'vertical' && css`
      flex-direction: column;
      width: ${config.collapsed ? '64px' : '240px'};
      transition: width 0.3s ease;
    `}
    
    ${config.mode === 'inline' && css`
      flex-direction: column;
      width: 100%;
    `}
    
    ${config.disabled ? css`
      opacity: 0.5;
      pointer-events: none;
    ` : ''}
    
    .menu-list {
      display: flex;
      flex-direction: column;
      width: 100%;
      list-style: none;
      margin: 0;
      padding: 0;
      
      ${config.mode === 'horizontal' && css`
        flex-direction: row;
        align-items: center;
      `}
    }
    
    .menu-item {
      display: flex;
      align-items: center;
      padding: ${size.padding};
      min-height: ${size.height};
      font-size: ${size.fontSize};
      color: ${themeColor.text};
      cursor: pointer;
      transition: all 0.2s ease;
      border-bottom: ${config.bordered && config.mode !== 'horizontal' ? `1px solid ${colors.border}` : 'none'};
      user-select: none;
      position: relative;
      
      ${config.mode === 'horizontal' && css`
        border-bottom: none;
        border-right: 1px solid ${colors.border};
        
        &:last-child {
          border-right: none;
        }
      `}
      
      &:hover {
        background: ${colors.hover};
      }
      
      &.selected {
        background: ${colors.selected};
        color: ${colors.selectedColor};
        font-weight: ${theme.typography.fontWeight.semibold};
        
        &::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 3px;
          background: ${theme.colors.brand[500]};
        }
        
        ${config.mode === 'horizontal' && css`
          &::before {
            bottom: 0;
            left: 0;
            right: 0;
            height: 3px;
            width: auto;
            top: auto;
          }
        `}
      }
      
      &.disabled {
        opacity: 0.5;
        cursor: not-allowed;
        pointer-events: none;
      }
      
      &.danger {
        color: ${colors.danger};
        
        &:hover {
          background: ${colors.dangerHover};
        }
      }
      
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: -2px;
      }
      
      .menu-item-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: ${size.iconSize};
        color: ${colors.icon};
        margin-right: ${size.gap};
        flex-shrink: 0;
        
        ${config.collapsed && css`
          margin-right: 0;
        `}
      }
      
      .menu-item-label {
        flex: 1;
        line-height: 1.4;
        
        ${config.collapsed && css`
          display: none;
        `}
      }
      
      .menu-item-arrow {
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        color: ${colors.icon};
        transition: transform 0.2s ease;
        margin-left: auto;
        
        &.expanded {
          transform: rotate(90deg);
        }
        
        ${config.collapsed && css`
          display: none;
        `}
      }
    }
    
    .menu-submenu {
      position: relative;
      
      .menu-submenu-title {
        display: flex;
        align-items: center;
        padding: ${size.padding};
        min-height: ${size.height};
        font-size: ${size.fontSize};
        color: ${themeColor.text};
        cursor: pointer;
        transition: all 0.2s ease;
        border-bottom: ${config.bordered && config.mode !== 'horizontal' ? `1px solid ${colors.border}` : 'none'};
        user-select: none;
        
        ${config.mode === 'horizontal' && css`
          border-bottom: none;
          border-right: 1px solid ${colors.border};
          
          &:last-child {
            border-right: none;
          }
        `}
        
        &:hover {
          background: ${colors.hover};
        }
        
        &:focus-visible {
          outline: 2px solid ${theme.colors.brand[500]};
          outline-offset: -2px;
        }
        
        .menu-submenu-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: ${size.iconSize};
          color: ${colors.icon};
          margin-right: ${size.gap};
          flex-shrink: 0;
          
          ${config.collapsed && css`
            margin-right: 0;
          `}
        }
        
        .menu-submenu-label {
          flex: 1;
          line-height: 1.4;
          
          ${config.collapsed && css`
            display: none;
          `}
        }
        
        .menu-submenu-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          color: ${colors.icon};
          transition: transform 0.2s ease;
          margin-left: auto;
          
          &.expanded {
            transform: rotate(90deg);
          }
          
          ${config.collapsed && css`
            display: none;
          `}
        }
      }
      
      .menu-submenu-children {
        display: flex;
        flex-direction: column;
        width: 100%;
        
        ${config.mode === 'horizontal' && css`
          position: absolute;
          top: 100%;
          left: 0;
          background: ${themeColor.background};
          border: 1px solid ${colors.border};
          border-radius: ${theme.radius.md};
          box-shadow: ${themeColor.shadow};
          z-index: 1000;
          min-width: 200px;
        `}
        
        ${config.mode === 'vertical' && css`
          background: ${colors.hover};
        `}
        
        ${config.mode === 'inline' && css`
          background: ${colors.hover};
          margin-left: ${size.padding};
        `}
        
        ${!config.expandable && css`
          display: none;
        }
      }
    }
    
    .menu-divider {
      height: 1px;
      background: ${colors.border};
      margin: ${theme.spacing.xs} 0;
      
      ${config.mode === 'horizontal' && css`
        width: 1px;
        height: auto;
        margin: 0 ${theme.spacing.xs};
      `}
    }
    
    .menu-group {
      .menu-group-title {
        padding: ${size.padding};
        font-size: ${theme.typography.fontSize.sm};
        font-weight: ${theme.typography.fontWeight.semibold};
        color: ${colors.textSecondary};
        text-transform: uppercase;
        letter-spacing: 0.5px;
        
        ${config.collapsed && css`
          display: none;
        `}
      }
    }
  `;
};

/**
 * Creates responsive styles for Menu
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .menu-item,
    .menu-submenu-title {
      padding: 6px 12px;
      font-size: ${theme.typography.fontSize.sm};
      min-height: 32px;
    }
    
    .menu-item-icon,
    .menu-submenu-icon {
      font-size: 16px;
    }
    
    .menu[mode="vertical"] {
      width: 200px;
    }
    
    .menu[mode="horizontal"] {
      flex-direction: column;
      align-items: stretch;
      
      .menu-item,
      .menu-submenu-title {
        border-right: none;
        border-bottom: 1px solid ${theme.colors.border.light};
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .menu-item,
    .menu-submenu-title {
      padding: 4px 8px;
      font-size: ${theme.typography.fontSize.xs};
      min-height: 28px;
    }
    
    .menu-item-icon,
    .menu-submenu-icon {
      font-size: 14px;
    }
    
    .menu[mode="vertical"] {
      width: 180px;
    }
    
    .menu[mode="horizontal"] {
      .menu-item-label,
      .menu-submenu-label {
        font-size: ${theme.typography.fontSize.xs};
      }
    }
  }
`;

/**
 * Creates animation keyframes for menu
 * @returns {string} CSS string for animations
 */
export const createMenuAnimations = (): string => css`
  @keyframes menu-item-in {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes menu-item-out {
    from {
      opacity: 1;
      transform: translateY(0);
    }
    to {
      opacity: 0;
      transform: translateY(-10px);
    }
  }
  
  @keyframes menu-submenu-expand {
    from {
      opacity: 0;
      max-height: 0;
    }
    to {
      opacity: 1;
      max-height: 1000px;
    }
  }
  
  @keyframes menu-submenu-collapse {
    from {
      opacity: 1;
      max-height: 1000px;
    }
    to {
      opacity: 0;
      max-height: 0;
    }
  }
  
  @keyframes menu-collapse {
    from {
      width: 240px;
    }
    to {
      width: 64px;
    }
  }
  
  @keyframes menu-expand {
    from {
      width: 64px;
    }
    to {
      width: 240px;
    }
  }
`;
