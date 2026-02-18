/**
 * Enterprise Base Components - Emotion CSS Version
 * 
 * Base components that integrate with the QuietSpace enterprise theme system.
 * These components provide consistent styling patterns and accessibility features
 * using Emotion CSS instead of styled-components.
 */

/** @jsxImportSource @emotion/react */
import { css, SerializedStyles } from '@emotion/react';
import { EnhancedTheme } from '../src/utils/theme-utils';

/**
 * Simple base container component styles
 */
export const baseContainerStyles = (): SerializedStyles => css`
  box-sizing: border-box;
`;

/**
 * Simple base button component styles with enterprise styling
 */
export const baseButtonStyles = (theme: EnhancedTheme): SerializedStyles => css`
  box-sizing: border-box;
  border: none;
  cursor: pointer;
  font-family: ${theme.typography.fontFamily.sans};
  font-weight: ${theme.typography.fontWeight.medium};
  border-radius: ${theme.radius.md};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  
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
`;

/**
 * Simple base input component styles with enterprise styling
 */
export const baseInputStyles = (theme: EnhancedTheme): SerializedStyles => css`
  box-sizing: border-box;
  border: 1px solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  font-family: ${theme.typography.fontFamily.sans};
  font-size: ${theme.typography.fontSize.base};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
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
`;

/**
 * Simple base text component styles with typography integration
 */
export const baseTextStyles = (theme: EnhancedTheme): SerializedStyles => css`
  box-sizing: border-box;
  font-family: ${theme.typography.fontFamily.sans};
  color: ${theme.colors.text.primary};
  
  /* Default body text */
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.normal};
  line-height: ${theme.typography.lineHeight.normal};
`;

/**
 * Simple base flex container component styles
 */
export const baseFlexStyles = (): SerializedStyles => css`
  box-sizing: border-box;
  display: flex;
`;

/**
 * Simple base center container component styles
 */
export const baseCenterStyles = (): SerializedStyles => css`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
`;

/**
 * Simple base skeleton component styles for loading states
 */
export const baseSkeletonStyles = (theme: EnhancedTheme): SerializedStyles => css`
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
 * Simple base loading overlay component styles
 */
export const baseLoadingOverlayStyles = (theme: EnhancedTheme): SerializedStyles => css`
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
 * Simple base spinner component styles
 */
export const baseSpinnerStyles = (theme: EnhancedTheme): SerializedStyles => css`
  box-sizing: border-box;
  width: 24px;
  height: 24px;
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
 * Simple base avatar component styles
 */
export const baseAvatarStyles = (theme: EnhancedTheme): SerializedStyles => css`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${theme.colors.background.secondary};
  color: ${theme.colors.text.primary};
  font-weight: ${theme.typography.fontWeight.bold};
  border-radius: 50%;
  overflow: hidden;
  
  /* Default size */
  width: 40px;
  height: 40px;
  font-size: 16px;
`;

/**
 * Simple base progress bar component styles
 */
export const baseProgressStyles = (theme: EnhancedTheme): SerializedStyles => css`
  box-sizing: border-box;
  width: 100%;
  height: 8px;
  background-color: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.sm};
  overflow: hidden;
`;

export const baseProgressBarStyles = (theme: EnhancedTheme, progress?: number): SerializedStyles => css`
  box-sizing: border-box;
  height: 100%;
  background-color: ${theme.colors.semantic.success};
  border-radius: ${theme.radius.sm};
  transition: width ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  width: ${progress ? `${progress}%` : '0%'};
`;

/**
 * Simple base tabs container styles
 */
export const baseTabsContainerStyles = (): SerializedStyles => css`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
`;

export const baseTabsListStyles = (theme: EnhancedTheme): SerializedStyles => css`
  box-sizing: border-box;
  display: flex;
  border-bottom: 1px solid ${theme.colors.border.light};
`;

export const baseTabStyles = (theme: EnhancedTheme, active?: boolean): SerializedStyles => css`
  box-sizing: border-box;
  padding: ${theme.spacing.sm} ${theme.spacing.lg};
  border: none;
  background: none;
  cursor: pointer;
  font-family: ${theme.typography.fontFamily.sans};
  font-size: ${theme.typography.fontSize.base};
  color: ${active ? theme.colors.brand[500] : theme.colors.text.secondary};
  border-bottom: 2px solid ${active ? theme.colors.brand[500] : 'transparent'};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  &:hover {
    color: ${theme.colors.brand[500]};
  }
  
  &:focus {
    outline: 2px solid ${theme.colors.brand[500]};
    outline-offset: 2px;
  }
`;

export const baseTabContentStyles = (theme: EnhancedTheme): SerializedStyles => css`
  box-sizing: border-box;
  padding: ${theme.spacing.lg};
`;

// Legacy exports for backward compatibility
export const BaseContainer = baseContainerStyles;
export const BaseButton = baseButtonStyles;
export const BaseInput = baseInputStyles;
export const BaseText = baseTextStyles;
export const BaseFlex = baseFlexStyles;
export const BaseCenter = baseCenterStyles;
export const BaseSkeleton = baseSkeletonStyles;
export const BaseLoadingOverlay = baseLoadingOverlayStyles;
export const BaseSpinner = baseSpinnerStyles;
export const BaseAvatar = baseAvatarStyles;
export const BaseProgress = baseProgressStyles;
export const BaseProgressBar = baseProgressBarStyles;
export const BaseTabsContainer = baseTabsContainerStyles;
export const BaseTabsList = baseTabsListStyles;
export const BaseTab = baseTabStyles;
export const BaseTabContent = baseTabContentStyles;
