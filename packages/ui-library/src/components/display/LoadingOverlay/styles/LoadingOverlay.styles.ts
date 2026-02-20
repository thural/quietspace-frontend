/** @jsxImportSource @emotion/css */
import { css, keyframes } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * LoadingOverlay Component Styles
 * 
 * Emotion CSS styles for LoadingOverlay component with enterprise-grade
 * theming and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

/**
 * Create spin keyframes for spinner animation
 */
export const createSpinKeyframes = (theme: ThemeTokens): string => keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

/**
 * Create overlay container styles
 */
export const createOverlayContainerStyles = (
  theme: ThemeTokens,
  options: {
    visible?: boolean;
    blur?: number;
    overlayColor?: string;
    zIndex?: number;
  } = {}
): string => {
  const { visible = true, blur = 0, overlayColor = 'rgba(0, 0, 0, 0.5)', zIndex = 1000 } = options;

  return css`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: ${overlayColor};
    backdrop-filter: ${blur ? `blur(${blur}px)` : 'none'};
    display: ${visible ? 'flex' : 'none'};
    align-items: center;
    justify-content: center;
    z-index: ${zIndex};
    animation: fadeIn ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  `;
};

/**
 * Create loading content styles
 */
export const createLoadingContentStyles = (
  theme: ThemeTokens,
  options: {
    radius?: string;
    backgroundColor?: string;
  } = {}
): string => {
  const { radius = 'md', backgroundColor = theme.colors.background.primary } = options;

  return css`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${theme.spacing.md};
    padding: ${theme.spacing.lg};
    background-color: ${backgroundColor};
    border-radius: ${theme.radius[radius as keyof typeof theme.radius] || theme.radius.md};
    box-shadow: ${theme.shadows.lg};
  `;
};

/**
 * Create spinner styles
 */
export const createSpinnerStyles = (
  theme: ThemeTokens,
  options: {
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    color?: string;
  } = {}
): string => {
  const { size = 'md', color = theme.colors.brand?.[500] || '#3b82f6' } = options;

  const sizeMap = {
    xs: theme.spacing.sm,
    sm: theme.spacing.md,
    md: theme.spacing.xl,
    lg: theme.spacing.xxl,
    xl: theme.spacing['3xl']
  };

  return css`
    width: ${sizeMap[size]};
    height: ${sizeMap[size]};
    border: ${theme.border.sm} solid ${theme.colors.background.secondary};
    border-top: ${theme.border.sm} solid ${color};
    border-radius: ${theme.radius.full};
    animation: ${createSpinKeyframes(theme)} 1s linear infinite;
  `;
};

/**
 * Create message styles
 */
export const createMessageStyles = (
  theme: ThemeTokens,
  options: {
    size?: 'sm' | 'md' | 'lg' | 'xl';
  } = {}
): string => {
  const { size = 'md' } = options;

  const fontSizeMap = {
    sm: theme.typography.fontSize.sm,
    md: theme.typography.fontSize.base,
    lg: theme.typography.fontSize.lg,
    xl: theme.typography.fontSize.xl
  };

  return css`
    color: ${theme.colors.text.primary};
    font-size: ${fontSizeMap[size]};
    font-weight: ${theme.typography.fontWeight.medium};
    text-align: center;
    margin-top: ${theme.spacing.xs};
  `;
};
