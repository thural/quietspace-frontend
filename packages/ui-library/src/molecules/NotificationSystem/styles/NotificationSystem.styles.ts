/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { INotificationSystemStyleConfig, NotificationSystemVariant, NotificationSystemPosition, NotificationSystemAnimation } from '../interfaces/INotificationSystem';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for NotificationSystem component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {INotificationSystemStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createNotificationSystemStyles = (theme: ThemeTokens, config: INotificationSystemStyleConfig = {}): string => {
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
      error: theme.colors.semantic.error + '20',
      errorBorder: theme.colors.semantic.error,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      icon: theme.colors.text.secondary,
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      info: theme.colors.brand[500]
    },
    primary: {
      background: theme.colors.brand[50],
      border: theme.colors.brand[200],
      hover: theme.colors.brand[100],
      focus: theme.colors.brand[200],
      error: theme.colors.semantic.error + '20',
      errorBorder: theme.colors.semantic.error,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      icon: theme.colors.brand[500],
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      info: theme.colors.brand[600]
    },
    secondary: {
      background: theme.colors.background.secondary,
      border: theme.colors.border.light,
      hover: theme.colors.background.tertiary,
      focus: theme.colors.semantic.success + '20',
      error: theme.colors.semantic.error + '20',
      errorBorder: theme.colors.semantic.error,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      icon: theme.colors.semantic.success,
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      info: theme.colors.brand[500]
    },
    outline: {
      background: 'transparent',
      border: theme.colors.border.medium,
      hover: theme.colors.background.secondary,
      focus: theme.colors.brand[100],
      error: theme.colors.semantic.error + '20',
      errorBorder: theme.colors.semantic.error,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      icon: theme.colors.brand[500],
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      info: theme.colors.brand[500]
    },
    ghost: {
      background: 'transparent',
      border: 'transparent',
      hover: theme.colors.background.secondary,
      focus: theme.colors.brand[100],
      error: theme.colors.semantic.error + '20',
      errorBorder: theme.colors.semantic.error,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      icon: theme.colors.text.secondary,
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      info: theme.colors.brand[500]
    }
  };

  const colors = variantColors[config.variant || 'default'];
  const size = sizeMap[config.size || 'md'];

  // Position styles
  const positionStyles: Record<NotificationSystemPosition, string> = {
    'top-right': css`
      top: ${theme.spacing.md};
      right: ${theme.spacing.md};
    `,
    'top-left': css`
      top: ${theme.spacing.md};
      left: ${theme.spacing.md};
    `,
    'bottom-right': css`
      bottom: ${theme.spacing.md};
      right: ${theme.spacing.md};
    `,
    'bottom-left': css`
      bottom: ${theme.spacing.md};
      left: ${theme.spacing.md};
    `,
    'top-center': css`
      top: ${theme.spacing.md};
      left: 50%;
      transform: translateX(-50%);
    `,
    'bottom-center': css`
      bottom: ${theme.spacing.md};
      left: 50%;
      transform: translateX(-50%);
    `
  };

  // Animation styles
  const animationStyles: Record<NotificationSystemAnimation, string> = {
    slide: css`
      animation: notification-system-slide-in 0.3s ease-out;
    `,
    fade: css`
      animation: notification-system-fade-in 0.3s ease-out;
    `,
    bounce: css`
      animation: notification-system-bounce-in 0.5s ease-out;
    `,
    scale: css`
      animation: notification-system-scale-in 0.3s ease-out;
    `,
    flip: css`
      animation: notification-system-flip-in 0.4s ease-out;
    `
  };

  return css`
    .notification-system {
      position: fixed;
      z-index: 1000;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      background: ${colors.background};
      border: 1px solid ${colors.border};
      border-radius: ${theme.radius.md};
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      transition: all 0.2s ease;
      
      ${config.bordered ? css`
        border: 1px solid ${colors.border};
      ` : ''}
      
      ${config.disabled ? css`
        opacity: 0.5;
        pointer-events: none;
      ` : ''}
      
      ${positionStyles[config.position || 'top-right'] || ''}
      
      ${config.animation && animationStyles[config.animation]}
      
      .notification-system-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: ${size.padding};
        border-bottom: 1px solid ${colors.border};
        
        .notification-system-title {
          font-size: ${size.fontSize};
          font-weight: ${theme.typography.fontWeight.semibold};
          color: ${colors.text};
        }
        
        .notification-system-actions {
          display: flex;
          gap: ${theme.spacing.sm};
          
          .notification-system-button {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: ${theme.spacing.xs} ${theme.spacing.sm};
            background: transparent;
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
      
      .notification-system-content {
        max-height: 300px;
        overflow-y: auto;
        
        .notification-system-list {
          display: ${config.showNotifications ? 'block' : 'none'};
          
          .notification-system-item {
            display: flex;
            align-items: flex-start;
            padding: ${theme.spacing.sm};
            border-bottom: 1px solid ${colors.border};
            transition: all 0.2s ease;
            
            &:last-child {
              border-bottom: none;
            }
            
            &:hover {
              background: ${colors.hover};
            }
            
            .notification-system-icon {
              display: flex;
              align-items: center;
              justify-content: center;
              width: 24px;
              height: 24px;
              margin-right: ${theme.spacing.sm};
              font-size: ${theme.typography.fontSize.md};
              color: ${colors.icon};
              flex-shrink: 0;
            }
            
            .notification-system-content-wrapper {
              flex: 1;
              min-width: 0;
              
              .notification-system-item-title {
                font-size: ${theme.typography.fontSize.sm};
                font-weight: ${theme.typography.fontWeight.semibold};
                color: ${colors.text};
                margin-bottom: ${theme.spacing.xs};
                line-height: 1.4;
              }
              
              .notification-system-item-message {
                font-size: ${theme.typography.fontSize.sm};
                color: ${colors.textSecondary};
                line-height: 1.4;
                margin-bottom: ${theme.spacing.xs};
              }
              
              .notification-system-item-action {
                display: flex;
                align-items: center;
                padding: ${theme.spacing.xs} ${theme.spacing.sm};
                background: ${colors.info};
                color: ${theme.colors.text.inverse};
                border-radius: ${theme.radius.sm};
                font-size: ${theme.typography.fontSize.sm};
                cursor: pointer;
                transition: all 0.2s ease;
                border: none;
                
                &:hover {
                  background: ${colors.hover};
                }
              }
              
              .notification-system-item-timestamp {
                font-size: ${theme.typography.fontSize.xs};
                color: ${colors.textSecondary};
                margin-top: ${theme.spacing.xs};
              }
            }
            
            .notification-system-close {
              display: flex;
              align-items: center;
              justify-content: center;
              width: 20px;
              height: 20px;
              margin-left: ${theme.spacing.sm};
              background: transparent;
              border: none;
              border-radius: ${theme.radius.sm};
              color: ${colors.textSecondary};
              cursor: pointer;
              transition: all 0.2s ease;
              
              &:hover {
                color: ${colors.text};
                background: ${colors.hover};
              }
            }
            
            &.info .notification-system-icon {
              color: ${colors.info};
            }
            
            &.success .notification-system-icon {
              color: ${colors.success};
            }
            
            &.warning .notification-system-icon {
              color: ${colors.warning};
            }
            
            &.error .notification-system-icon {
              color: ${colors.errorBorder};
            }
          }
        }
        
        .notification-system-empty {
          display: ${config.showNotifications ? 'none' : 'flex'};
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: ${theme.spacing.lg};
          color: ${colors.textSecondary};
          font-size: ${theme.typography.fontSize.sm};
          text-align: center;
          
          .notification-system-empty-icon {
            font-size: ${theme.typography.fontSize.xl};
            margin-bottom: ${theme.spacing.sm};
            opacity: 0.5;
          }
          
          .notification-system-empty-text {
            margin-bottom: ${theme.spacing.sm};
          }
        }
      }
      
      .notification-system-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: ${size.padding};
        border-top: 1px solid ${colors.border};
        
        .notification-system-counter {
          font-size: ${theme.typography.fontSize.sm};
          color: ${colors.textSecondary};
        }
        
        .notification-system-clear-button {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: ${theme.spacing.xs} ${theme.spacing.sm};
          background: transparent;
          border: 1px solid ${colors.border};
          border-radius: ${theme.radius.sm};
          font-size: ${theme.typography.fontSize.sm};
          color: ${colors.text};
          cursor: pointer;
          transition: all 0.2s ease;
          
          &:hover:not(:disabled) {
            background: ${colors.hover};
            color: ${colors.errorBorder};
          }
          
          &:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }
        }
      }
    }
    
    .notification-system-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .notification-system-error {
      margin-top: ${theme.spacing.xs};
      font-size: ${theme.typography.fontSize.sm};
      color: ${colors.errorBorder};
      line-height: 1.4;
    }
  `;
};

