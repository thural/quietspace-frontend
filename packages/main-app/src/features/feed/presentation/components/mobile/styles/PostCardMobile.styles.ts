/**
 * Mobile Post Card Component Styles - Enterprise Emotion CSS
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
 * Creates mobile card styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for card styling
 */
export const createMobileCardStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md};
  margin: ${theme.spacing.sm} 0;
  border-radius: ${theme.radius.lg};
  background: ${theme.colors.background.primary};
  box-shadow: ${theme.shadows.sm};
  
  // Mobile optimizations
  touch-action: manipulation;
  min-height: 44px; // Minimum touch target
  transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  
  &:active {
    transform: scale(0.98);
    box-shadow: ${theme.shadows.md};
  }
`;

/**
 * Creates mobile header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header styling
 */
export const createMobileHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.md};
`;

/**
 * Creates mobile avatar styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for avatar styling
 */
export const createMobileAvatarStyles = (theme: ThemeTokens): string => css`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${theme.colors.brand[500]} 0%, ${theme.colors.brand[600]} 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.text.inverse};
  font-weight: ${theme.typography.fontWeight.semibold};
  font-size: ${theme.typography.fontSize.sm};
`;

/**
 * Creates mobile content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for content styling
 */
export const createMobileContentStyles = (theme: ThemeTokens): string => css`
  flex: 1;
  
  h3 {
    margin: 0 0 ${theme.spacing.sm} 0;
    font-size: ${theme.typography.fontSize.base};
    font-weight: ${theme.typography.fontWeight.semibold};
    line-height: 1.3;
    color: ${theme.colors.text.primary};
  }
  
  p {
    margin: 0;
    font-size: ${theme.typography.fontSize.sm};
    line-height: 1.4;
    color: ${theme.colors.text.secondary};
  }
`;

/**
 * Creates mobile actions styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for actions styling
 */
export const createMobileActionsStyles = (theme: ThemeTokens): string => css`
  display: flex;
  gap: ${theme.spacing.sm};
  margin-top: ${theme.spacing.md};
  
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
    
    &:hover {
      background: ${theme.colors.brand[600]};
    }
    
    &:active {
      transform: scale(0.95);
    }
  }
`;

// Legacy export for backward compatibility
/** @deprecated Use createMobileCardStyles instead */
export const MobileCard = 'legacy-mobile-card';

/** @deprecated Use createMobileHeaderStyles instead */
export const MobileHeader = 'legacy-mobile-header';

/** @deprecated Use createMobileAvatarStyles instead */
export const MobileAvatar = 'legacy-mobile-avatar';

/** @deprecated Use createMobileContentStyles instead */
export const MobileContent = 'legacy-mobile-content';

/** @deprecated Use createMobileActionsStyles instead */
export const MobileActions = 'legacy-mobile-actions';
