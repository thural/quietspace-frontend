/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IHeaderStyleConfig, HeaderVariant, HeaderLayout, HeaderSize } from '../interfaces/IHeader';

/**
 * Creates base styles for Header component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IHeaderStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createHeaderStyles = (theme: ThemeTokens, config: IHeaderStyleConfig = {}): string => {
  const sizeMap: Record<HeaderSize, { padding: string; fontSize: string; gap: string; height: string; iconSize: string }> = {
    xs: { padding: '4px 8px', fontSize: theme.typography.fontSize.xs, gap: theme.spacing.xs, height: '40px', iconSize: '14px' },
    sm: { padding: '6px 12px', fontSize: theme.typography.fontSize.sm, gap: theme.spacing.xs, height: '48px', iconSize: '16px' },
    md: { padding: '8px 16px', fontSize: theme.typography.fontSize.base, gap: theme.spacing.sm, height: '56px', iconSize: '18px' },
    lg: { padding: '12px 20px', fontSize: theme.typography.fontSize.lg, gap: theme.spacing.sm, height: '64px', iconSize: '20px' },
    xl: { padding: '16px 24px', fontSize: theme.typography.fontSize.xl, gap: theme.spacing.md, height: '72px', iconSize: '24px' }
  };

  const headerSize = sizeMap[config.size || 'md'];

  // Add height property to config if not present
  const configWithHeight = {
    ...config,
    height: config.height || headerSize.height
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
  const layoutStyles: Record<HeaderLayout, string> = {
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
      
      .header-left {
        flex: 1;
        display: flex;
        align-items: center;
        gap: ${theme.spacing.md};
      }
      
      .header-right {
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
    .header {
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
      z-index: 1000;
      
      ${config.bordered ? css`
        border: 1px solid ${colors.border};
      ` : ''}
      
      ${config.disabled ? css`
        opacity: 0.5;
        pointer-events: none;
      ` : ''}
      
      ${config.sticky ? css`
        position: sticky;
        top: 0;
      ` : ''}
      
      ${config.fixed ? css`
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 1000;
      ` : ''}
      
      &:hover {
        border-color: ${colors.hover};
      }
      
      &:focus-within {
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 2px ${colors.focus};
      }
      
      ${config.layout ? layoutStyles[config.layout] : ''}
      
      .header-section {
        display: flex;
        align-items: center;
        gap: ${size.gap};
        
        &.logo {
          flex-shrink: 0;
          
          .header-logo {
            display: flex;
            align-items: center;
            gap: ${theme.spacing.sm};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
              opacity: 0.8;
            }
            
            .header-logo-image {
              height: 32px;
              width: auto;
              object-fit: contain;
            }
            
            .header-logo-text {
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
          
          .header-title {
            font-size: ${size.fontSize};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${colors.text};
            margin: 0;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }
          
          .header-subtitle {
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
          
          .header-nav-item {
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
            
            .header-nav-icon {
              display: flex;
              align-items: center;
              justify-content: center;
              width: ${size.iconSize};
              height: ${size.iconSize};
            }
            
            .header-nav-badge {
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
        
        &.search {
          flex: 1;
          max-width: 400px;
          
          .header-search-input {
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
        
        &.user {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          cursor: pointer;
          transition: all 0.2s ease;
          
          &:hover {
            opacity: 0.8;
          }
          
          .header-user-avatar {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            object-fit: cover;
          }
          
          .header-user-info {
            display: flex;
            flex-direction: column;
            gap: ${theme.spacing.xs};
            
            .header-user-name {
              font-size: ${theme.typography.fontSize.sm};
              font-weight: ${theme.typography.fontWeight.semibold};
              color: ${colors.text};
              margin: 0;
            }
            
            .header-user-email {
              font-size: ${theme.typography.fontSize.xs};
              color: ${colors.textSecondary};
              margin: 0;
            }
          }
          
          .header-user-status {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: ${colors.success};
            
            &.online {
              background: ${colors.success};
            }
            
            &.offline {
              background: ${colors.textSecondary};
            }
            
            &.away {
              background: ${colors.warning};
            }
            
            &.busy {
              background: ${colors.error};
            }
          }
        }
        
        &.actions {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          
          .header-action {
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
            position: relative;
            
            &:hover:not(:disabled) {
              background: ${colors.hover};
              border-color: ${colors.focus};
            }
            
            &:disabled {
              opacity: 0.5;
              cursor: not-allowed;
            }
            
            &.primary {
              background: ${colors.info};
              color: ${theme.colors.text.inverse};
              border-color: ${colors.info};
            }
            
            &.success {
              background: ${colors.success};
              color: ${theme.colors.text.inverse};
              border-color: ${colors.success};
            }
            
            &.warning {
              background: ${colors.warning};
              color: ${theme.colors.text.inverse};
              border-color: ${colors.warning};
            }
            
            &.danger {
              background: ${colors.error};
              color: ${theme.colors.text.inverse};
              border-color: ${colors.error};
            }
            
            .header-action-icon {
              display: flex;
              align-items: center;
              justify-content: center;
              width: ${size.iconSize};
              height: ${size.iconSize};
            }
            
            .header-action-badge {
              position: absolute;
              top: -4px;
              right: -4px;
              display: flex;
              align-items: center;
              justify-content: center;
              min-width: 16px;
              height: 16px;
              padding: ${theme.spacing.xs};
              background: ${colors.error};
              color: ${theme.colors.text.inverse};
              border-radius: 50%;
              font-size: ${theme.typography.fontSize.xs};
              font-weight: ${theme.typography.fontWeight.semibold};
            }
          }
        }
        
        &.notifications {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          cursor: pointer;
          transition: all 0.2s ease;
          position: relative;
          
          &:hover {
            opacity: 0.8;
          }
          
          .header-notification-icon {
            display: flex;
            align-items: center;
            justify-content: center;
            width: ${size.iconSize};
            height: ${size.iconSize};
            color: ${colors.icon};
          }
          
          .header-notification-badge {
            position: absolute;
            top: -4px;
            right: -4px;
            display: flex;
            align-items: center;
            justify-content: center;
            min-width: 16px;
            height: 16px;
            padding: ${theme.spacing.xs};
            background: ${colors.error};
            color: ${theme.colors.text.inverse};
            border-radius: 50%;
            font-size: ${theme.typography.fontSize.xs};
            font-weight: ${theme.typography.fontWeight.semibold};
          }
        }
      }
    }
    
    .header-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .header-error {
      margin-top: ${theme.spacing.xs};
      font-size: ${theme.typography.fontSize.sm};
      color: ${colors.error};
      line-height: 1.4;
    }
    
    .header-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
      text-align: center;
      
      .header-empty-icon {
        font-size: ${theme.typography.fontSize.xl};
        margin-bottom: ${theme.spacing.sm};
        opacity: 0.5;
      }
      
      .header-empty-text {
        margin-bottom: ${theme.spacing.sm};
      }
    }
  `;
};

/**
 * Creates responsive styles for Header
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .header {
      padding: ${theme.spacing.sm};
      height: 48px;
      
      .header-section {
        &.navigation {
          .header-nav-item {
            padding: ${theme.spacing.xs} ${theme.spacing.sm};
            font-size: ${theme.typography.fontSize.sm};
          }
        }
        
        &.search {
          max-width: 200px;
        }
        
        &.user {
          .header-user-avatar {
            width: 28px;
            height: 28px;
          }
          
          .header-user-info {
            .header-user-name {
              font-size: ${theme.typography.fontSize.sm};
            }
            
            .header-user-email {
              font-size: ${theme.typography.fontSize.xs};
            }
          }
        }
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .header {
      .header-section {
        &.title {
          .header-title {
            font-size: ${theme.typography.fontSize.base};
          }
        }
        
        &.navigation {
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          
          &::-webkit-scrollbar {
            height: 4px;
          }
          
          &::-webkit-scrollbar-track {
            background: ${theme.colors.border.light};
            border-radius: ${theme.radius.sm};
          }
          
          &::-webkit-scrollbar-thumb {
            background: ${theme.colors.border.medium};
            border-radius: ${theme.radius.sm};
          }
        }
      }
    }
  }
`;

/**
 * Creates animation keyframes for header
 * @returns {string} CSS string for animations
 */
export const createHeaderAnimations = (): string => css`
  @keyframes header-slide-in {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes header-fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
  
  @keyframes header-highlight {
    0%, 100% {
      background-color: transparent;
    }
    50% {
      background-color: rgba(59, 130, 246, 0.1);
    }
  }
  
  @keyframes header-loading-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  @keyframes header-pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
`;
