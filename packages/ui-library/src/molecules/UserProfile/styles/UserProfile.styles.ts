/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IUserProfileStyleConfig, UserProfileVariant, UserProfileLayout } from '../interfaces/IUserProfile';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for UserProfile component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IUserProfileStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createUserProfileStyles = (theme: ThemeTokens, config: IUserProfileStyleConfig = {}): string => {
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
  const layoutStyles: Record<UserProfileLayout, string> = {
    card: css`
      display: flex;
      flex-direction: column;
      max-width: 400px;
      border-radius: ${theme.radius.lg};
      overflow: hidden;
    `,
    list: css`
      display: flex;
      align-items: center;
      gap: ${theme.spacing.md};
      padding: ${theme.spacing.md};
      border-radius: ${theme.radius.md};
    `,
    compact: css`
      display: flex;
      align-items: center;
      gap: ${theme.spacing.sm};
      padding: ${theme.spacing.sm};
      border-radius: ${theme.radius.sm};
    `,
    detailed: css`
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.lg};
      padding: ${theme.spacing.lg};
      border-radius: ${theme.radius.lg};
    `,
    sidebar: css`
      display: flex;
      flex-direction: column;
      width: 280px;
      border-right: 1px solid ${colors.border};
      height: 100%;
    `
  };

  return css`
    .user-profile {
      display: flex;
      flex-direction: column;
      width: 100%;
      position: relative;
      background: ${colors.background};
      border: 1px solid ${colors.border};
      border-radius: ${theme.radius.md};
      transition: all 0.2s ease;
      
      ${config.bordered ? css`
        border: 1px solid ${colors.border};
      ` : ''}
      
      ${config.disabled ? css`
        opacity: 0.5;
        pointer-events: none;
      ` : ''}
      
      &:hover {
        border-color: ${colors.hover};
      }
      
      &:focus-within {
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 2px ${colors.focus};
      }
      
      ${config.layout ? layoutStyles[config.layout] : ''}
      
      .user-profile-cover {
        position: relative;
        width: 100%;
        height: ${config.layout === 'card' ? '120px' : '200px'};
        background: ${colors.border};
        overflow: hidden;
        
        .user-profile-cover-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          cursor: pointer;
          transition: transform 0.2s ease;
          
          &:hover {
            transform: scale(1.05);
          }
        }
        
        .user-profile-cover-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.3) 100%);
          display: flex;
          align-items: flex-end;
          padding: ${theme.spacing.md};
        }
      }
      
      .user-profile-header {
        display: flex;
        align-items: flex-end;
        gap: ${theme.spacing.md};
        padding: ${theme.spacing.md};
        position: relative;
        
        ${config.layout === 'card' ? css`
          margin-top: -40px;
        ` : ''}
        
        .user-profile-avatar {
          position: relative;
          border: 3px solid ${colors.background};
          border-radius: 50%;
          overflow: hidden;
          cursor: pointer;
          transition: transform 0.2s ease;
          
          &:hover {
            transform: scale(1.05);
          }
          
          .user-profile-avatar-image {
            width: 80px;
            height: 80px;
            object-fit: cover;
            border-radius: 50%;
          }
          
          .user-profile-avatar-placeholder {
            width: 80px;
            height: 80px;
            background: ${colors.border};
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: ${theme.typography.fontSize.xl};
            color: ${colors.textSecondary};
          }
          
          .user-profile-online-status {
            position: absolute;
            bottom: 5px;
            right: 5px;
            width: 16px;
            height: 16px;
            border-radius: 50%;
            border: 2px solid ${colors.background};
            
            &.online {
              background: ${colors.success};
            }
            
            &.offline {
              background: ${colors.textSecondary};
            }
            
            &.away {
              background: ${colors.warning};
            }
          }
          
          .user-profile-verification-badge {
            position: absolute;
            top: -5px;
            right: -5px;
            width: 20px;
            height: 20px;
            background: ${colors.info};
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 12px;
            color: ${theme.colors.text.inverse};
            border: 2px solid ${colors.background};
          }
        }
        
        .user-profile-info {
          flex: 1;
          
          .user-profile-name {
            font-size: ${theme.typography.fontSize.lg};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${colors.text};
            margin: 0 0 ${theme.spacing.xs} 0;
            display: flex;
            align-items: center;
            gap: ${theme.spacing.xs};
            
            .user-profile-username {
              color: ${colors.textSecondary};
              font-weight: ${theme.typography.fontWeight.normal};
              font-size: ${theme.typography.fontSize.sm};
            }
          }
          
          .user-profile-title {
            font-size: ${theme.typography.fontSize.sm};
            color: ${colors.textSecondary};
            margin: 0 0 ${theme.spacing.xs} 0;
          }
          
          .user-profile-location {
            font-size: ${theme.typography.fontSize.sm};
            color: ${colors.textSecondary};
            margin: 0;
            display: flex;
            align-items: center;
            gap: ${theme.spacing.xs};
          }
        }
      }
      
      .user-profile-bio {
        padding: 0 ${theme.spacing.md} ${theme.spacing.md} ${theme.spacing.md};
        
        .user-profile-bio-text {
          font-size: ${theme.typography.fontSize.sm};
          color: ${colors.textSecondary};
          line-height: 1.5;
          margin: 0;
          
          /* Truncate text */
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      }
      
      .user-profile-stats {
        display: flex;
        justify-content: space-around;
        padding: ${theme.spacing.md};
        border-top: 1px solid ${colors.border};
        border-bottom: 1px solid ${colors.border};
        
        .user-profile-stat {
          text-align: center;
          cursor: pointer;
          transition: transform 0.2s ease;
          
          &:hover {
            transform: translateY(-2px);
          }
          
          .user-profile-stat-value {
            font-size: ${theme.typography.fontSize.lg};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${colors.text};
            display: block;
          }
          
          .user-profile-stat-label {
            font-size: ${theme.typography.fontSize.xs};
            color: ${colors.textSecondary};
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }
        }
      }
      
      .user-profile-social-links {
        display: flex;
        gap: ${theme.spacing.sm};
        padding: ${theme.spacing.md};
        justify-content: center;
        
        .user-profile-social-link {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: ${colors.border};
          display: flex;
          align-items: center;
          justify-content: center;
          color: ${colors.textSecondary};
          text-decoration: none;
          transition: all 0.2s ease;
          
          &:hover {
            background: ${colors.info};
            color: ${theme.colors.text.inverse};
            transform: translateY(-2px);
          }
        }
      }
      
      .user-profile-actions {
        display: flex;
        gap: ${theme.spacing.sm};
        padding: ${theme.spacing.md};
        
        .user-profile-action {
          flex: 1;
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
          text-decoration: none;
          
          &:hover:not(:disabled) {
            background: ${colors.hover};
          }
          
          &:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }
          
          &.primary {
            background: ${colors.info};
            color: ${theme.colors.text.inverse};
            border-color: ${colors.info};
            
            &:hover:not(:disabled) {
              background: ${colors.hover};
            }
          }
          
          &.success {
            background: ${colors.success};
            color: ${theme.colors.text.inverse};
            border-color: ${colors.success};
            
            &:hover:not(:disabled) {
              background: ${colors.hover};
            }
          }
          
          &.warning {
            background: ${colors.warning};
            color: ${theme.colors.text.inverse};
            border-color: ${colors.warning};
            
            &:hover:not(:disabled) {
              background: ${colors.hover};
            }
          }
          
          &.danger {
            background: ${colors.error};
            color: ${theme.colors.text.inverse};
            border-color: ${colors.error};
            
            &:hover:not(:disabled) {
              background: ${colors.hover};
            }
          }
        }
      }
      
      .user-profile-sections {
        display: flex;
        flex-direction: column;
        gap: ${theme.spacing.md};
        padding: ${theme.spacing.md};
        
        .user-profile-section {
          border: 1px solid ${colors.border};
          border-radius: ${theme.radius.md};
          overflow: hidden;
          
          .user-profile-section-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: ${theme.spacing.md};
            background: ${colors.hover};
            cursor: pointer;
            transition: background 0.2s ease;
            
            &:hover {
              background: ${colors.focus};
            }
            
            .user-profile-section-title {
              display: flex;
              align-items: center;
              gap: ${theme.spacing.sm};
              font-size: ${theme.typography.fontSize.sm};
              font-weight: ${theme.typography.fontWeight.semibold};
              color: ${colors.text};
              margin: 0;
            }
            
            .user-profile-section-toggle {
              display: flex;
              align-items: center;
              justify-content: center;
              width: 24px;
              height: 24px;
              border-radius: 50%;
              background: ${colors.background};
              border: 1px solid ${colors.border};
              color: ${colors.textSecondary};
              cursor: pointer;
              transition: all 0.2s ease;
              
              &:hover {
                background: ${colors.hover};
              }
            }
          }
          
          .user-profile-section-content {
            padding: ${theme.spacing.md};
            background: ${colors.background};
            
            &.collapsed {
              display: none;
            }
          }
        }
      }
    }
    
    .user-profile-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .user-profile-error {
      margin-top: ${theme.spacing.xs};
      font-size: ${theme.typography.fontSize.sm};
      color: ${colors.error};
      line-height: 1.4;
    }
    
    .user-profile-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
      text-align: center;
      
      .user-profile-empty-icon {
        font-size: ${theme.typography.fontSize.xl};
        margin-bottom: ${theme.spacing.sm};
        opacity: 0.5;
      }
      
      .user-profile-empty-text {
        margin-bottom: ${theme.spacing.sm};
      }
    }
  `;
};

