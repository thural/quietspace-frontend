/**
 * InfinateScrollContainer Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for InfinateScrollContainer component
 * with theme integration, animations, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Base container styles for infinite scroll container
 */
export const infinateScrollContainerBaseStyles = (theme: ThemeTokens) => css`
  position: relative;
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

/**
 * Scroll trigger container styles
 */
export const scrollTriggerStyles = (theme: ThemeTokens) => css`
  width: 100%;
  height: ${theme.spacing.xl};
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  pointer-events: none;
`;

/**
 * Loading indicator container styles
 */
export const loadingContainerStyles = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing.lg};
  width: 100%;
`;

/**
 * Loading spinner styles
 */
export const loadingSpinnerStyles = (theme: ThemeTokens, size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'sm') => css`
  width: ${getLoadingSize(size)};
  height: ${getLoadingSize(size)};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  border-top: ${theme.border.sm} solid ${theme.colors.brand[500]};
  border-radius: 50%;
  animation: spin 1s linear infinite;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

/**
 * Get loading spinner size based on size prop
 */
const getLoadingSize = (size: 'xs' | 'sm' | 'md' | 'lg' | 'xl') => {
  const sizeMap = {
    xs: '16px',
    sm: '20px',
    md: '24px',
    lg: '32px',
    xl: '40px'
  };
  return sizeMap[size] || sizeMap.sm;
};

/**
 * Responsive styles for mobile devices
 */
export const infinateScrollResponsiveStyles = (theme: ThemeTokens) => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    ${scrollTriggerStyles(theme)} {
      height: ${theme.spacing.lg};
    }
    
    ${loadingContainerStyles(theme)} {
      padding: ${theme.spacing.md};
    }
  }
`;
