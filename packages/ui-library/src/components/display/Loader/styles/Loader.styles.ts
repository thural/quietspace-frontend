
import { css, keyframes } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates spin animation keyframes using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for spin animation keyframes
 */
export const createSpinKeyframes = (theme: ThemeTokens): string => keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

/**
 * Creates loader container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Container configuration options
 * @param {string} options.width - Container width
 * @param {string} options.height - Container height
 * @param {string} options.position - Container position
 * @returns {string} CSS string for loader container styling
 */
export const createLoaderContainerStyles = (
  theme: ThemeTokens,
  options: {
    width?: string;
    height?: string;
    position?: string;
  } = {}
): string => {
  const { width = '100%', height = '100%', position = 'relative' } = options;

  return css`
    display: flex;
    align-items: center;
    justify-content: center;
    width: ${width};
    height: ${height};
    position: ${position};
  `;
};

/**
 * Creates spinner styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {object} options - Spinner configuration options
 * @param {'xs' | 'sm' | 'md' | 'lg' | 'xl'} options.size - Spinner size
 * @param {string} options.color - Spinner color
 * @param {string} options.borderWidth - Border width
 * @param {number} options.speed - Animation speed in seconds
 * @returns {string} CSS string for spinner styling
 */
export const createSpinnerStyles = (
  theme: ThemeTokens,
  options: {
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    color?: string;
    borderWidth?: string;
    speed?: number;
  } = {}
): string => {
  const {
    size = 'md',
    color = theme.colors.brand?.[500] || '#3b82f6',
    borderWidth = theme.border.sm,
    speed = 1
  } = options;

  const sizeMap = {
    xs: '16px',
    sm: '20px',
    md: '30px',
    lg: '40px',
    xl: '48px'
  };

  return css`
    width: ${sizeMap[size]};
    height: ${sizeMap[size]};
    border: ${borderWidth} solid ${theme.colors.background.secondary};
    border-top: ${borderWidth} solid ${color};
    border-radius: 50%;
    animation: ${createSpinKeyframes(theme)} ${speed}s linear infinite;
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    
    // Pulse effect for better visibility
    &::before {
      content: '';
      position: absolute;
      top: -${borderWidth};
      left: -${borderWidth};
      right: -${borderWidth};
      bottom: -${borderWidth};
      border-radius: 50%;
      border: ${borderWidth} solid transparent;
      border-top-color: ${color};
      opacity: 0.3;
      animation: ${createSpinKeyframes(theme)} ${speed * 1.5}s linear infinite reverse;
    }
  `;
};

// Size mapping utility
export const sizeMap = {
  xs: '16px',
  sm: '20px',
  md: '30px',
  lg: '40px',
  xl: '48px'
};

// Variant size mapping for backward compatibility
export const variantSizeMap = {
  xs: 'xs',
  sm: 'sm',
  md: 'md',
  lg: 'lg',
  xl: 'xl'
};

// Border width mapping
export const borderWidthMap = {
  thin: '1px',
  normal: '2px',
  thick: '3px'
};

/**
 * Gets size value from theme or fallback to sizeMap
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string | number} size - Size value
 * @returns {string} Size value
 */
export const getSize = (theme: ThemeTokens, size: string | number): 'xs' | 'sm' | 'md' | 'lg' | 'xl' => {
  if (typeof size === 'number') {
    // Convert number to appropriate size
    if (size <= 16) return 'xs';
    if (size <= 20) return 'sm';
    if (size <= 30) return 'md';
    if (size <= 40) return 'lg';
    return 'xl';
  }

  const sizeStr = size.toString().toLowerCase();
  if (['xs', 'sm', 'md', 'lg', 'xl'].includes(sizeStr)) {
    return sizeStr as 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  }

  return 'md'; // default
};

/**
 * Gets spinner color from theme or fallback
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} color - Color value
 * @returns {string} Color value
 */
export const getSpinnerColor = (theme: ThemeTokens, color?: string): string => {
  if (color) return color;
  return theme.colors.brand?.[500] || '#3b82f6';
};

/**
 * Gets border width from theme or fallback
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} borderWidth - Border width value
 * @returns {string} Border width value
 */
export const getBorderWidthUtil = (theme: ThemeTokens, borderWidth?: string): string => {
  if (borderWidth) {
    return borderWidthMap[borderWidth as keyof typeof borderWidthMap] || borderWidth;
  }
  return theme.border.sm || '2px';
};
