/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IFooterStyleConfig, FooterVariant, FooterLayout } from '../interfaces/IFooter';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Footer component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IFooterStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createFooterStyles = (theme: ThemeTokens, config: IFooterStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, { padding: string; fontSize: string; gap: string; height: string; iconSize: string }> = {
    xs: { padding: '4px 8px', fontSize: theme.typography.fontSize.xs, gap: theme.spacing.xs, height: '40px', iconSize: '14px' },
    sm: { padding: '6px 12px', fontSize: theme.typography.fontSize.sm, gap: theme.spacing.xs, height: '48px', iconSize: '16px' },
    md: { padding: '8px 16px', fontSize: theme.typography.fontSize.base, gap: theme.spacing.sm, height: '56px', iconSize: '18px' },
    lg: { padding: '12px 20px', fontSize: theme.typography.fontSize.lg, gap: theme.spacing.sm, height: '64px', iconSize: '20px' },
    xl: { padding: '16px 24px', fontSize: theme.typography.fontSize.xl, gap: theme.spacing.md, height: '72px', iconSize: '24px' }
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
  const layoutStyles: Record<FooterLayout, string> = {
    default: css`
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: ${theme.spacing.md};
    `,
    centered: css`
      display: flex;
      align-items: center;
      justify-content: center;
      gap: ${theme.spacing.md};
    `,
    split: css`
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: ${theme.spacing.md};
      
      .footer-left {
        flex: 1;
        display: flex;
        align-items: center;
        gap: ${theme.spacing.md};
      }
      
      .footer-right {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: ${theme.spacing.md};
      }
    `,
    stacked: css`
      display: flex;
      flex-direction: column;
      align-items: stretch;
      gap: ${theme.spacing.sm};
    `
  };

  return css`
    .footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      height: ${config.height || size.height};
      padding: ${size.padding};
      background: ${colors.background};
      border: 1px solid ${colors.border};
      border-radius: ${theme.radius.md};
      transition: all 0.2s ease;
      z-index: 100;
      
      ${config.bordered ? css`
        border: 1px solid ${colors.border};
      ` : ''}
      
      ${config.disabled ? css`
        opacity: 0.5;
        pointer-events: none;
      ` : ''}
      
      ${config.sticky ? css`
        position: sticky;
        bottom: 0;
      ` : ''}
      
      ${config.fixed ? css`
        position: fixed;
        bottom: 0;
        left: 0;
        right: 0;
        z-index: 100;
      ` : ''}
      
      &:hover {
        border-color: ${colors.hover};
      }
      
      &:focus-within {
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 2px ${colors.focus};
      }
      
      ${config.layout ? layoutStyles[config.layout] : ''}
      
      .footer-section {
        display: flex;
        align-items: center;
        gap: ${size.gap};
        
        &.logo {
          flex-shrink: 0;
          
          .footer-logo {
            display: flex;
            align-items: center;
            gap: ${theme.spacing.sm};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
              opacity: 0.8;
            }
            
            .footer-logo-image {
              height: 32px;
              width: auto;
              object-fit: contain;
            }
            
            .footer-logo-text {
              font-size: ${theme.typography.fontSize.lg};
              font-weight: ${theme.typography.fontWeight.semibold};
              color: ${colors.text};
              text-decoration: none;
            }
          }
        }
        
        &.title {
          flex: 1;
          min-width: 0;
          
          .footer-title {
            font-size: ${size.fontSize};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${colors.text};
            margin: 0;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }
          
          .footer-subtitle {
            font-size: ${theme.typography.fontSize.sm};
            color: ${colors.textSecondary};
            margin: 0;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }
        }
        
        &.navigation {
          flex: 1;
          display: flex;
          align-items: center;
          gap: ${theme.spacing.md};
          overflow-x: auto;
          overflow-y: hidden;
          
          .footer-nav-item {
            display: flex;
            align-items: center;
            gap: ${theme.spacing.sm};
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            border-radius: ${theme.radius.sm};
            color: ${colors.text};
            text-decoration: none;
            transition: all 0.2s ease;
            white-space: nowrap;
            
            &:hover {
              background: ${colors.hover};
              color: ${colors.text};
            }
            
            &.active {
              background: ${colors.selected};
              color: ${colors.text};
            }
            
            &.disabled {
              opacity: 0.5;
              cursor: not-allowed;
            }
            
            .footer-nav-icon {
              display: flex;
              align-items: center;
              justify-content: center;
              width: ${size.iconSize};
              height: ${size.iconSize};
            }
            
            .footer-nav-badge {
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
        }
        
        &.social-links {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.md};
          
          .footer-social-link {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            background: ${colors.background};
            border: 1px solid ${colors.border};
            color: ${colors.icon};
            text-decoration: none;
            transition: all 0.2s ease;
            
            &:hover {
              background: ${colors.hover};
              border-color: ${colors.focus};
              color: ${colors.text};
            }
            
            .footer-social-icon {
              font-size: ${theme.typography.fontSize.base};
            }
          }
        }
        
        &.copyright {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          
          .footer-copyright {
            font-size: ${theme.typography.fontSize.sm};
            color: ${colors.textSecondary};
            margin: 0;
            text-align: center;
          }
        }
        
        &.back-to-top {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          cursor: pointer;
          transition: all 0.2s ease;
          
          &:hover {
            opacity: 0.8;
          }
          
          .footer-back-to-top-icon {
            display: flex;
            align-items: center;
            justify-content: center;
            width: ${size.iconSize};
            height: ${size.iconSize};
            color: ${colors.icon};
          }
          
          .footer-back-to-top-text {
            font-size: ${theme.typography.fontSize.sm};
            color: ${colors.text};
          }
        }
      }
    }
    
    .footer-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .footer-error {
      margin-top: ${theme.spacing.xs};
      font-size: ${theme.typography.fontSize.sm};
      color: ${colors.error};
      line-height: 1.4;
    }
    
    .footer-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
      text-align: center;
      
      .footer-empty-icon {
        font-size: ${theme.typography.fontSize.xl};
        margin-bottom: ${theme.spacing.sm};
        opacity: 0.5;
      }
      
      .footer-empty-text {
        margin-bottom: ${theme.spacing.sm};
      }
    }
  `;
};

/**
 * Creates responsive styles for Footer
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .footer {
      padding: ${theme.spacing.sm};
      height: auto;
      min-height: 120px;
      
      .footer-section {
        &.navigation {
          .footer-nav-item {
            padding: ${theme.spacing.xs} ${theme.spacing.sm};
            font-size: ${theme.typography.fontSize.sm};
          }
        }
        
        &.social-links {
          .footer-social-link {
            width: 32px;
            height: 32px;
          }
        }
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .footer {
      flex-direction: column;
      gap: ${theme.spacing.md};
      
      .footer-section {
        width: 100%;
        justify-content: center;
      }
    }
  }
`;

/**
 * Creates animation keyframes for footer
 * @returns {string} CSS string for animations
 */
export const createFooterAnimations = (): string => css`
  @keyframes footer-slide-in {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes footer-fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
  
  @keyframes footer-highlight {
    0%, 100% {
      background-color: transparent;
    }
    50% {
      background-color: rgba(59, 130, 246, 0.1);
    }
  }
  
  @keyframes footer-loading-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  @keyframes footer-pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
`;
