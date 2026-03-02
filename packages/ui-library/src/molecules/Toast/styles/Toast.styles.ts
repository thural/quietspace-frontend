/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IToastStyleConfig, ToastVariant, ToastPosition } from '../interfaces/IToast';
import type { ComponentSize } from '../../../utils/types';

/**
 * Creates base styles for Toast component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IToastStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createToastStyles = (theme: ThemeTokens, config: IToastStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, string> = {
    xs: theme.spacing.sm,
    sm: theme.spacing.md,
    md: theme.spacing.lg,
    lg: theme.spacing.xl,
    xl: theme.spacing.xxl
  };

  const paddingMap: Record<ComponentSize, string> = {
    xs: theme.spacing.sm,
    sm: theme.spacing.md,
    md: theme.spacing.lg,
    lg: theme.spacing.xl,
    xl: theme.spacing.xxl
  };

  const variantStyles = {
    success: css`
      background: ${theme.colors.semantic.success};
      color: ${theme.colors.text.inverse};
      border-left: 4px solid ${theme.colors.semantic.success};
    `,
    error: css`
      background: ${theme.colors.semantic.error};
      color: ${theme.colors.text.inverse};
      border-left: 4px solid ${theme.colors.semantic.error};
    `,
    warning: css`
      background: ${theme.colors.semantic.warning};
      color: ${theme.colors.text.inverse};
      border-left: 4px solid ${theme.colors.semantic.warning};
    `,
    info: css`
      background: ${theme.colors.semantic.info};
      color: ${theme.colors.text.inverse};
      border-left: 4px solid ${theme.colors.semantic.info};
    `,
    default: css`
      background: ${theme.colors.background.secondary};
      color: ${theme.colors.text.primary};
      border-left: 4px solid ${theme.colors.brand[500]};
    `
  };

  const positionStyles = {
    'top-right': css`
      top: ${theme.spacing.lg};
      right: ${theme.spacing.lg};
      transform: translateX(0);
    `,
    'top-left': css`
      top: ${theme.spacing.lg};
      left: ${theme.spacing.lg};
      transform: translateX(0);
    `,
    'top-center': css`
      top: ${theme.spacing.lg};
      left: 50%;
      transform: translateX(-50%);
    `,
    'bottom-right': css`
      bottom: ${theme.spacing.lg};
      right: ${theme.spacing.lg};
      transform: translateX(0);
    `,
    'bottom-left': css`
      bottom: ${theme.spacing.lg};
      left: ${theme.spacing.lg};
      transform: translateX(0);
    `,
    'bottom-center': css`
      bottom: ${theme.spacing.lg};
      left: 50%;
      transform: translateX(-50%);
    `
  };

  return css`
    position: fixed;
    display: flex;
    align-items: flex-start;
    gap: ${theme.spacing.sm};
    padding: ${paddingMap[config.size || 'md']};
    min-width: 280px;
    max-width: 400px;
    border-radius: ${theme.radius.md};
    box-shadow: ${theme.shadows.lg};
    z-index: ${config.zIndex || 9999};
    
    ${variantStyles[config.variant || 'default']}
    
    ${positionStyles[config.position || 'top-right']}
    
    opacity: ${config.isOpen ? 1 : 0};
    visibility: ${config.isOpen ? 'visible' : 'hidden'};
    transform: ${config.isOpen ? 'translateX(0)' : 'translateX(100%)'};
    transition: all ${config.animationDuration || 0.3}s ease;
    
    ${config.clickable ? css`
      cursor: pointer;
      
      &:hover {
        transform: ${config.isOpen ? 'translateX(0) scale(1.02)' : 'translateX(100%) scale(1.02)'};
        box-shadow: ${theme.shadows.xl};
      }
      
      &:active {
        transform: ${config.isOpen ? 'translateX(0) scale(0.98)' : 'translateX(100%) scale(0.98)'};
      }
    ` : ''}
    
    .toast-icon {
      flex-shrink: 0;
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: ${theme.typography.fontSize.lg};
      margin-right: ${theme.spacing.sm};
    }
    
    .toast-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.xs};
      min-width: 0;
    }
    
    .toast-title {
      font-size: ${theme.typography.fontSize.base};
      font-weight: ${theme.typography.fontWeight.semibold};
      line-height: 1.2;
      margin: 0;
    }
    
    .toast-message {
      font-size: ${theme.typography.fontSize.sm};
      font-weight: ${theme.typography.fontWeight.normal};
      line-height: 1.4;
      margin: 0;
    }
    
    .toast-description {
      font-size: ${theme.typography.fontSize.xs};
      font-weight: ${theme.typography.fontWeight.normal};
      line-height: 1.4;
      opacity: 0.8;
      margin: 0;
    }
    
    .toast-close {
      flex-shrink: 0;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: none;
      color: ${theme.colors.text.inverse};
      cursor: pointer;
      border-radius: ${theme.radius.sm};
      transition: all 0.2s ease;
      
      &:hover {
        background: rgba(255, 255, 255, 0.1);
      }
      
      &:focus {
        outline: 2px solid rgba(255, 255, 255, 0.3);
        outline-offset: 2px;
      }
    }
    
    .toast-progress {
      position: absolute;
      bottom: 0;
      left: 0;
      height: 3px;
      background: rgba(255, 255, 255, 0.3);
      border-radius: 0 0 ${theme.radius.md} ${theme.radius.md};
      overflow: hidden;
      
      .toast-progress-bar {
        height: 100%;
        background: rgba(255, 255, 255, 0.8);
        transition: width linear;
      }
    }
  `;
};

/**
 * Creates styles for toast container
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createContainerStyles = (theme: ThemeTokens): string => css`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 9998;
`;

/**
 * Creates responsive styles for Toast
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .toast {
      min-width: 250px;
      max-width: 320px;
      padding: ${theme.spacing.sm};
      
      .toast-title {
        font-size: ${theme.typography.fontSize.sm};
      }
      
      .toast-message {
        font-size: ${theme.typography.fontSize.xs};
      }
      
      .toast-description {
        font-size: ${theme.typography.fontSize.xs};
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .toast {
      min-width: 200px;
      max-width: 280px;
      padding: ${theme.spacing.sm};
      
      .toast-icon {
        width: 16px;
        height: 16px;
        font-size: ${theme.typography.fontSize.base};
      }
      
      .toast-title {
        font-size: ${theme.typography.fontSize.xs};
      }
      
      .toast-message {
        font-size: ${theme.typography.fontSize.xs};
      }
    }
  }
`;

/**
 * Creates toast container styles for queue management
 * @param {ToastPosition} position - Container position
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {Object} options - Container options
 * @returns {string} CSS string for container styling
 */
