/**
 * Toast Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for Toast component following
 * enterprise patterns with responsive design and accessibility.
 * 
 * Refactored to use clean theme access without fallbacks and
 * framework-agnostic @emotion/css dependency.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Toast position type
 */
type ToastPosition = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';

/**
 * Toast type type
 */
type ToastType = 'success' | 'error' | 'warning' | 'info';

/**
 * Toast size type
 */
type ToastSize = 'small' | 'medium' | 'large';

/**
 * Creates toast container styles with positioning
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ToastPosition} position - Container position
 * @returns {string} CSS string for container styling
 */
export const createToastContainerStyles = (theme: ThemeTokens, position: ToastPosition = 'top-right'): string => {
  const positionStyles = {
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
    `,
  };

  return css`
    position: fixed;
    z-index: 1001;
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.sm};
    pointer-events: none;
    
    ${positionStyles[position]}
    
    @media (max-width: 720px) {
      top: ${theme.spacing.sm};
      right: ${theme.spacing.sm};
      left: ${theme.spacing.sm};
      bottom: auto;
      transform: none;
    }
  `;
};

/**
 * Creates individual toast item styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ToastType} type - Toast type
 * @param {ToastSize} size - Toast size
 * @returns {string} CSS string for item styling
 */
export const createToastItemStyles = (theme: ThemeTokens, type: ToastType = 'info', size: ToastSize = 'medium'): string => {
  const typeStyles = {
    success: css`
      background: ${theme.colors.semantic.success};
      color: ${theme.colors.text.inverse};
      border: 1px solid ${theme.colors.semantic.success};
    `,
    error: css`
      background: ${theme.colors.semantic.error};
      color: ${theme.colors.text.inverse};
      border: 1px solid ${theme.colors.semantic.error};
    `,
    warning: css`
      background: ${theme.colors.semantic.warning};
      color: ${theme.colors.text.inverse};
      border: 1px solid ${theme.colors.semantic.warning};
    `,
    info: css`
      background: ${theme.colors.semantic.info};
      color: ${theme.colors.text.inverse};
      border: 1px solid ${theme.colors.semantic.info};
    `,
  };

  const sizeStyles = {
    small: css`
      padding: ${theme.spacing.xs} ${theme.spacing.sm};
      font-size: 12px;
      min-height: 32px;
    `,
    medium: css`
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      font-size: 14px;
      min-height: 40px;
    `,
    large: css`
      padding: ${theme.spacing.md} ${theme.spacing.lg};
      font-size: 16px;
      min-height: 48px;
    `,
  };

  return css`
    pointer-events: auto;
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};
    border-radius: ${theme.radius.md};
    box-shadow: ${theme.shadows.md};
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    font-weight: 500;
    line-height: 1.4;
    max-width: 400px;
    word-wrap: break-word;
    
    ${typeStyles[type]}
    ${sizeStyles[size]}
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: ${theme.shadows.lg};
    }
    
    &.toast-paused {
      animation-play-state: paused;
    }
    
    @media (max-width: 720px) {
      max-width: calc(100vw - 32px);
      font-size: 13px;
    }
  `;
};

/**
 * Creates toast content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for content styling
 */
export const createToastContentStyles = (theme: ThemeTokens): string => css`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  min-width: 0;
`;

/**
 * Creates toast title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for title styling
 */
export const createToastTitleStyles = (theme: ThemeTokens): string => css`
  font-weight: 600;
  margin: 0;
  line-height: 1.2;
`;

/**
 * Creates toast message styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for message styling
 */
export const createToastMessageStyles = (theme: ThemeTokens): string => css`
  margin: 0;
  line-height: 1.4;
  opacity: 0.9;
`;

/**
 * Creates toast icon styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for icon styling
 */
export const createToastIconStyles = (theme: ThemeTokens): string => css`
  flex-shrink: 0;
  font-size: 16px;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
`;

/**
 * Creates toast close button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for close button styling
 */
export const createToastCloseButtonStyles = (theme: ThemeTokens): string => css`
  flex-shrink: 0;
  background: none;
  border: none;
  color: inherit;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  padding: 0;
  margin-left: ${theme.spacing.xs};
  opacity: 0.7;
  transition: opacity ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: ${theme.radius.sm};
  
  &:hover {
    opacity: 1;
    background: rgba(255, 255, 255, 0.1);
  }
  
  &:focus {
    outline: 2px solid rgba(255, 255, 255, 0.5);
    outline-offset: 1px;
  }
`;

/**
 * Creates toast progress bar styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for progress bar styling
 */
export const createToastProgressStyles = (theme: ThemeTokens): string => css`
  position: absolute;
  bottom: 0;
  left: 0;
  height: 3px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 0 0 ${theme.radius.md} ${theme.radius.md};
  overflow: hidden;
`;

/**
 * Creates toast progress bar fill styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {number} duration - Animation duration in milliseconds
 * @returns {string} CSS string for progress fill styling
 */
export const createToastProgressFillStyles = (theme: ThemeTokens, duration: number = 5000): string => css`
  height: 100%;
  background: rgba(255, 255, 255, 0.8);
  animation: toastProgress ${duration}ms linear forwards;
  
  @keyframes toastProgress {
    from {
      width: 100%;
    }
    to {
      width: 0%;
    }
  }
