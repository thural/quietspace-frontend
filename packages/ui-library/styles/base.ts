/**
 * Enterprise Base Styled Components - Emotion CSS Version
 * 
 * Modern base styled components that integrate directly with the ThemeTokens system.
 * No legacy adapters or migration code - pure modern theme integration.
 * These components provide consistent styling patterns and accessibility features.
 */

/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates base container component styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createBaseContainerStyles = (theme: ThemeTokens): string => css`
  box-sizing: border-box;
  transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
`;

/**
 * Creates base button component styles with enterprise styling
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {Object} [options] - Optional styling configurations
 * @returns {string} CSS string for styling
 */
export const createBaseButtonStyles = (theme: ThemeTokens, options?: {
    variant?: 'primary' | 'secondary' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    fullWidth?: boolean;
}): string => css`
  box-sizing: border-box;
  border: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  font-family: ${theme.typography.fontFamily.sans};
  font-weight: ${theme.typography.fontWeight.medium};
  border-radius: ${theme.radius.md};
  transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  /* Default styling */
  padding: ${theme.spacing.sm} ${theme.spacing.lg};
  font-size: ${theme.typography.fontSize.base};
  background-color: ${theme.colors.brand[500]};
  color: ${theme.colors.text.inverse};
  
  &:hover {
    opacity: 0.8;
  }
  
  &:focus {
    outline: 2px solid ${theme.colors.brand[500]};
    outline-offset: 2px;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    pointer-events: none;
  }
  
  ${options?.fullWidth && css`
    width: 100%;
  `}
`;

/**
 * Creates base input component styles with enterprise styling
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {Object} [options] - Optional styling configurations
 * @returns {string} CSS string for styling
 */
export const createBaseInputStyles = (theme: ThemeTokens, options?: {
    error?: boolean;
    disabled?: boolean;
}): string => css`
  box-sizing: border-box;
  border: 1px solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  font-family: ${theme.typography.fontFamily.sans};
  font-size: ${theme.typography.fontSize.base};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  background-color: ${theme.colors.background.secondary};
  color: ${theme.colors.text.primary};
  
  &:focus {
    outline: none;
    border-color: ${theme.colors.brand[500]};
    box-shadow: 0 0 0 2px ${theme.colors.brand[500]}20;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    pointer-events: none;
  }
  
  &::placeholder {
    color: ${theme.colors.text.secondary};
  }
  
  ${options?.error && css`
    border-color: ${theme.colors.semantic.error};
    &:focus {
      border-color: ${theme.colors.semantic.error};
      box-shadow: 0 0 0 2px ${theme.colors.semantic.error}20;
    }
  `}
`;

/**
 * Creates base text component styles with typography integration
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {Object} [options] - Optional styling configurations
 * @returns {string} CSS string for styling
 */
export const createBaseTextStyles = (theme: ThemeTokens, options?: {
    variant?: 'heading' | 'body' | 'caption';
    color?: string;
}): string => css`
  box-sizing: border-box;
  font-family: ${theme.typography.fontFamily.sans};
  color: ${options?.color ? theme.colors[options.color as keyof typeof theme.colors] : theme.colors.text.primary};
  
  /* Default body text */
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.normal};
  line-height: ${theme.typography.lineHeight.normal};
  transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  ${options?.variant === 'heading' && css`
    font-size: ${theme.typography.fontSize.xl};
    font-weight: ${theme.typography.fontWeight.bold};
  `}
  
  ${options?.variant === 'caption' && css`
    font-size: ${theme.typography.fontSize.sm};
    color: ${theme.colors.text.secondary};
  `}
`;

/**
 * Creates base flex container component styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createBaseFlexStyles = (theme: ThemeTokens): string => css`
  box-sizing: border-box;
  display: flex;
`;

/**
 * Creates base center container component styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createBaseCenterStyles = (theme: ThemeTokens): string => css`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
`;

/**
 * Creates base skeleton component styles for loading states
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createBaseSkeletonStyles = (theme: ThemeTokens): string => css`
  box-sizing: border-box;
  background-color: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.sm};
  
  /* Animation for skeleton loading */
  @keyframes skeleton-loading {
    0% {
      background-color: ${theme.colors.background.secondary};
    }
    50% {
      background-color: ${theme.colors.border.light};
    }
    100% {
      background-color: ${theme.colors.background.secondary};
    }
  }
  
  animation: skeleton-loading 1.5s ease-in-out infinite;
`;

/**
 * Creates base loading overlay component styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createBaseLoadingOverlayStyles = (theme: ThemeTokens): string => css`
  box-sizing: border-box;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${theme.colors.background.transparent};
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

/**
 * Creates base spinner component styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {Object} [options] - Optional styling configurations
 * @returns {string} CSS string for styling
 */
