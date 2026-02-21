/** @jsxImportSource @emotion/css */

/**
 * CountdownTimer Styles
 * 
 * Enterprise Emotion CSS styles for CountdownTimer component
 * following theme system patterns and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Generates styles for countdown timer container
 * 
 * @param theme - Enhanced theme object
 * @returns CSS object for styled component
 */
export const countdownContainerStyles = (theme: ThemeTokens) => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing.md};
  border-radius: ${theme.radius.md};
  background: ${theme.colors.background.primary};
  border: 1px solid ${theme.colors.border.medium};
  font-family: ${theme.typography.fontFamily.mono.join(', ')};
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.sm};
  }
`;

/**
 * Generates styles for countdown timer display
 * 
 * @param theme - Enhanced theme object
 * @param hasTimedOut - Whether the timer has timed out
 * @returns CSS object for styled component
 */
export const countdownDisplayStyles = (theme: ThemeTokens, hasTimedOut?: boolean) => css`
  font-size: ${theme.typography.fontSize.xl};
  font-weight: bold;
  color: ${hasTimedOut ? theme.colors.brand[500] : theme.colors.text.primary};
  margin: ${theme.spacing.xs} 0;
  transition: color ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.typography.fontSize.lg};
  }
`;

/**
 * Generates styles for countdown timer message
 * 
 * @param theme - Enhanced theme object
 * @returns CSS object for styled component
 */
export const countdownMessageStyles = (theme: ThemeTokens) => css`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  text-align: center;
  margin-top: ${theme.spacing.xs};
`;