`;

// Legacy exports for backward compatibility
/** @deprecated Use createToastContainerStyles instead */
export const toastContainerStyles = (theme: ThemeTokens, position: string = 'top-right') => {
  const positionStyles = {
    'top-right': css`top: ${theme.spacing.md}; right: ${theme.spacing.md};`,
    'top-left': css`top: ${theme.spacing.md}; left: ${theme.spacing.md};`,
    'bottom-right': css`bottom: ${theme.spacing.md}; right: ${theme.spacing.md};`,
    'bottom-left': css`bottom: ${theme.spacing.md}; left: ${theme.spacing.md};`,
    'top-center': css`top: ${theme.spacing.md}; left: 50%; transform: translateX(-50%);`,
    'bottom-center': css`bottom: ${theme.spacing.md}; left: 50%; transform: translateX(-50%);`,
  };

  return css`
    position: fixed;
    z-index: 1001;
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.sm};
    pointer-events: none;
    
    ${positionStyles[position as keyof typeof positionStyles]}
    
    @media (max-width: 720px) {
      top: ${theme.spacing.sm};
      right: ${theme.spacing.sm};
      left: ${theme.spacing.sm};
      bottom: auto;
      transform: none;
    }
  `;
};

/** @deprecated Use createToastItemStyles instead */
export const toastItemStyles = (theme: ThemeTokens, type: string = 'info', size: string = 'medium') => {
  const typeStyles = {
    success: css`background: ${theme.colors.semantic.success}; color: ${theme.colors.text.inverse}; border: 1px solid ${theme.colors.semantic.success};`,
    error: css`background: ${theme.colors.semantic.error}; color: ${theme.colors.text.inverse}; border: 1px solid ${theme.colors.semantic.error};`,
    warning: css`background: ${theme.colors.semantic.warning}; color: ${theme.colors.text.inverse}; border: 1px solid ${theme.colors.semantic.warning};`,
    info: css`background: ${theme.colors.semantic.info}; color: ${theme.colors.text.inverse}; border: 1px solid ${theme.colors.semantic.info};`,
  };

  const sizeStyles = {
    small: css`padding: ${theme.spacing.xs} ${theme.spacing.sm}; font-size: 12px; min-height: 32px;`,
    medium: css`padding: ${theme.spacing.sm} ${theme.spacing.md}; font-size: 14px; min-height: 40px;`,
    large: css`padding: ${theme.spacing.md} ${theme.spacing.lg}; font-size: 16px; min-height: 48px;`,
  };

  return css`
    pointer-events: auto;
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};
    border-radius: ${theme.radius.md};
    box-shadow: ${theme.shadows.md};
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    font-weight: 500;
    line-height: 1.4;
    max-width: 400px;
    word-wrap: break-word;
    
    ${typeStyles[type as keyof typeof typeStyles]}
    ${sizeStyles[size as keyof typeof sizeStyles]}
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: ${theme.shadows.lg};
    }
    
    &.toast-paused {
      animation-play-state: paused;
    }
    
    @media (max-width: 720px) {
      max-width: calc(100vw - 32px);
      font-size: 13px;
    }
  `;
};

/** @deprecated Use createToastContentStyles instead */
export const toastContentStyles = (theme: ThemeTokens) => css`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  min-width: 0;
`;

/** @deprecated Use createToastTitleStyles instead */
export const toastTitleStyles = (theme: ThemeTokens) => css`
  font-weight: 600;
  margin: 0;
  line-height: 1.2;
`;

/** @deprecated Use createToastMessageStyles instead */
export const toastMessageStyles = (theme: ThemeTokens) => css`
  margin: 0;
  line-height: 1.4;
  opacity: 0.9;
`;

/** @deprecated Use createToastIconStyles instead */
export const toastIconStyles = (theme: ThemeTokens) => css`
  flex-shrink: 0;
  font-size: 16px;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
`;

/** @deprecated Use createToastCloseButtonStyles instead */
export const toastCloseButtonStyles = (theme: ThemeTokens) => css`
  flex-shrink: 0;
  background: none;
  border: none;
  color: inherit;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  padding: 0;
  margin-left: ${theme.spacing.xs};
  opacity: 0.7;
  transition: opacity ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: ${theme.radius.sm};
  
  &:hover {
    opacity: 1;
    background: rgba(255, 255, 255, 0.1);
  }
  
  &:focus {
    outline: 2px solid rgba(255, 255, 255, 0.5);
    outline-offset: 1px;
  }
`;

/** @deprecated Use createToastProgressStyles instead */
export const toastProgressStyles = (theme: ThemeTokens) => css`
  position: absolute;
  bottom: 0;
  left: 0;
  height: 3px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 0 0 ${theme.radius.md} ${theme.radius.md};
  overflow: hidden;
`;

/** @deprecated Use createToastProgressFillStyles instead */
export const toastProgressFillStyles = (theme: ThemeTokens, duration: number = 5000) => css`
  height: 100%;
  background: rgba(255, 255, 255, 0.8);
  animation: toastProgress ${duration}ms linear forwards;
  
  @keyframes toastProgress {
    from {
      width: 100%;
    }
    to {
      width: 0%;
    }
  }
`;