/**
 * Creates responsive styles for NotificationSystem
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .notification-system {
      max-width: 90vw;
      
      .notification-system-content {
        max-height: 200px;
      }
      
      .notification-system-header {
        padding: ${theme.spacing.sm};
        flex-direction: column;
        gap: ${theme.spacing.sm};
        
        .notification-system-title {
          font-size: ${theme.typography.fontSize.sm};
        }
        
        .notification-system-actions {
          width: 100%;
          justify-content: center;
          
          .notification-system-button {
            flex: 1;
          }
        }
      }
      
      .notification-system-content {
        .notification-system-list {
          .notification-system-item {
            padding: ${theme.spacing.xs};
            
            .notification-system-icon {
              width: 20px;
              height: 20px;
              font-size: ${theme.typography.fontSize.sm};
            }
            
            .notification-system-content-wrapper {
              .notification-system-item-title {
                font-size: ${theme.typography.fontSize.sm};
              }
              
              .notification-system-item-message {
                font-size: ${theme.typography.fontSize.xs};
              }
              
              .notification-system-item-action {
                padding: ${theme.spacing.xs} ${theme.spacing.sm};
                font-size: ${theme.typography.fontSize.xs};
              }
            }
            
            .notification-system-close {
              width: 16px;
              height: 16px;
            }
          }
        }
      }
      
      .notification-system-footer {
        padding: ${theme.spacing.sm};
        flex-direction: column;
        gap: ${theme.spacing.sm};
        
        .notification-system-counter {
          font-size: ${theme.typography.fontSize.xs};
        }
        
        .notification-system-clear-button {
          width: 100%;
        }
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .notification-system {
      max-width: 95vw;
      
      .notification-system-content {
        max-height: 150px;
      }
      
      .notification-system-header {
        padding: ${theme.spacing.xs};
      }
      
      .notification-system-content {
        .notification-system-list {
          .notification-system-item {
            flex-direction: column;
            align-items: flex-start;
            gap: ${theme.spacing.xs};
            
            .notification-system-icon {
              margin-right: 0;
              margin-bottom: ${theme.spacing.xs};
            }
            
            .notification-system-content-wrapper {
              width: 100%;
            }
            
            .notification-system-close {
              position: absolute;
              top: ${theme.spacing.xs};
              right: ${theme.spacing.xs};
            }
          }
        }
      }
      
      .notification-system-footer {
        padding: ${theme.spacing.xs};
      }
    }
  }
`;

/**
 * Creates animation keyframes for notification system
 * @returns {string} CSS string for animations
 */
export const createNotificationSystemAnimations = (): string => css`
  @keyframes notification-system-slide-in {
    from {
      opacity: 0;
      transform: translateX(100%);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes notification-system-slide-out {
    from {
      opacity: 1;
      transform: translateX(0);
    }
    to {
      opacity: 0;
      transform: translateX(100%);
    }
  }
  
  @keyframes notification-system-fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
  
  @keyframes notification-system-fade-out {
    from {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  }
  
  @keyframes notification-system-bounce-in {
    0% {
      opacity: 0;
      transform: scale(0.3);
    }
    50% {
      opacity: 1;
      transform: scale(1.05);
    }
    70% {
      transform: scale(0.9);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  @keyframes notification-system-scale-in {
    from {
      opacity: 0;
      transform: scale(0);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  @keyframes notification-system-flip-in {
    from {
      opacity: 0;
      transform: rotateX(-90deg);
    }
    to {
      opacity: 1;
      transform: rotateX(0deg);
    }
  }
  
  @keyframes notification-system-notification-in {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes notification-system-notification-out {
    from {
      opacity: 1;
      transform: translateY(0);
    }
    to {
      opacity: 0;
      transform: translateY(-10px);
    }
  }
`;
