import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Size mapping for avatar components
 */
const AVATAR_SIZES = {
  xs: '24px',
  sm: '32px',
  md: '40px',
  lg: '48px',
  xl: '56px'
} as const;

/**
 * Creates container styles for consolidated user avatar
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string | number} size - Size variant
 * @param {string} shape - Shape variant
 * @param {boolean} hasImage - Whether avatar has image
 * @returns {string} CSS string for container styling
 */
export const createUserAvatarContainerStyles = (
  theme: ThemeTokens,
  size: string | number = 'md',
  shape: string = 'circle',
  hasImage: boolean = false
): string => css`
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    transform: scale(1.05);
    box-shadow: ${theme.shadows.md};
  }
  
  ${hasImage && `
    &:hover img {
      filter: brightness(1.1);
    }
  `}
`;

/**
 * Creates image styles for consolidated user avatar
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string | number} size - Size variant
 * @returns {string} CSS string for image styling
 */
export const createUserAvatarImageStyles = (
  theme: ThemeTokens,
  size: string | number = 'md'
): string => {
  const actualSize = typeof size === 'number' ? `${size}px` : AVATAR_SIZES[size as keyof typeof AVATAR_SIZES] || AVATAR_SIZES.md;

  return css`
      width: ${actualSize};
      height: ${actualSize};
      border-radius: ${shape === 'circle' ? '50%' : theme.radius.md};
      object-fit: cover;
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    `;
};

/**
 * Creates text styles for consolidated user avatar (fallback initials)
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string | number} size - Size variant
 * @returns {string} CSS string for text styling
 */
export const createUserAvatarTextStyles = (
  theme: ThemeTokens,
  size: string | number = 'md'
): string => {
  const sizeMap = {
    xs: '12px',
    sm: '14px',
    md: '16px',
    lg: '18px',
    xl: '20px'
  };

  const actualSize = typeof size === 'number' ? `${size}px` : sizeMap[size as keyof typeof sizeMap] || sizeMap.md;

  return css`
      color: ${theme.colors.text.inverse};
      font-family: ${theme.typography.fontFamily.primary};
      font-weight: ${theme.typography.fontWeight.medium};
      font-size: ${actualSize};
      line-height: 1;
      text-transform: uppercase;
    `;
};

/**
 * Creates status indicator styles for consolidated user avatar
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for status styling
 */
export const createUserAvatarStatusStyles = (theme: ThemeTokens): string => css`
  position: absolute;
  bottom: 0;
  right: 0;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 2px solid ${theme.colors.background.primary};
`;

/**
 * Creates responsive styles for consolidated user avatar
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for responsive styling
 */
export const createUserAvatarResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.md}) {
    width: 80%;
    height: 80%;
  }
`;
