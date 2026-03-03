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
      disabled: theme.colors.text.disabled
    },
    dark: {
      background: theme.colors.background.dark,
      border: theme.colors.border.dark,
      hover: theme.colors.background.darkHover,
      selected: theme.colors.brand[200],
      selectedColor: theme.colors.brand[500],
      text: theme.colors.text.inverse,
      textSecondary: theme.colors.text.inverseSecondary,
      icon: theme.colors.text.inverseSecondary,
      disabled: theme.colors.text.inverseDisabled
    },
    minimal: {
      background: 'transparent',
      border: 'transparent',
      hover: theme.colors.background.secondary,
      selected: theme.colors.brand[50],
      selectedColor: theme.colors.brand[600],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      icon: theme.colors.text.secondary,
      disabled: theme.colors.text.disabled
    }
  };

  const { variant = 'default', mode = 'vertical', size = 'md', theme: menuTheme = 'light' } = config;
  const colors = variantColors[variant];
  const currentSize = sizeMap[size];

  return css`
    .menu {
      display: flex;
      flex-direction: ${mode === 'vertical' ? 'column' : 'row'};
      background: ${colors.background};
      border: 1px solid ${colors.border};
      border-radius: ${theme.radius.md};
      padding: ${theme.spacing.xs};
      min-width: ${mode === 'vertical' ? '200px' : 'auto'};
      box-shadow: ${theme.shadows.sm};
    }

    .menu-item,
    .menu-submenu-title {
      display: flex;
      align-items: center;
      gap: ${currentSize.gap};
      padding: ${currentSize.padding};
      min-height: ${currentSize.height};
      color: ${colors.text};
      text-decoration: none;
      border-radius: ${theme.radius.sm};
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeInOut};
      cursor: pointer;
      user-select: none;

      &:hover {
        background: ${colors.hover};
        color: ${colors.text};
      }

      &:focus {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: -2px;
      }

      &:active {
        transform: scale(0.98);
      }

      &[aria-selected="true"] {
        background: ${colors.selected};
        color: ${colors.selectedColor};
        font-weight: ${theme.typography.fontWeight.medium};
      }

      &[aria-disabled="true"] {
        color: ${colors.disabled};
        cursor: not-allowed;
        opacity: 0.6;

        &:hover {
          background: transparent;
        }
      }
    }

    .menu-item-icon,
    .menu-submenu-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: ${currentSize.iconSize};
      color: ${colors.icon};
      transition: color ${theme.animation.duration.fast} ${theme.animation.easing.easeInOut};
    }

    .menu-item-label,
    .menu-submenu-label {
      flex: 1;
      font-size: ${currentSize.fontSize};
      font-weight: ${theme.typography.fontWeight.normal};
      line-height: 1.4;
    }

    .menu-item-badge,
    .menu-submenu-badge {
      display: flex;
      align-items: center;
      justify-content: center;
      min-width: 20px;
      height: 20px;
      padding: 0 6px;
      background: ${theme.colors.brand[500]};
      color: white;
      font-size: ${theme.typography.fontSize.xs};
      font-weight: ${theme.typography.fontWeight.medium};
      border-radius: ${theme.radius.full};
      margin-left: auto;
    }

    .menu-group {
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.xs};

      &:not(:last-child) {
        margin-bottom: ${theme.spacing.sm};
        padding-bottom: ${theme.spacing.sm};
        border-bottom: 1px solid ${colors.border};
      }
    }

    .menu-group-title {
      padding: ${currentSize.padding};
      font-size: ${theme.typography.fontSize.sm};
      font-weight: ${theme.typography.fontWeight.semibold};
      color: ${colors.textSecondary};
      text-transform: uppercase;
      letter-spacing: 0.5px;
      
      ${config.collapsed && css`
        display: none;
      `}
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
 * Creates animation styles for Menu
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

  @keyframes submenu-open {
    from {
      opacity: 0;
      transform: scale(0.95);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes submenu-close {
    from {
      opacity: 1;
      transform: scale(1);
    }
    to {
      opacity: 0;
      transform: scale(0.95);
    }
  }

  .menu-item {
    animation: menu-item-in 0.3s ease-out;
  }

  .menu-submenu {
    animation: submenu-open 0.2s ease-out;
  }

  .menu-item.removing {
    animation: menu-item-out 0.2s ease-in;
  }

  .menu-submenu.closing {
    animation: submenu-close 0.2s ease-in;
  }
`;
