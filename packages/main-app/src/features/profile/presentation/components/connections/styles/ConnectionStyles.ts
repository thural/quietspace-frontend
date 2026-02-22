/**
 * Connection Component Styles - Enterprise Emotion CSS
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
 * Creates connection container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for connection container styling
 */
export const createConnectionContainerStyles = (theme: ThemeTokens): string => css`
  padding-top: ${theme.spacing.lg};
  top: 50%;
  left: 50%;
  color: ${theme.colors.text.primary};
  height: 50vh;
  margin: auto;
  display: block;
  position: fixed;
  flex-flow: row nowrap;
  transform: translate(-50%, -50%);
  z-index: 1000;
  border-radius: ${theme.radius.md};
  background-color: ${theme.colors.background.primary};
  gap: ${theme.spacing.sm};
  border: ${theme.border.sm} solid ${theme.colors.border.light};
  padding: ${theme.spacing.md};
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createConnectionContainerStyles instead */
export const Container = 'legacy-connection-container-style';

export const connectionStyles = {
  container: Container,
};