export const createToastContainerStyles = (
  position: ToastPosition,
  theme: ThemeTokens,
  options: {
    spacing?: 'xs' | 'sm' | 'md' | 'lg';
    zIndex?: number;
  } = {}
): string => {
  const spacingMap = {
    xs: theme.spacing.xs,
    sm: theme.spacing.sm,
    md: theme.spacing.md,
    lg: theme.spacing.lg
  };

  const spacing = options.spacing ? spacingMap[options.spacing] : theme.spacing.md;
  const zIndex = options.zIndex || 9999;

  const positionStyles = {
    'top-right': css`
      top: ${spacing};
      right: ${spacing};
    `,
    'top-left': css`
      top: ${spacing};
      left: ${spacing};
    `,
    'top-center': css`
      top: ${spacing};
      left: 50%;
      transform: translateX(-50%);
    `,
    'bottom-right': css`
      bottom: ${spacing};
      right: ${spacing};
    `,
    'bottom-left': css`
      bottom: ${spacing};
      left: ${spacing};
    `,
    'bottom-center': css`
      bottom: ${spacing};
      left: 50%;
      transform: translateX(-50%);
    `
  };

  return css`
    position: fixed;
    z-index: ${zIndex};
    pointer-events: none;
    ${positionStyles[position] || positionStyles['top-right']}
    
    .toast-container-item {
      pointer-events: auto;
      margin-bottom: ${spacing};
      
      &:last-child {
        margin-bottom: 0;
      }
    }
  `;
};

/**
 * Creates toast action button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for action button styling
 */
export const createToastActionStyles = (theme: ThemeTokens): string => css`
  .toast-action {
    background: none;
    border: none;
    color: ${theme.colors.text.inverse};
    cursor: pointer;
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.medium};
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    border-radius: ${theme.radius.sm};
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    
    &:hover {
      background: rgba(255, 255, 255, 0.2);
    }
    
    &:active {
      background: rgba(255, 255, 255, 0.1);
    }
  }
`;

/**
 * Creates toast hover pause styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for hover pause styling
 */
export const createToastHoverStyles = (theme: ThemeTokens): string => css`
  .toast:hover {
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.lg};
    
    &.toast-paused {
      .toast-progress {
        animation-play-state: paused;
      }
    }
  }
`;

/**
 * Creates comprehensive toast styles with all organism features
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {Object} options - Style options
 * @returns {string} Complete CSS string for toast styling
 */
export const createUnifiedToastStyles = (
  theme: ThemeTokens,
  options: {
    variant?: ToastVariant;
    size?: ComponentSize;
    position?: ToastPosition;
    isOpen?: boolean;
    showProgress?: boolean;
    clickable?: boolean;
    animationDuration?: number;
    spacing?: 'xs' | 'sm' | 'md' | 'lg';
    maxToasts?: number;
    pauseOnHover?: boolean;
    zIndex?: number;
  } = {}
): string => {
  const {
    variant = 'default',
    size = 'md',
    position = 'top-right',
    isOpen = false,
    showProgress = false,
    clickable = false,
    animationDuration = 300,
    spacing = 'md',
    maxToasts = 5,
    pauseOnHover = true,
    zIndex = 9999
  } = options;

  const baseStyles = createToastStyles(theme, {
    variant,
    size,
    isOpen,
    showProgress,
    clickable,
    animationDuration
  });

  const containerStyles = createToastContainerStyles(position, theme, { spacing, zIndex });
  const actionStyles = createToastActionStyles(theme);
  const hoverStyles = pauseOnHover ? createToastHoverStyles(theme) : '';

  return css`
    ${baseStyles}
    ${containerStyles}
    ${actionStyles}
    ${hoverStyles}
  `;
};
