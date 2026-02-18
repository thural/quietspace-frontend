/**
 * Toast Component Styles
 * 
 * Enterprise-grade toast notification styles using Emotion CSS with
 * theme integration. Includes container, items, animations, and
 * responsive positioning.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Toast container styles with positioning
 */
export const toastContainerStyles = (theme: ThemeTokens, position: string = 'top-right') => {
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

/**
 * Individual toast item styles
 */
export const toastItemStyles = (theme: ThemeTokens, type: string = 'info', size: string = 'medium') => {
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

/**
 * Toast content styles
 */
export const toastContentStyles = (theme: ThemeTokens) => css`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  min-width: 0;
`;

/**
 * Toast title styles
 */
export const toastTitleStyles = (theme: ThemeTokens) => css`
  font-weight: 600;
  margin: 0;
  line-height: 1.2;
`;

/**
 * Toast message styles
 */
export const toastMessageStyles = (theme: ThemeTokens) => css`
  margin: 0;
  line-height: 1.4;
  opacity: 0.9;
`;

/**
 * Toast icon styles
 */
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

/**
 * Toast close button styles
 */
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

/**
 * Toast progress bar styles
 */
export const toastProgressStyles = (theme: ThemeTokens) => css`
  position: absolute;
  bottom: 0;
  left: 0;
  height: 3px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 0 0 ${theme.radius.md} ${theme.radius.md};
  overflow: hidden;
`;

/**
 * Toast progress bar fill styles
 */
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
