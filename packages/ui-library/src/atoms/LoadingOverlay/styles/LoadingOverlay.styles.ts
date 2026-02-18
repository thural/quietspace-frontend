/**
 * LoadingOverlay Component Styles
 * 
 * Emotion CSS styles for LoadingOverlay component with enterprise-grade
 * theming and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css, keyframes } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Spin keyframes for spinner animation
 */
export const spinKeyframes = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

/**
 * Create overlay container styles
 */
export const createOverlayContainerStyles = (
    theme: ThemeTokens,
    visible: boolean,
    blur?: number,
    overlayColor?: string
) => css`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${overlayColor || theme.colors.background.overlay || 'rgba(0, 0, 0, 0.5)'};
  backdrop-filter: ${blur ? `blur(${blur}px)` : 'none'};
  display: ${visible ? 'flex' : 'none'};
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

/**
 * Create loading content styles
 */
export const createLoadingContentStyles = (
    theme: ThemeTokens,
    radius?: string,
    backgroundColor?: string
) => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.lg};
  background-color: ${backgroundColor || theme.colors.background.primary};
  border-radius: ${radius ? theme.radius[radius as keyof typeof theme.radius] : theme.radius.md};
  box-shadow: ${theme.shadows.lg};
`;

/**
 * Create spinner styles
 */
export const createSpinnerStyles = (
    theme: ThemeTokens,
    size?: string,
    color?: string
) => css`
  width: ${theme.spacing[size as keyof typeof theme.spacing] || theme.spacing.xl};
  height: ${theme.spacing[size as keyof typeof theme.spacing] || theme.spacing.xl};
  border: ${theme.border.sm} solid ${theme.colors.background.secondary};
  border-top: ${theme.border.sm} solid ${color || theme.colors.brand[500]};
  border-radius: ${theme.radius.full};
  animation: ${spinKeyframes} 1s linear infinite;
`;

/**
 * Create message styles
 */
export const createMessageStyles = (
    theme: ThemeTokens,
    size?: string
) => {
    const fontSizeMap = {
        sm: theme.typography.fontSize.sm,
        md: theme.typography.fontSize.base,
        lg: theme.typography.fontSize.lg,
        xl: theme.typography.fontSize.xl
    };

    return css`
        color: ${theme.colors.text.primary};
        font-size: ${fontSizeMap[size as keyof typeof fontSizeMap] || fontSizeMap.md};
        font-weight: ${theme.typography.fontWeight.medium};
        text-align: center;
        margin-top: ${theme.spacing.xs};
    `;
};

/**
 * Create fade-in animation styles
 */
export const createFadeInStyles = () => css`
    animation: fadeIn 0.3s ease-in-out;
    
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: scale(0.95);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
`;
