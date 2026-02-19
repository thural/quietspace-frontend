/**
 * UserDetails Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for UserDetails component
 * with comprehensive theme integration, responsive design, and animations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Main UserDetails container styles
 */
export const userDetailsContainerStyles = (theme: ThemeTokens) => css`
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
 * User name display styles
 */
export const userNameStyles = (theme: ThemeTokens, scale: number = 1) => css`
  font-size: calc(16px * ${scale});
  font-weight: 600;
  color: ${theme.colors.text.primary};
  margin: 0;
  line-height: 1.2;
`;

/**
 * User email display styles
 */
export const userEmailStyles = (theme: ThemeTokens, scale: number = 1) => css`
  font-size: calc(14px * ${scale});
  font-weight: 500;
  color: ${theme.colors.text.secondary};
  margin: 0;
  line-height: 1.4;
`;

/**
 * User details wrapper styles
 */
export const userDetailsWrapperStyles = () => css`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
`;

/**
 * Responsive styles for mobile devices
 */
export const userDetailsResponsiveStyles = (theme: ThemeTokens) => css`
  @media (max-width: 768px) {
    padding: ${theme.spacing.sm};
    gap: ${theme.spacing.xs};
  }
`;

/**
 * Scale variant styles
 */
export const userDetailsScaleStyles = (theme: ThemeTokens, scale: number = 3) => {
  const scaleMap = {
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

  return scaleMap[scale as keyof typeof scaleMap] || scaleMap[3];
};

/**
 * Animation styles for user details
 */
export const userDetailsAnimationStyles = (theme: ThemeTokens) => css`
  animation: userDetailsFadeIn 0.3s ease;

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
