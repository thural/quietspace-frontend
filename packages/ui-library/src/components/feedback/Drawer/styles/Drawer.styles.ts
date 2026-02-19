/**
 * Drawer Component Styles
 * 
 * Enterprise Emotion CSS styles for the Drawer component with
 * comprehensive theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Drawer overlay styles
 */
export const drawerOverlayStyles = (theme: ThemeTokens) => css`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: ${theme.colors.text.primary}20; // 20% opacity
  z-index: 999;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  @media (max-width: 720px) {
    z-index: 998;
  }
`;

/**
 * Drawer container styles
 */
export const drawerContainerStyles = (theme: ThemeTokens, position: string = 'right', size: string = 'medium') => {
  const sizeMap = {
    small: { width: '280px', height: '280px' },
    medium: { width: '400px', height: '400px' },
    large: { width: '600px', height: '600px' },
    fullscreen: { width: '100vw', height: '100vh' }
  };

  const dimensions = sizeMap[size as keyof typeof sizeMap] || sizeMap.medium;

  const positionStyles = {
    left: css`
      top: 0;
      left: 0;
      width: ${dimensions.width};
      height: 100vh;
      border-right: ${theme.border.hairline} solid ${theme.colors.border.light};
    `,
    right: css`
      top: 0;
      right: 0;
      width: ${dimensions.width};
      height: 100vh;
      border-left: ${theme.border.hairline} solid ${theme.colors.border.light};
    `,
    top: css`
      top: 0;
      left: 0;
      width: 100vw;
      height: ${dimensions.height};
      border-bottom: ${theme.border.hairline} solid ${theme.colors.border.light};
    `,
    bottom: css`
      bottom: 0;
      left: 0;
      width: 100vw;
      height: ${dimensions.height};
      border-top: ${theme.border.hairline} solid ${theme.colors.border.light};
    `
  };

  return css`
    position: fixed;
    background: ${theme.colors.background.primary};
    color: ${theme.colors.text.primary};
    z-index: 1000;
    display: flex;
    flex-direction: column;
    transform: translate3d(0, 0, 0);
    transition: all ${theme.animation.duration.normal} ${theme.animation.easing.easeOut};
    box-shadow: ${theme.shadows.lg};
    border-radius: ${position === 'left' || position === 'right'
      ? `0 ${theme.radius.md} ${theme.radius.md} 0`
      : `${theme.radius.md} ${theme.radius.md} 0 0`
    };
    
    ${positionStyles[position as keyof typeof positionStyles]}
    
    @media (max-width: 720px) {
      ${position === 'left' || position === 'right' ? css`
        width: ${size === 'fullscreen' ? '100vw' : '85vw'};
      ` : css`
        height: ${size === 'fullscreen' ? '100vh' : '40vh'};
      `}
    }
  `;
};

/**
 * Drawer header styles
 */
export const drawerHeaderStyles = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${theme.spacing.lg} ${theme.spacing.xl};
  border-bottom: ${theme.border.hairline} solid ${theme.colors.border.light};
  background: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.md} ${theme.radius.md} 0 0;
  
  @media (max-width: 720px) {
    padding: ${theme.spacing.md} ${theme.spacing.lg};
  }
`;

/**
 * Drawer title styles
 */
export const drawerTitleStyles = (theme: ThemeTokens) => css`
  margin: 0;
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  line-height: 1.4;
`;

/**
 * Drawer close button styles
 */
export const drawerCloseButtonStyles = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  color: ${theme.colors.text.secondary};
  cursor: pointer;
  border-radius: ${theme.radius.sm};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  font-size: 18px;
  line-height: 1;
  
  &:hover {
    background: ${theme.colors.background.secondary};
    color: ${theme.colors.text.primary};
  }
  
  &:active {
    background: ${theme.colors.background.tertiary};
  }
  
  &:focus {
    outline: 2px solid ${theme.colors.brand[500]};
    outline-offset: 2px;
  }
`;

/**
 * Drawer body styles
 */
export const drawerBodyStyles = (theme: ThemeTokens) => css`
  flex: 1;
  padding: ${theme.spacing.xl};
  overflow-y: auto;
  overflow-x: hidden;
  
  @media (max-width: 720px) {
    padding: ${theme.spacing.lg};
  }
`;

/**
 * Drawer footer styles
 */
export const drawerFooterStyles = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.lg} ${theme.spacing.xl};
  border-top: ${theme.border.hairline} solid ${theme.colors.border.light};
  background: ${theme.colors.background.secondary};
  border-radius: 0 0 ${theme.radius.md} ${theme.radius.md};
  
  @media (max-width: 720px) {
    padding: ${theme.spacing.md} ${theme.spacing.lg};
    flex-direction: column;
    gap: ${theme.spacing.sm};
  }
`;

/**
 * Drawer animation styles
 */
export const drawerAnimationStyles = (position: string, isOpen: boolean) => {
  const animations = {
    left: isOpen
      ? css`transform: translate3d(0, 0, 0);`
      : css`transform: translate3d(-100%, 0, 0);`,
    right: isOpen
      ? css`transform: translate3d(0, 0, 0);`
      : css`transform: translate3d(100%, 0, 0);`,
    top: isOpen
      ? css`transform: translate3d(0, 0, 0);`
      : css`transform: translate3d(0, -100%, 0);`,
    bottom: isOpen
      ? css`transform: translate3d(0, 0, 0);`
      : css`transform: translate3d(0, 100%, 0);`
  };

  return animations[position as keyof typeof animations] || animations.right;
};

/**
 * Drawer push content styles (when push is enabled)
 */
export const drawerPushContentStyles = (position: string, size: string, isOpen: boolean) => {
  const sizeMap = {
    small: { width: '280px', height: '280px' },
    medium: { width: '400px', height: '400px' },
    large: { width: '600px', height: '600px' },
    fullscreen: { width: '100vw', height: '100vh' }
  };

  const dimensions = sizeMap[size as keyof typeof sizeMap] || sizeMap.medium;

  if (!isOpen) {
    return css``;
  }

  const pushStyles = {
    left: css`transform: translate3d(${dimensions.width}, 0, 0);`,
    right: css`transform: translate3d(-${dimensions.width}, 0, 0);`,
    top: css`transform: translate3d(0, ${dimensions.height}, 0);`,
    bottom: css`transform: translate3d(0, -${dimensions.height}, 0);`
  };

  return css`
    transition: transform 0.3s ease-out;
    ${pushStyles[position as keyof typeof pushStyles]}
  `;
};