/**
 * Creates responsive styles for UserProfile
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .user-profile {
      .user-profile-header {
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: ${theme.spacing.sm};
        
        .user-profile-avatar {
          .user-profile-avatar-image {
            width: 60px;
            height: 60px;
          }
          
          .user-profile-avatar-placeholder {
            width: 60px;
            height: 60px;
          }
        }
      }
      
      .user-profile-stats {
        .user-profile-stat {
          .user-profile-stat-value {
            font-size: ${theme.typography.fontSize.base};
          }
        }
      }
      
      .user-profile-actions {
        flex-direction: column;
        
        .user-profile-action {
          width: 100%;
        }
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .user-profile {
      .user-profile-cover {
        height: 120px;
      }
      
      .user-profile-header {
        padding: ${theme.spacing.sm};
      }
      
      .user-profile-bio {
        padding: 0 ${theme.spacing.sm} ${theme.spacing.sm} ${theme.spacing.sm};
      }
      
      .user-profile-stats {
        padding: ${theme.spacing.sm};
      }
      
      .user-profile-social-links {
        padding: ${theme.spacing.sm};
      }
      
      .user-profile-actions {
        padding: ${theme.spacing.sm};
      }
      
      .user-profile-sections {
        padding: ${theme.spacing.sm};
        
        .user-profile-section {
          .user-profile-section-header {
            padding: ${theme.spacing.sm};
          }
          
          .user-profile-section-content {
            padding: ${theme.spacing.sm};
          }
        }
      }
    }
  }
`;

/**
 * Creates animation keyframes for user profile
 * @returns {string} CSS string for animations
 */
export const createUserProfileAnimations = (): string => css`
  @keyframes user-profile-fade-in {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes user-profile-slide-in {
    from {
      opacity: 0;
      transform: translateX(-20px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes user-profile-avatar-pulse {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.05);
    }
  }
  
  @keyframes user-profile-loading-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  @keyframes user-profile-section-expand {
    from {
      opacity: 0;
      max-height: 0;
    }
    to {
      opacity: 1;
      max-height: 500px;
    }
  }
  
  @keyframes user-profile-section-collapse {
    from {
      opacity: 1;
      max-height: 500px;
    }
    to {
      opacity: 0;
      max-height: 0;
    }
  }
`;
