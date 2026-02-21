/**
 * User Details Section Component Styles - Enterprise Emotion CSS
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
 * Creates user details section container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for container styling
 */
export const createContainerStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md};
`;

/**
 * Creates user details section header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header styling
 */
export const createHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  margin-bottom: ${theme.spacing.sm};
`;

/**
 * Creates user details section title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for title styling
 */
export const createTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xl};
  font-weight: ${theme.typography.fontWeight.bold};
  margin: 0;
`;

/**
 * Creates user details section content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for content styling
 */
export const createContentStyles = (theme: ThemeTokens): string => css`
  margin-top: ${theme.spacing.sm};
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createContainerStyles instead */
export const Container = 'legacy-container-style';

/** @deprecated Use createHeaderStyles instead */
export const Header = 'legacy-header-style';

/** @deprecated Use createTitleStyles instead */
export const Title = 'legacy-title-style';

/** @deprecated Use createContentStyles instead */
export const Content = 'legacy-content-style';

export const userDetailsSectionStyles = {
  container: Container,
  header: Header,
  title: Title,
  content: Content,
};
