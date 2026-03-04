/**
 * Drawer Component Styles
 * 
 * Enterprise Emotion CSS styles for the Drawer component with
 * comprehensive theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */


import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates drawer overlay styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {number} zIndex - Custom z-index for overlay
 * @returns {string} CSS string for drawer overlay styling
 */
export const createDrawerOverlayStyles = (theme: ThemeTokens, zIndex?: number): string => css`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: ${theme.colors.text.primary}20; // 20% opacity
  z-index: ${zIndex || 999};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  @media (max-width: ${theme.breakpoints.sm}) {
    z-index: ${zIndex ? zIndex - 1 : 998};
  }
`;

/**
 * Creates drawer container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Drawer configuration options
 * @param {'left' | 'right' | 'top' | 'bottom'} options.position - Drawer position
 * @param {'small' | 'medium' | 'large' | 'fullscreen'} options.size - Drawer size
 * @returns {string} CSS string for drawer container styling
 */
export const createDrawerContainerStyles = (
  theme: ThemeTokens,
  options: {
    position?: 'left' | 'right' | 'top' | 'bottom';
    size?: 'small' | 'medium' | 'large' | 'fullscreen';
  } = {}
): string => {
  const { position = 'right', size = 'medium' } = options;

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
    
    @media (max-width: ${theme.breakpoints.sm}) {
      ${position === 'left' || position === 'right' ? css`
        width: ${size === 'fullscreen' ? '100vw' : '85vw'};
      ` : css`
        height: ${size === 'fullscreen' ? '100vh' : '40vh'};
      `}
    }
  `;
};

/**
 * Creates drawer header styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for drawer header styling
 */
export const createDrawerHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${theme.spacing.lg} ${theme.spacing.xl};
  border-bottom: ${theme.border.hairline} solid ${theme.colors.border.light};
  background: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.md} ${theme.radius.md} 0 0;
  
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.md} ${theme.spacing.lg};
  }
`;

/**
 * Creates drawer title styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for drawer title styling
 */
export const createDrawerTitleStyles = (theme: ThemeTokens): string => css`
  margin: 0;
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  line-height: 1.4;
`;

/**
 * Creates drawer close button styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for drawer close button styling
 */
export const createDrawerCloseButtonStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${theme.spacing.xl};
  height: ${theme.spacing.xl};
  border: none;
  background: transparent;
  color: ${theme.colors.text.secondary};
  cursor: pointer;
  border-radius: ${theme.radius.sm};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  font-size: ${theme.typography.fontSize.lg};
  line-height: 1;
  
  &:hover {
    background: ${theme.colors.background.secondary};
    color: ${theme.colors.text.primary};
  }
  
  &:active {
    background: ${theme.colors.background.tertiary};
  }
  
  &:focus {
    outline: ${theme.border.sm} solid ${theme.colors.brand?.[500] || '#3b82f6'};
    outline-offset: 2px;
  }
`;

/**
 * Creates drawer body styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for drawer body styling
 */
export const createDrawerBodyStyles = (theme: ThemeTokens): string => css`
  flex: 1;
  padding: ${theme.spacing.xl};
  overflow-y: auto;
  overflow-x: hidden;
  
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.lg};
  }
`;

/**
 * Creates drawer footer styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for drawer footer styling
 */
export const createDrawerFooterStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.lg} ${theme.spacing.xl};
  border-top: ${theme.border.hairline} solid ${theme.colors.border.light};
  background: ${theme.colors.background.secondary};
  border-radius: 0 0 ${theme.radius.md} ${theme.radius.md};
  
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.md} ${theme.spacing.lg};
    flex-direction: column;
    gap: ${theme.spacing.sm};
  }
`;

/**
 * Creates drawer animation styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Animation configuration options
 * @param {'left' | 'right' | 'top' | 'bottom'} options.position - Drawer position
 * @param {boolean} options.isOpen - Whether drawer is open
 * @returns {string} CSS string for drawer animation styling
 */
export const createDrawerAnimationStyles = (
  theme: ThemeTokens,
  options: {
    position?: 'left' | 'right' | 'top' | 'bottom';
    isOpen?: boolean;
  } = {}
): string => {
  const { position = 'right', isOpen = false } = options;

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
 * Creates drawer push content styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Push content configuration options
 * @param {'left' | 'right' | 'top' | 'bottom'} options.position - Drawer position
 * @param {'small' | 'medium' | 'large' | 'fullscreen'} options.size - Drawer size
 * @param {boolean} options.isOpen - Whether drawer is open
 * @returns {string} CSS string for drawer push content styling
 */
export const createDrawerPushContentStyles = (
  theme: ThemeTokens,
  options: {
    position?: 'left' | 'right' | 'top' | 'bottom';
    size?: 'small' | 'medium' | 'large' | 'fullscreen';
    isOpen?: boolean;
  } = {}
): string => {
  const { position = 'right', size = 'medium', isOpen = false } = options;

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
    transition: transform ${theme.animation.duration.normal} ${theme.animation.easing.easeOut};
    ${pushStyles[position as keyof typeof pushStyles]}
  `;
};

// Legacy exports for backward compatibility
/** @deprecated Use createDrawerOverlayStyles instead */
export const drawerOverlayStyles = createDrawerOverlayStyles;

/** @deprecated Use createDrawerContainerStyles instead */
export const drawerContainerStyles = createDrawerContainerStyles;

/** @deprecated Use createDrawerHeaderStyles instead */
export const drawerHeaderStyles = createDrawerHeaderStyles;

/** @deprecated Use createDrawerTitleStyles instead */
export const drawerTitleStyles = createDrawerTitleStyles;

/** @deprecated Use createDrawerCloseButtonStyles instead */
export const drawerCloseButtonStyles = createDrawerCloseButtonStyles;

/** @deprecated Use createDrawerBodyStyles instead */
export const drawerBodyStyles = createDrawerBodyStyles;

/** @deprecated Use createDrawerFooterStyles instead */
export const drawerFooterStyles = createDrawerFooterStyles;

/** @deprecated Use createDrawerAnimationStyles instead */
export const drawerAnimationStyles = createDrawerAnimationStyles;

/** @deprecated Use createDrawerPushContentStyles instead */
export const drawerPushContentStyles = createDrawerPushContentStyles;
