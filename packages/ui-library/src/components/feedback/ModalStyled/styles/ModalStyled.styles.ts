/**
 * ModalStyled Component Styles
 * 
 * Enterprise-grade modal styles using Emotion CSS with theme integration.
 * Includes overlay, container, animations, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates modal overlay styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {Object} options - Overlay configuration options
 * @param {boolean} [options.backdropBlur=false] - Whether to apply backdrop blur
 * @param {boolean} [options.showOverlay=true] - Whether to show overlay
 * @returns {string} CSS string for modal overlay styling
 */
export const createModalOverlayStyles = (
  theme: ThemeTokens,
  options: {
    backdropBlur?: boolean;
    showOverlay?: boolean;
  } = {}
): string => css`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: ${options.showOverlay !== false
    ? `rgba(0, 0, 0, 0.5)` // 50% opacity overlay
    : 'transparent'};
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: ${options.backdropBlur ? 'blur(4px)' : 'none'};
  transition: opacity ${theme.animation.duration.normal} ${theme.animation.easing.ease};
`;

/**
 * Creates modal container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {Object} options - Container configuration options
 * @param {'small' | 'medium' | 'large' | 'fullscreen'} [options.size='medium'] - Modal size variant
 * @param {'center' | 'top' | 'bottom'} [options.position='center'] - Modal position variant
 * @returns {string} CSS string for modal container styling
 */
export const createModalContainerStyles = (
  theme: ThemeTokens,
  options: {
    size?: 'small' | 'medium' | 'large' | 'fullscreen';
    position?: 'center' | 'top' | 'bottom';
  } = {}
): string => {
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
 * Creates modal close button styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for modal close button styling
 */
export const createModalCloseButtonStyles = (theme: ThemeTokens): string => css`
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
 * Creates modal header styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for modal header styling
 */
export const createModalHeaderStyles = (theme: ThemeTokens): string => css`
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
 * Creates modal content styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for modal content styling
 */
export const createModalContentStyles = (theme: ThemeTokens): string => css`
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
 * Creates modal footer styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for modal footer styling
 */
export const createModalFooterStyles = (theme: ThemeTokens): string => css`
  margin-top: ${theme.spacing.md};
  padding-top: ${theme.spacing.sm};
  border-top: ${theme.border.sm} solid ${theme.colors.border.light};
  display: flex;
  gap: ${theme.spacing.sm};
  justify-content: flex-end;
  align-items: center;
`;

// ============================================================================
// LEGACY EXPORTS (Deprecated - Use create* functions instead)
// ============================================================================

/**
 * @deprecated Use createModalOverlayStyles instead
 */
export const modalOverlayStyles = createModalOverlayStyles;

/**
 * @deprecated Use createModalContainerStyles instead
 */
export const modalContainerStyles = createModalContainerStyles;

/**
 * @deprecated Use createModalCloseButtonStyles instead
 */
export const modalCloseButtonStyles = createModalCloseButtonStyles;

/**
 * @deprecated Use createModalHeaderStyles instead
 */
export const modalHeaderStyles = createModalHeaderStyles;

/**
 * @deprecated Use createModalContentStyles instead
 */
export const modalContentStyles = createModalContentStyles;

/**
 * @deprecated Use createModalFooterStyles instead
 */
export const modalFooterStyles = createModalFooterStyles;
