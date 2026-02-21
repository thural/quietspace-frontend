/**
 * Base Card Styles - Enterprise Emotion CSS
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
 * Creates base card styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for base card styling
 */
export const createBaseCardStyles = (theme: ThemeTokens): string => css`
  align-items: center;
  background: ${theme.colors.background.secondary};
  padding: ${theme.spacing.sm};
  border-radius: ${theme.radius.lg};
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  &:hover {
    background: ${theme.colors.background.tertiary};
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.md};
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createBaseCardStyles instead */
export const BaseCard = 'legacy-base-card-style';

const useStyles = () => ({
  baseCard: '',
});

export default useStyles;