export const createBaseSpinnerStyles = (theme: ThemeTokens, options?: {
    size?: 'sm' | 'md' | 'lg';
}): string => css`
  box-sizing: border-box;
  width: ${options?.size === 'sm' ? '16px' : options?.size === 'lg' ? '32px' : '24px'};
  height: ${options?.size === 'sm' ? '16px' : options?.size === 'lg' ? '32px' : '24px'};
  border: 2px solid ${theme.colors.border.light};
  border-top: 2px solid ${theme.colors.brand[500]};
  border-radius: 50%;
  
  /* Animation for spinner */
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  
  animation: spin 1s linear infinite;
`;

/**
 * Creates base avatar component styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {Object} [options] - Optional styling configurations
 * @returns {string} CSS string for styling
 */
export const createBaseAvatarStyles = (theme: ThemeTokens, options?: {
    size?: 'sm' | 'md' | 'lg';
    variant?: 'circle' | 'square';
}): string => css`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${theme.colors.background.secondary};
  color: ${theme.colors.text.primary};
  font-weight: ${theme.typography.fontWeight.bold};
  border-radius: ${options?.variant === 'square' ? theme.radius.md : '50%'};
  overflow: hidden;
  
  /* Default size */
  width: ${options?.size === 'sm' ? '32px' : options?.size === 'lg' ? '48px' : '40px'};
  height: ${options?.size === 'sm' ? '32px' : options?.size === 'lg' ? '48px' : '40px'};
  font-size: ${options?.size === 'sm' ? '12px' : options?.size === 'lg' ? '18px' : '16px'};
  transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
`;

/**
 * Creates base progress bar component styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createBaseProgressStyles = (theme: ThemeTokens): string => css`
  box-sizing: border-box;
  width: 100%;
  height: 8px;
  background-color: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.sm};
  overflow: hidden;
`;

/**
 * Creates base progress bar fill styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {number} [progress] - Progress percentage (0-100)
 * @returns {string} CSS string for styling
 */
export const createBaseProgressBarStyles = (theme: ThemeTokens, progress?: number): string => css`
  box-sizing: border-box;
  height: 100%;
  background-color: ${theme.colors.semantic.success};
  border-radius: ${theme.radius.sm};
  transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  width: ${progress ? `${progress}%` : '0%'};
`;

/**
 * Creates base tabs container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createBaseTabsContainerStyles = (theme: ThemeTokens): string => css`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
`;

/**
 * Creates base tabs list styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createBaseTabsListStyles = (theme: ThemeTokens): string => css`
  box-sizing: border-box;
  display: flex;
  border-bottom: 1px solid ${theme.colors.border.light};
`;

/**
 * Creates base tab styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} [active] - Whether the tab is active
 * @returns {string} CSS string for styling
 */
export const createBaseTabStyles = (theme: ThemeTokens, active?: boolean): string => css`
  box-sizing: border-box;
  padding: ${theme.spacing.sm} ${theme.spacing.lg};
  border: none;
  background: none;
  cursor: pointer;
  font-family: ${theme.typography.fontFamily.sans};
  font-size: ${theme.typography.fontSize.base};
  color: ${active ? theme.colors.brand[500] : theme.colors.text.secondary};
  border-bottom: 2px solid ${active ? theme.colors.brand[500] : 'transparent'};
  transition: ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  &:hover {
    color: ${theme.colors.brand[500]};
  }
  
  &:focus {
    outline: 2px solid ${theme.colors.brand[500]};
    outline-offset: 2px;
  }
`;

/**
 * Creates base tab content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createBaseTabContentStyles = (theme: ThemeTokens): string => css`
  box-sizing: border-box;
  padding: ${theme.spacing.lg};
`;

// Legacy exports for backward compatibility
export const BaseContainer = createBaseContainerStyles;
export const BaseButton = createBaseButtonStyles;
export const BaseInput = createBaseInputStyles;
export const BaseText = createBaseTextStyles;
export const BaseFlex = createBaseFlexStyles;
export const BaseCenter = createBaseCenterStyles;
export const BaseSkeleton = createBaseSkeletonStyles;
export const BaseLoadingOverlay = createBaseLoadingOverlayStyles;
export const BaseSpinner = createBaseSpinnerStyles;
export const BaseAvatar = createBaseAvatarStyles;
export const BaseProgress = createBaseProgressStyles;
export const BaseProgressBar = createBaseProgressBarStyles;
export const BaseTabsContainer = createBaseTabsContainerStyles;
export const BaseTabsList = createBaseTabsListStyles;
export const BaseTab = createBaseTabStyles;
export const BaseTabContent = createBaseTabContentStyles;
