/**
 * Custom Button Styles - Enterprise Emotion CSS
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
 * Creates custom button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for custom button styling
 */
export const createCustomButtonStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.text.inverse};
  margin-left: auto;
  width: fit-content;
  border: ${theme.border.sm} solid ${theme.colors.border.medium};
  padding: 6px 12px;
  font-size: ${theme.typography.fontSize.base};
  margin-top: ${theme.spacing.md};
  font-weight: ${theme.typography.fontWeight.medium};
  border-radius: ${theme.radius.md};
  background-color: ${theme.colors.brand[500]};
  cursor: pointer;
  transition: all ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  &:hover {
    background-color: ${theme.colors.brand[600]};
    border-color: ${theme.colors.brand[600]};
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.md};
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }
  
  &:active {
    transform: translateY(0);
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createCustomButtonStyles instead */
export const CustomButton = 'legacy-custom-button-style';

const styles = () => ({
  wrapper: '',
});

export default styles;
