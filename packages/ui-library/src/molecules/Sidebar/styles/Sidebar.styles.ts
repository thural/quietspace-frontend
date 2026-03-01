/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ISidebarStyleConfig, SidebarVariant, SidebarLayout, SidebarPosition } from '../interfaces/ISidebar';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Sidebar component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ISidebarStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createSidebarStyles = (theme: ThemeTokens, config: ISidebarStyleConfig = {}): string => {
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
  const layoutStyles: Record<SidebarLayout, string> = {
    vertical: css`
      display: flex;
      flex-direction: column;
      height: 100%;
    `,
    horizontal: css`
      display: flex;
      flex-direction: row;
      width: 100%;
    `,
    compact: css`
      display: flex;
      flex-direction: column;
      height: 100%;
      
      .sidebar-item {
        padding: ${theme.spacing.sm};
      }
    `,
    expanded: css`
      display: flex;
      flex-direction: column;
      height: 100%;
      
      .sidebar-item {
        padding: ${theme.spacing.md};
      }
    `
  };

  // Position styles
  const positionStyles: Record<SidebarPosition, string> = {
    left: css`
      left: 0;
      top: 0;
      bottom: 0;
      border-right: 1px solid ${colors.border};
    `,
    right: css`
      right: 0;
      top: 0;
      bottom: 0;
      border-left: 1px solid ${colors.border};
    `,
    top: css`
      top: 0;
      left: 0;
      right: 0;
      border-bottom: 1px solid ${colors.border};
    `,
    bottom: css`
      bottom: 0;
      left: 0;
      right: 0;
      border-top: 1px solid ${colors.border};
    `
  };

  return css`
    .sidebar {
      display: flex;
      flex-direction: column;
      width: ${config.width || '280px'};
      height: 100%;
      position: ${config.fixed ? 'fixed' : 'relative'};
      background: ${colors.background};
      border: 1px solid ${colors.border};
      border-radius: ${theme.radius.md};
      transition: all 0.2s ease;
      z-index: ${theme.zIndex.sidebar};
      
      ${config.bordered ? css`
        border: 1px solid ${colors.border};
      ` : ''}
      
      ${config.disabled ? css`
        opacity: 0.5;
        pointer-events: none;
      ` : ''}
      
      ${config.collapsed ? css`
        width: ${theme.spacing.lg};
      ` : ''}
      
      ${config.position ? positionStyles[config.position] : ''}
      
      ${config.layout ? layoutStyles[config.layout] : ''}
      
      ${config.sticky ? css`
        position: sticky;
        top: 0;
      ` : ''}
      
      &:hover {
        border-color: ${colors.hover};
      }
      
      &:focus-within {
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 2px ${colors.focus};
      }
      
      .sidebar-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: ${size.padding};
        border-bottom: 1px solid ${colors.border};
        
        .sidebar-title {
          font-size: ${size.fontSize};
          font-weight: ${theme.typography.fontWeight.semibold};
          color: ${colors.text};
          margin: 0;
        }
        
        .sidebar-actions {
          display: flex;
          gap: ${theme.spacing.sm};
          
          .sidebar-button {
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
      
      .sidebar-search {
        padding: ${theme.spacing.md};
        border-bottom: 1px solid ${colors.border};
        
        .sidebar-search-input {
          width: 100%;
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          background: ${colors.background};
          border: 1px solid ${colors.border};
          border-radius: ${theme.radius.md};
          font-size: ${theme.typography.fontSize.base};
          color: ${colors.text};
          transition: all 0.2s ease;
          
          &:focus {
            outline: none;
            border-color: ${theme.colors.brand[500]};
            box-shadow: 0 0 0 2px ${colors.focus};
          }
          
          &::placeholder {
            color: ${colors.placeholder};
          }
        }
      }
      
      .sidebar-content {
        display: flex;
        flex: 1;
        flex-direction: column;
        overflow-y: auto;
        overflow-x: hidden;
        
        .sidebar-section {
          margin-bottom: ${theme.spacing.md};
          
          .sidebar-section-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            cursor: pointer;
            transition: background 0.2s ease;
            
            &:hover {
              background: ${colors.hover};
            }
            
            .sidebar-section-title {
              display: flex;
              align-items: center;
              gap: ${theme.spacing.sm};
              font-size: ${theme.typography.fontSize.sm};
              font-weight: ${theme.typography.fontWeight.semibold};
              color: ${colors.text};
              margin: 0;
            }
            
            .sidebar-section-toggle {
              display: flex;
              align-items: center;
              justify-content: center;
              width: 20px;
              height: 20px;
              border-radius: 50%;
              background: ${colors.background};
              border: 1px solid ${colors.border};
              color: ${colors.icon};
              font-size: ${theme.typography.fontSize.xs};
              transition: all 0.2s ease;
            }
          }
          
          .sidebar-section-content {
            display: flex;
            flex-direction: column;
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            
            &.collapsed {
              display: none;
            }
          }
        }
        
        .sidebar-item {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          padding: ${theme.spacing.sm} ${theme.spacing.md};
          cursor: pointer;
          transition: all 0.2s ease;
          border-radius: ${theme.radius.sm};
          
          &:hover {
            background: ${colors.hover};
          }
          
          &.active {
            background: ${colors.selected};
            color: ${colors.text};
          }
          
          &.disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }
          
          .sidebar-item-icon {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 20px;
            height: 20px;
            color: ${colors.icon};
            font-size: ${theme.typography.fontSize.sm};
          }
          
          .sidebar-item-content {
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: space-between;
            
            .sidebar-item-label {
              font-size: ${theme.typography.fontSize.sm};
              color: ${colors.text};
              margin: 0;
            }
            
            .sidebar-item-badge {
              display: flex;
              align-items: center;
              justify-content: center;
              padding: ${theme.spacing.xs} ${theme.spacing.sm};
              background: ${colors.info};
              color: ${theme.colors.text.inverse};
              border-radius: ${theme.radius.sm};
              font-size: ${theme.typography.fontSize.xs};
              font-weight: ${theme.typography.fontWeight.semibold};
            }
          }
          
          .sidebar-item-children {
            display: flex;
            flex-direction: column;
            margin-left: ${theme.spacing.lg};
            margin-top: ${theme.spacing.sm};
          }
        }
      }
      
      .sidebar-footer {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: ${size.padding};
        border-top: 1px solid ${colors.border};
        margin-top: auto;
        
        .sidebar-footer-content {
          font-size: ${theme.typography.fontSize.sm};
          color: ${colors.textSecondary};
          text-align: center;
        }
      }
    }
    
    .sidebar-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .sidebar-error {
      margin-top: ${theme.spacing.xs};
      font-size: ${theme.typography.fontSize.sm};
      color: ${colors.error};
      line-height: 1.4;
    }
    
    .sidebar-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
      text-align: center;
      
      .sidebar-empty-icon {
        font-size: ${theme.typography.fontSize.xl};
        margin-bottom: ${theme.spacing.sm};
        opacity: 0.5;
      }
      
      .sidebar-empty-text {
        margin-bottom: ${theme.spacing.sm};
      }
    }
  `;
};

/**
 * Creates responsive styles for Sidebar
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .sidebar {
      width: ${theme.spacing.xl};
      
      .sidebar-header {
        padding: ${theme.spacing.sm};
        
        .sidebar-title {
          font-size: ${theme.typography.fontSize.base};
        }
      }
      
      .sidebar-content {
        .sidebar-item {
          padding: ${theme.spacing.sm};
          
          .sidebar-item-content {
            .sidebar-item-label {
              font-size: ${theme.typography.fontSize.sm};
            }
          }
        }
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .sidebar {
      width: ${theme.spacing.lg};
      
      &.collapsed {
        width: ${theme.spacing.md};
      }
    }
  }
`;

/**
 * Creates animation keyframes for sidebar
 * @returns {string} CSS string for animations
 */
export const createSidebarAnimations = (): string => css`
  @keyframes sidebar-slide-in {
    from {
      opacity: 0;
      transform: translateX(-20px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes sidebar-fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
  
  @keyframes sidebar-highlight {
    0%, 100% {
      background-color: transparent;
    }
    50% {
      background-color: rgba(59, 130, 246, 0.1);
    }
  }
  
  @keyframes sidebar-loading-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  @keyframes sidebar-pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
`;
