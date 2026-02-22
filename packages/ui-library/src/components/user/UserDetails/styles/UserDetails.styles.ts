/**
 * UserDetails Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for UserDetails component
 * with comprehensive theme integration, responsive design, and animations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates main UserDetails container styles with hover effects
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for container styling
 */
export const createUserDetailsContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.lg};
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.md};
  border: 1px solid ${theme.colors.border.light};
  transition: all ${theme.animation.duration.fast};

  &:hover {
    border-color: ${theme.colors.border.medium};
    box-shadow: ${theme.shadows.sm};
  }
`;

/**
 * Creates user name display styles with scalable typography
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {number} scale - Typography scale factor
 * @returns {string} CSS string for user name styling
 */
export const createUserNameStyles = (theme: ThemeTokens, scale: number = 1): string => css`
  font-size: calc(${theme.typography.fontSize.base} * ${scale});
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  margin: 0;
  line-height: 1.2;
`;

/**
 * Creates user email display styles with scalable typography
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {number} scale - Typography scale factor
 * @returns {string} CSS string for user email styling
 */
export const createUserEmailStyles = (theme: ThemeTokens, scale: number = 1): string => css`
  font-size: calc(${theme.typography.fontSize.sm} * ${scale});
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.secondary};
  margin: 0;
  line-height: 1.4;
`;

/**
 * Creates user details wrapper styles with proper flex layout
 * @returns {string} CSS string for wrapper styling
 */
export const createUserDetailsWrapperStyles = (): string => css`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
`;

/**
 * Creates responsive styles for mobile devices
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for responsive styling
 */
export const createUserDetailsResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing.sm};
    gap: ${theme.spacing.xs};
  }
`;

/**
 * Creates scale variant styles for different size requirements
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {number} scale - Scale variant (1-5)
 * @returns {string} CSS string for scale styling
 */
export const createUserDetailsScaleStyles = (theme: ThemeTokens, scale: number = 3): string => {
  const scaleMap: { [key: number]: string } = {
    1: css`
      padding: ${theme.spacing.xs};
      gap: ${theme.spacing.xs};
    `,
    2: css`
      padding: ${theme.spacing.sm};
      gap: ${theme.spacing.sm};
    `,
    3: css`
      padding: ${theme.spacing.lg};
      gap: ${theme.spacing.sm};
    `,
    4: css`
      padding: ${theme.spacing.xl};
      gap: ${theme.spacing.lg};
    `,
    5: css`
      padding: ${theme.spacing.xl};
      gap: ${theme.spacing.lg};
    `
  };

  return scaleMap[scale] || scaleMap[3];
};

/**
 * Creates animation styles for user details with fade-in effect
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for animation styling
 */
export const createUserDetailsAnimationStyles = (theme: ThemeTokens): string => css`
  animation: userDetailsFadeIn ${theme.animation.duration.normal} ${theme.animation.easing.ease};

  @keyframes userDetailsFadeIn {
    from {
      opacity: 0;
      transform: translateY(${theme.spacing.xs});
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

// ============================================================================
// LEGACY EXPORTS - @deprecated for backward compatibility only
// ============================================================================

/**
 * @deprecated Use createUserDetailsContainerStyles instead
 */
export const userDetailsContainerStyles = createUserDetailsContainerStyles;

/**
 * @deprecated Use createUserNameStyles instead
 */
export const userNameStyles = createUserNameStyles;

/**
 * @deprecated Use createUserEmailStyles instead
 */
export const userEmailStyles = createUserEmailStyles;

/**
 * @deprecated Use createUserDetailsWrapperStyles instead
 */
export const userDetailsWrapperStyles = createUserDetailsWrapperStyles;

/**
 * @deprecated Use createUserDetailsResponsiveStyles instead
 */
export const userDetailsResponsiveStyles = createUserDetailsResponsiveStyles;

/**
 * @deprecated Use createUserDetailsScaleStyles instead
 */
export const userDetailsScaleStyles = createUserDetailsScaleStyles;

/**
 * @deprecated Use createUserDetailsAnimationStyles instead
 */
export const userDetailsAnimationStyles = createUserDetailsAnimationStyles;
