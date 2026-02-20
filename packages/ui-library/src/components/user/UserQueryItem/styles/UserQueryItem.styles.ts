/**
 * User Query Item Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for UserQueryItem component
 * with comprehensive theme integration, responsive design, and animations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates main UserQueryItem container styles with hover and active states
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for container styling
 */
export const createUserQueryItemContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  padding: ${theme.spacing.sm};
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.md};
  border: 1px solid ${theme.colors.border.light};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  cursor: pointer;
  position: relative;

  &:hover {
    border-color: ${theme.colors.border.medium};
    box-shadow: ${theme.shadows.sm};
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`;

/**
 * Creates user avatar container styles with proper alignment
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for avatar container styling
 */
export const createAvatarContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: ${theme.spacing.xs};
`;

/**
 * Creates user details container styles with proper flex layout
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for details container styling
 */
export const createDetailsContainerStyles = (theme: ThemeTokens): string => css`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;

/**
 * Creates loading state styles with centered content
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for loading state styling
 */
export const createLoadingStyles = (theme: ThemeTokens): string => css`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: ${theme.spacing.md};
  color: ${theme.colors.text.secondary};
  font-style: italic;
`;

/**
 * Creates disabled state styles for own profile items
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for disabled state styling
 */
export const createDisabledStyles = (theme: ThemeTokens): string => css`
  opacity: 0.6;
  cursor: not-allowed;
  pointer-events: none;

  &:hover {
    transform: none;
    box-shadow: none;
    border-color: ${theme.colors.border.light};
  }
`;

/**
 * Creates responsive styles for mobile devices
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for responsive styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing.xs};
    gap: ${theme.spacing.xs};
  }
`;

// ============================================================================
// LEGACY EXPORTS - @deprecated for backward compatibility only
// ============================================================================

/**
 * @deprecated Use createUserQueryItemContainerStyles instead
 */
export const userQueryItemContainerStyles = createUserQueryItemContainerStyles;

/**
 * @deprecated Use createAvatarContainerStyles instead
 */
export const avatarContainerStyles = createAvatarContainerStyles;

/**
 * @deprecated Use createDetailsContainerStyles instead
 */
export const detailsContainerStyles = createDetailsContainerStyles;

/**
 * @deprecated Use createLoadingStyles instead
 */
export const loadingStyles = createLoadingStyles;

/**
 * @deprecated Use createDisabledStyles instead
 */
export const disabledStyles = createDisabledStyles;

/**
 * @deprecated Use createResponsiveStyles instead
 */
export const responsiveStyles = createResponsiveStyles;
