/**
 * Enterprise Base Components - Simple Version
 * 
 * Base components that integrate with the QuietSpace enterprise theme system.
 * These components provide consistent styling patterns and accessibility features.
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Simple base container component with theme integration
 */
export const createBaseContainerStyles = (theme: ThemeTokens) => css`
  box-sizing: border-box;
`;

/**
 * Simple base button component with enterprise styling
 */
export const createBaseButtonStyles = (theme: ThemeTokens) => css`
  box-sizing: border-box;
  border: none;
  cursor: pointer;
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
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
 * Simple base input component with enterprise styling
 */
export const createBaseInputStyles = (theme: ThemeTokens) => css`
  box-sizing: border-box;
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-radius: ${theme.radius.sm};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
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
 * Simple base text component with typography integration
 */
export const createBaseTextStyles = (theme: ThemeTokens) => css`
  box-sizing: border-box;
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  color: ${theme.colors.text.primary};
  
  /* Default body text */
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.normal};
  line-height: ${theme.typography.lineHeight.normal};
`;

/**
 * Simple base flex container component
 */
export const createBaseFlexStyles = (theme: ThemeTokens) => css`
  box-sizing: border-box;
  display: flex;
`;

/**
 * Simple base center container component
 */
export const createBaseCenterStyles = (theme: ThemeTokens) => css`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
`;

/**
 * Simple base skeleton component for loading states
 */
export const createBaseSkeletonStyles = (theme: ThemeTokens) => css`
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
 * Simple base loading overlay component
 */
export const createBaseLoadingOverlayStyles = (theme: ThemeTokens) => css`
  box-sizing: border-box;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${theme.colors.background.primary}80;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

/**
 * Simple base spinner component
 */
export const createBaseSpinnerStyles = (theme: ThemeTokens) => css`
  box-sizing: border-box;
  width: 24px;
  height: 24px;
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-top: ${theme.border.sm} solid ${theme.colors.brand[500]};
  border-radius: 50%;
  
  /* Animation for spinner */
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  
  animation: spin 1s linear infinite;
`;

/**
 * Simple base avatar component
 */
export const createBaseAvatarStyles = (theme: ThemeTokens) => css`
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
 * Simple base progress bar component
 */
export const createBaseProgressStyles = (theme: ThemeTokens) => css`
  box-sizing: border-box;
  width: 100%;
  height: 8px;
  background-color: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.sm};
  overflow: hidden;
`;

export const createBaseProgressBarStyles = (theme: ThemeTokens, progress?: number) => css`
  box-sizing: border-box;
  height: 100%;
  background-color: ${theme.colors.semantic.success};
  border-radius: ${theme.radius.sm};
  transition: width ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  width: ${progress ? `${progress}%` : '0%'};
`;

/**
 * Simple base tabs container
 */
export const createBaseTabsContainerStyles = (theme: ThemeTokens) => css`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
`;

export const createBaseTabsListStyles = (theme: ThemeTokens) => css`
  box-sizing: border-box;
  display: flex;
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
`;

export const createBaseTabStyles = (theme: ThemeTokens, active?: boolean) => css`
  box-sizing: border-box;
  padding: ${theme.spacing.sm} ${theme.spacing.lg};
  border: none;
  background: none;
  cursor: pointer;
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  font-size: ${theme.typography.fontSize.base};
  color: ${active ? theme.colors.brand[500] : theme.colors.text.secondary};
  border-bottom: ${theme.border.md} solid ${active ? theme.colors.brand[500] : 'transparent'};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  &:hover {
    color: ${theme.colors.brand[500]};
  }
  
  &:focus {
    outline: 2px solid ${theme.colors.brand[500]};
    outline-offset: 2px;
  }
`;

export const createBaseTabContentStyles = (theme: ThemeTokens) => css`
  box-sizing: border-box;
  padding: ${theme.spacing.lg};
`;

// Consolidated exports for backward compatibility
export const BaseSimpleStyles = {
  container: createBaseContainerStyles,
  button: createBaseButtonStyles,
  input: createBaseInputStyles,
  text: createBaseTextStyles,
  flex: createBaseFlexStyles,
  center: createBaseCenterStyles,
  skeleton: createBaseSkeletonStyles,
  loadingOverlay: createBaseLoadingOverlayStyles,
  spinner: createBaseSpinnerStyles,
  avatar: createBaseAvatarStyles,
  progress: createBaseProgressStyles,
  progressBar: createBaseProgressBarStyles,
  tabsContainer: createBaseTabsContainerStyles,
  tabsList: createBaseTabsListStyles,
  tab: createBaseTabStyles,
  tabContent: createBaseTabContentStyles,
};

export default BaseSimpleStyles;
