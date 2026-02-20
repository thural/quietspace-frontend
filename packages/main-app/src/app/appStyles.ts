/**
 * App Styles - Enterprise Emotion CSS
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
 * Creates app container styles with theme switching support
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for app container styling
 */
export const createAppContainerStyles = (theme: ThemeTokens): string => css`
  height: 100vh;
  background-color: ${theme.colors.background.primary};
  transition: background-color ${theme.animation.duration.normal} ${theme.animation.easing.ease};
  
  /* Ensure proper theme switching */
  &[data-theme="dark"] {
    background-color: ${theme.colors.background.primary};
  }
  
  &[data-theme="light"] {
    background-color: ${theme.colors.background.primary};
  }
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createAppContainerStyles instead */
export const AppContainer = 'legacy-app-container-style';

const styles = () => ({
  app: '',
});

export default styles;
