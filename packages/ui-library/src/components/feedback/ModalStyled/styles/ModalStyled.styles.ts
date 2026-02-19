/**
 * ModalStyled Component Styles
 * 
 * Enterprise-grade modal styles using Emotion CSS with theme integration.
 * Includes overlay, container, animations, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Modal overlay styles with backdrop and blur effects
 */
export const modalOverlayStyles = (theme: ThemeTokens, options?: {
  backdropBlur?: boolean;
  showOverlay?: boolean;
} = {}) => css`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: options.showOverlay !== false 
    ? `rgba(0, 0, 0, 0.5)` // 50% opacity overlay
    : 'transparent';
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: ${options.backdropBlur ? 'blur(4px)' : 'none'};
  transition: opacity ${theme.animation.duration.normal} ${theme.animation.easing.ease};
`;

/**
 * Modal container styles with positioning and animations
 */
export const modalContainerStyles = (theme: ThemeTokens, options?: {
  size?: 'small' | 'medium' | 'large' | 'fullscreen';
  position?: 'center' | 'top' | 'bottom';
} = {}) => {
  const sizeStyles = {
    small: css`
      width: 320px;
      max-width: 90vw;
    `,
    medium: css`
      width: 640px;
      max-width: 90vw;
    `,
    large: css`
      width: 960px;
      max-width: 95vw;
    `,
    fullscreen: css`
      width: 100vw;
      height: 100vh;
      max-width: 100vw;
      max-height: 100vh;
      border-radius: 0;
    `,
  };

  const positionStyles = {
    center: css`
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    `,
    top: css`
      top: ${theme.spacing.lg};
      left: 50%;
      transform: translateX(-50%);
    `,
    bottom: css`
      bottom: ${theme.spacing.lg};
      left: 50%;
      transform: translateX(-50%);
    `,
  };

  return css`
    gap: ${theme.spacing.md};
    color: ${theme.colors.text.primary};
    border: ${theme.border.hairline} solid ${theme.colors.border.light};
    display: flex;
    padding: ${theme.spacing.lg};
    z-index: 1000;
    position: fixed;
    flex-direction: column;
    border-radius: ${theme.radius.md};
    background: ${theme.colors.background.primary};
    box-shadow: ${theme.shadows.lg};
    transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
    
    ${sizeStyles[options.size || 'medium']}
    ${positionStyles[options.position || 'center']}
    
    @media (max-width: 720px) {
      gap: ${theme.spacing.md};
      width: 95vw;
      padding: ${theme.spacing.md};
      
      ${options.position === 'center' && css`
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
      `}
      
      ${options.position === 'top' && css`
        top: ${theme.spacing.md};
        left: 50%;
        transform: translateX(-50%);
      `}
      
      ${options.position === 'bottom' && css`
        bottom: ${theme.spacing.md};
        left: 50%;
        transform: translateX(-50%);
      `}
    }
  `;
};

/**
 * Modal close button styles
 */
export const modalCloseButtonStyles = (theme: ThemeTokens) => css`
  position: absolute;
  top: ${theme.spacing.sm};
  right: ${theme.spacing.sm};
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  color: ${theme.colors.text.secondary};
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  border-radius: ${theme.radius.sm};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    background: ${theme.colors.background.secondary};
    color: ${theme.colors.text.primary};
  }
  
  &:focus {
    outline: 2px solid ${theme.colors.brand[500]};
    outline-offset: 2px;
  }
`;

/**
 * Modal header styles
 */
export const modalHeaderStyles = (theme: ThemeTokens) => css`
  margin-bottom: ${theme.spacing.md};
  padding-bottom: ${theme.spacing.sm};
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  
  h1, h2, h3, h4, h5, h6 {
    margin: 0;
    color: ${theme.colors.text.primary};
    font-weight: 600;
  }
`;

/**
 * Modal content styles
 */
export const modalContentStyles = (theme: ThemeTokens) => css`
  flex: 1;
  overflow-y: auto;
  color: ${theme.colors.text.primary};
  
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: ${theme.colors.background.secondary};
  }
  
  &::-webkit-scrollbar-thumb {
    background: ${theme.colors.border.medium};
    border-radius: ${theme.radius.sm};
  }
  
  &::-webkit-scrollbar-thumb:hover {
    background: ${theme.colors.border.dark};
  }
`;

/**
 * Modal footer styles
 */
export const modalFooterStyles = (theme: ThemeTokens) => css`
  margin-top: ${theme.spacing.md};
  padding-top: ${theme.spacing.sm};
  border-top: ${theme.border.thin} solid ${theme.colors.border.light};
  display: flex;
  gap: ${theme.spacing.sm};
  justify-content: flex-end;
  align-items: center;
`;
