/** @jsxImportSource @emotion/css */
import { css, keyframes } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IErrorToastStyleConfig } from '../interfaces/IErrorToast';
import type { ComponentSize } from '../../../utils/types';

/**
 * Slide in animation for toast
 */
const slideIn = keyframes`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`;

/**
 * Slide out animation for toast
 */
const slideOut = keyframes`
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
`;

/**
 * Fade in animation for toast
 */
const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

/**
 * Creates base styles for ErrorToast component
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IErrorToastStyleConfig} config - Style configuration options
 * @returns {string} CSS string for styling
 */
export const createErrorToastStyles = (theme: ThemeTokens, config: IErrorToastStyleConfig = {}): string => {
  const sizeMap: Record<ComponentSize, string> = {
    xs: theme.spacing.xs,
    sm: theme.spacing.sm,
    md: theme.spacing.md,
    lg: theme.spacing.lg,
    xl: theme.spacing.xl
  };

  const variantStyles = {
    default: css`
      background: ${theme.colors.background.primary};
      border: 1px solid ${theme.colors.border.medium};
      color: ${theme.colors.text.primary};
      box-shadow: ${theme.shadows.lg};
    `,
    filled: css`
      background: ${theme.colors.semantic.error};
      border: 1px solid ${theme.colors.semantic.error};
      color: ${theme.colors.text.inverse};
      box-shadow: ${theme.shadows.xl};
    `,
    outlined: css`
      background: transparent;
      border: 2px solid ${theme.colors.semantic.error};
      color: ${theme.colors.semantic.error};
      box-shadow: ${theme.shadows.md};
    `
  };

  return css`
    position: fixed;
    top: ${theme.spacing.lg};
    right: ${theme.spacing.lg};
    z-index: 1000;
    max-width: 400px;
    min-width: 300px;
    padding: ${sizeMap[config.size || 'md']};
    border-radius: ${theme.radius.lg};
    display: flex;
    align-items: flex-start;
    gap: ${theme.spacing.sm};
    opacity: ${config.isVisible ? 1 : 0};
    visibility: ${config.isVisible ? 'visible' : 'hidden'};
    transform: ${config.isVisible ? 'translateX(0)' : 'translateX(100%)'};
    transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    
    ${variantStyles[config.variant || 'default']}
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: ${theme.shadows.xl};
    }
    
    &:focus-within {
      outline: 2px solid ${theme.colors.brand[500]};
      outline-offset: 2px;
    }
  `;
};

/**
 * Creates styles for toast icon
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createToastIconStyles = (theme: ThemeTokens): string => css`
  flex-shrink: 0;
  font-size: ${theme.typography.fontSize.xl};
  color: inherit;
  margin-right: ${theme.spacing.sm};
`;

/**
 * Creates styles for toast content
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createToastContentStyles = (theme: ThemeTokens): string => css`
  flex: 1;
  min-width: 0;
`;

/**
 * Creates styles for toast message
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createToastMessageStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};
  line-height: ${theme.typography.lineHeight.normal};
  margin: 0;
`;

/**
 * Creates styles for close button
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createCloseButtonStyles = (theme: ThemeTokens): string => css`
  background: transparent;
  border: none;
  padding: ${theme.spacing.xs};
  border-radius: ${theme.radius.sm};
  cursor: pointer;
  color: inherit;
  font-size: ${theme.typography.fontSize.base};
  line-height: 1;
  transition: all 0.2s ease;
  flex-shrink: 0;
  opacity: 0.7;
  
  &:hover {
    opacity: 1;
    background: ${theme.colors.background.secondary};
  }
  
  &:focus {
    outline: 2px solid ${theme.colors.brand[500]};
    outline-offset: 2px;
  }
`;

/**
 * Creates styles for progress bar
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {number} progress - Progress percentage (0-100)
 * @returns {string} CSS string for styling
 */
export const createProgressStyles = (theme: ThemeTokens, progress: number = 0): string => css`
  position: absolute;
  bottom: 0;
  left: 0;
  height: 3px;
  width: ${progress}%;
  background: ${theme.colors.brand[500]};
  border-radius: 0 0 ${theme.radius.sm} ${theme.radius.sm};
  transition: width 0.3s ease;
`;

/**
 * Creates responsive styles for ErrorToast
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for styling
 */
export const createResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .error-toast {
      right: ${theme.spacing.md};
      left: ${theme.spacing.md};
      max-width: calc(100vw - ${theme.spacing.lg});
      min-width: 250px;
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .error-toast {
      top: ${theme.spacing.md};
      right: ${theme.spacing.sm};
      left: ${theme.spacing.sm};
      padding: ${theme.spacing.md};
    }
  }
`;
