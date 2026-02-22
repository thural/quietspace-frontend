/**
 * Wide Post Card Component Styles - Enterprise Emotion CSS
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
 * Creates wide card styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for card styling
 */
export const createWideCardStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.xl};
  margin: ${theme.spacing.md} 0;
  border-radius: ${theme.radius.sm};
  background: ${theme.colors.background.primary};
  box-shadow: ${theme.shadows.sm};
  
  // Wide display optimizations
  display: flex;
  align-items: flex-start;
  gap: ${theme.spacing.md};
  
  &:hover {
    box-shadow: ${theme.shadows.md};
    transform: translateY(-2px);
  }
`;

/**
 * Creates wide content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for content styling
 */
export const createWideContentStyles = (theme: ThemeTokens): string => css`
  flex: 1;
  min-width: 0;
  
  h3 {
    margin: 0 0 ${theme.spacing.md} 0;
    font-size: ${theme.typography.fontSize.lg};
    font-weight: ${theme.typography.fontWeight.semibold};
    line-height: 1.4;
    color: ${theme.colors.text.primary};
  }
  
  p {
    margin: 0 0 ${theme.spacing.md} 0;
    font-size: ${theme.typography.fontSize.base};
    line-height: 1.5;
    color: ${theme.colors.text.secondary};
    flex: 1;
  }
`;

/**
 * Creates wide sidebar styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for sidebar styling
 */
export const createWideSidebarStyles = (theme: ThemeTokens): string => css`
  width: 280px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
`;

/**
 * Creates wide header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header styling
 */
export const createWideHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.md};
`;

/**
 * Creates wide avatar styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for avatar styling
 */
export const createWideAvatarStyles = (theme: ThemeTokens): string => css`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${theme.colors.brand[500]} 0%, ${theme.colors.brand[600]} 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.text.inverse};
  font-weight: ${theme.typography.fontWeight.semibold};
  font-size: ${theme.typography.fontSize.base};
`;

/**
 * Creates wide actions styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for actions styling
 */
export const createWideActionsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  
  button {
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    border-radius: ${theme.radius.sm};
    border: none;
    background: ${theme.colors.brand[500]};
    color: ${theme.colors.text.inverse};
    font-size: ${theme.typography.fontSize.sm};
    font-weight: ${theme.typography.fontWeight.medium};
    cursor: pointer;
    transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    min-width: 120px;
    
    &:hover {
      background: ${theme.colors.brand[600]};
      transform: translateY(-1px);
    }
    
    &:active {
      transform: translateY(0px);
    }
  }
`;

/**
 * Creates wide stats styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for stats styling
 */
export const createWideStatsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.tertiary};
  
  .stat {
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};
  }
  
  .stat-label {
    font-weight: ${theme.typography.fontWeight.medium};
    color: ${theme.colors.text.tertiary};
  }
`;

// Legacy export for backward compatibility
/** @deprecated Use createWideCardStyles instead */
export const WideCard = 'legacy-wide-card';

/** @deprecated Use createWideContentStyles instead */
export const WideContent = 'legacy-wide-content';

/** @deprecated Use createWideSidebarStyles instead */
export const WideSidebar = 'legacy-wide-sidebar';

/** @deprecated Use createWideHeaderStyles instead */
export const WideHeader = 'legacy-wide-header';

/** @deprecated Use createWideAvatarStyles instead */
export const WideAvatar = 'legacy-wide-avatar';

/** @deprecated Use createWideActionsStyles instead */
export const WideActions = 'legacy-wide-actions';

/** @deprecated Use createWideStatsStyles instead */
export const WideStats = 'legacy-wide-stats';
