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
import { getSpacing, getColor, getRadius, getBorderWidth, getShadow, getTransition } from '../../../utils';

/**
 * Drawer overlay styles
 */
export const drawerOverlayStyles = (theme?: any) => css`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: ${getColor(theme, 'text.primary')}20; // 20% opacity
  z-index: ${theme?.zIndex?.overlay || 999};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: ${getTransition(theme, 'opacity', 'normal', 'ease')};
  
  @media (max-width: 720px) {
    z-index: ${theme?.zIndex?.mobileOverlay || 998};
  }
`;

/**
 * Drawer container styles
 */
export const drawerContainerStyles = (theme?: any, position: string = 'right', size: string = 'medium') => {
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
      border-right: ${getBorderWidth(theme, 'sm')} solid ${getColor(theme, 'border.light')};
    `,
    right: css`
      top: 0;
      right: 0;
      width: ${dimensions.width};
      height: 100vh;
      border-left: ${getBorderWidth(theme, 'sm')} solid ${getColor(theme, 'border.light')};
    `,
    top: css`
      top: 0;
      left: 0;
      width: 100vw;
      height: ${dimensions.height};
      border-bottom: ${getBorderWidth(theme, 'sm')} solid ${getColor(theme, 'border.light')};
    `,
    bottom: css`
      bottom: 0;
      left: 0;
      width: 100vw;
      height: ${dimensions.height};
      border-top: ${getBorderWidth(theme, 'sm')} solid ${getColor(theme, 'border.light')};
    `
  };

  return css`
    position: fixed;
    background: ${getColor(theme, 'background.primary')};
    color: ${getColor(theme, 'text.primary')};
    z-index: ${theme?.zIndex?.modal || 1000};
    display: flex;
    flex-direction: column;
    transform: translate3d(0, 0, 0);
    transition: ${getTransition(theme, 'all', 'normal', 'ease-out')};
    box-shadow: ${getShadow(theme, 'lg')};
    border-radius: ${position === 'left' || position === 'right'
      ? `0 ${getRadius(theme, 'md')} ${getRadius(theme, 'md')} 0`
      : `${getRadius(theme, 'md')} ${getRadius(theme, 'md')} 0 0`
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
export const drawerHeaderStyles = (theme?: any) => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${getSpacing(theme, 'lg')} ${getSpacing(theme, 'xl')};
  border-bottom: ${getBorderWidth(theme, 'sm')} solid ${getColor(theme, 'border.light')};
  background: ${getColor(theme, 'background.secondary')};
  border-radius: ${getRadius(theme, 'md')} ${getRadius(theme, 'md')} 0 0;
  
  @media (max-width: 720px) {
    padding: ${getSpacing(theme, 'md')} ${getSpacing(theme, 'lg')};
  }
`;

/**
 * Drawer title styles
 */
export const drawerTitleStyles = (theme?: any) => css`
  margin: 0;
  font-size: ${theme?.typography?.fontSize?.lg || '18px'};
  font-weight: ${theme?.typography?.fontWeight?.semibold || '600'};
  color: ${getColor(theme, 'text.primary')};
  line-height: 1.4;
`;

/**
 * Drawer close button styles
 */
export const drawerCloseButtonStyles = (theme?: any) => css`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  color: ${getColor(theme, 'text.secondary')};
  cursor: pointer;
  border-radius: ${getRadius(theme, 'sm')};
  transition: ${getTransition(theme, 'all', 'fast', 'ease')};
  font-size: 18px;
  line-height: 1;
  
  &:hover {
    background: ${getColor(theme, 'background.hover')};
    color: ${getColor(theme, 'text.primary')};
  }
  
  &:active {
    background: ${getColor(theme, 'background.active')};
  }
  
  &:focus {
    outline: 2px solid ${getColor(theme, 'border.focus')};
    outline-offset: 2px;
  }
`;

/**
 * Drawer body styles
 */
export const drawerBodyStyles = (theme?: any) => css`
  flex: 1;
  padding: ${getSpacing(theme, 'xl')};
  overflow-y: auto;
  overflow-x: hidden;
  
  @media (max-width: 720px) {
    padding: ${getSpacing(theme, 'lg')};
  }
`;

/**
 * Drawer footer styles
 */
export const drawerFooterStyles = (theme?: any) => css`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${getSpacing(theme, 'md')};
  padding: ${getSpacing(theme, 'lg')} ${getSpacing(theme, 'xl')};
  border-top: ${getBorderWidth(theme, 'sm')} solid ${getColor(theme, 'border.light')};
  background: ${getColor(theme, 'background.secondary')};
  border-radius: 0 0 ${getRadius(theme, 'md')} ${getRadius(theme, 'md')};
  
  @media (max-width: 720px) {
    padding: ${getSpacing(theme, 'md')} ${getSpacing(theme, 'lg')};
    flex-direction: column;
    gap: ${getSpacing(theme, 'sm')};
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
