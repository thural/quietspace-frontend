/**
 * Profile Controls Component Styles - Enterprise Emotion CSS
 * 
 * Refactored from styled-components to @emotion/css with clean theme access
 * and comprehensive JSDoc documentation for better maintainability.
 * 
 * @author QuietSpace Frontend
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Creates profile controls container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for profile controls container styling
 */
export const createProfileControlsContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.sm};
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    gap: ${theme.spacing.xs};
  }
`;

/**
 * Creates profile button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} variant - Button variant ('primary' | 'secondary')
 * @returns {string} CSS string for profile button styling
 */
export const createProfileButtonStyles = (theme: ThemeTokens, variant: 'primary' | 'secondary' = 'primary'): string => css`
  padding: ${theme.spacing.sm};
  border-radius: ${theme.radius.sm};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  // Variant styles
  ${variant === 'primary' ? css`
    background-color: ${theme.colors.brand[500]};
    color: ${theme.colors.text.inverse};
    border: ${theme.border.sm} solid ${theme.colors.brand[500]};
    
    &:hover {
      background-color: ${theme.colors.brand[600]};
      border-color: ${theme.colors.brand[600]};
    }
  ` : css`
    background-color: ${theme.colors.background.secondary};
    color: ${theme.colors.text.primary};
    border: ${theme.border.sm} solid ${theme.colors.border.medium};
    
    &:hover {
      background-color: ${theme.colors.background.tertiary};
      border-color: ${theme.colors.border.dark};
    }
  `}
  
  &:focus {
    outline: ${theme.border.sm} solid ${theme.colors.brand[300]};
    outline-offset: 2px;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createProfileControlsContainerStyles instead */
export const ProfileControlsContainer = 'legacy-profile-controls-container-style';

/** @deprecated Use createProfileButtonStyles instead */
export const ProfileButton = 'legacy-profile-button-style';
