/** @jsxImportSource @emotion/css */

/**
 * Authenticated Actions Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for AuthenticatedActions component
 * with comprehensive theme integration, responsive design, and animations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Main AuthenticatedActions container styles
 */
export const authenticatedActionsContainerStyles = (theme: ThemeTokens, variant: string = 'default') => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  padding: ${theme.spacing.sm};
  background-color: ${theme.colors.background.primary};
  border-radius: ${theme.radius.md};
  border: 1px solid ${theme.colors.border.light};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  ${variant === 'compact' && css`
    padding: ${theme.spacing.xs};
    gap: ${theme.spacing.xs};
  `}

  ${variant === 'horizontal' && css`
    flex-direction: row;
    justify-content: space-between;
  `}

  &:hover {
    border-color: ${theme.colors.border.medium};
    box-shadow: ${theme.shadows.sm};
  }
`;

/**
 * Individual action button styles
 */
export const actionButtonStyles = (theme: ThemeTokens, disabled: boolean = false) => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  padding: ${theme.spacing.xs};
  background-color: ${theme.colors.background.secondary};
  border: none;
  border-radius: ${theme.radius.sm};
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  color: ${theme.colors.text.primary};

  &:hover:not(:disabled) {
    background-color: ${theme.colors.background.tertiary};
    color: ${theme.colors.text.primary};
  }

  &:active:not(:disabled) {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

/**
 * Action button icon styles
 */
export const actionIconStyles = (theme: ThemeTokens) => css`
  width: 16px;
  height: 16px;
  flex-shrink: 0;
`;

/**
 * Action button label styles
 */
export const actionLabelStyles = (theme: ThemeTokens) => css`
  font-size: 14px;
  font-weight: 500;
  color: ${theme.colors.text.primary};
  white-space: nowrap;
`;

/**
 * Loading state styles
 */
export const loadingStyles = (theme: ThemeTokens) => css`
  opacity: 0.7;
  pointer-events: none;
  animation: pulse 1.5s ease-in-out infinite;

  @keyframes pulse {
    0%, 100% {
      opacity: 0.7;
    }
    50% {
      opacity: 0.4;
    }
  }
`;

/**
 * Responsive styles for mobile devices
 */
export const responsiveStyles = (theme: ThemeTokens) => css`
  @media (max-width: 768px) {
    padding: ${theme.spacing.xs};
    gap: ${theme.spacing.xs};
  }
`;
