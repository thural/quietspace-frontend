/**
 * Follow Section Component Styles - Enterprise Emotion CSS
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
 * Creates follow section container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for follow section container styling
 */
export const createFollowSectionContainerStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md};
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.sm};
  }
`;

/**
 * Creates follow section title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for follow section title styling
 */
export const createFollowSectionTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.bold};
  margin: 0 0 ${theme.spacing.sm} 0;
  color: ${theme.colors.text.primary};
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.typography.fontSize.base};
  }
`;

/**
 * Creates follow button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {boolean} isFollowing - Whether user is being followed
 * @returns {string} CSS string for follow button styling
 */
export const createFollowButtonStyles = (theme: ThemeTokens, isFollowing: boolean = false): string => css`
  background-color: ${isFollowing ? theme.colors.background.tertiary : theme.colors.brand[500]};
  color: ${isFollowing ? theme.colors.text.primary : theme.colors.text.inverse};
  border: ${theme.border.sm} solid ${isFollowing ? theme.colors.border.medium : theme.colors.brand[500]};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-radius: ${theme.radius.md};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:hover {
    background-color: ${isFollowing ? theme.colors.background.secondary : theme.colors.brand[600]};
    border-color: ${isFollowing ? theme.colors.border.dark : theme.colors.brand[600]};
    transform: translateY(-1px);
  }
  
  &:active {
    transform: translateY(0);
  }
  
  &:focus {
    outline: ${theme.border.sm} solid ${theme.colors.brand[300]};
    outline-offset: 2px;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: ${theme.typography.fontSize.xs};
  }
`;

/**
 * Creates follow stats styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for follow stats styling
 */
export const createFollowStatsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.md};
  margin-top: ${theme.spacing.sm};
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing.sm};
  }
`;

/**
 * Creates follow stat styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for follow stat styling
 */
export const createFollowStatStyles = (theme: ThemeTokens): string => css`
  text-align: center;
  
  .stat-number {
    display: block;
    font-size: ${theme.typography.fontSize.lg};
    font-weight: ${theme.typography.fontWeight.bold};
    color: ${theme.colors.text.primary};
  }
  
  .stat-label {
    display: block;
    font-size: ${theme.typography.fontSize.xs};
    color: ${theme.colors.text.tertiary};
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createFollowSectionContainerStyles instead */
export const FollowSectionContainer = 'legacy-follow-section-container-style';

/** @deprecated Use createFollowSectionTitleStyles instead */
export const FollowSectionTitle = 'legacy-follow-section-title-style';

/** @deprecated Use createFollowButtonStyles instead */
export const FollowButton = 'legacy-follow-button-style';

/** @deprecated Use createFollowStatsStyles instead */
export const FollowStats = 'legacy-follow-stats-style';

/** @deprecated Use createFollowStatStyles instead */
export const FollowStat = 'legacy-follow-stat-style';
