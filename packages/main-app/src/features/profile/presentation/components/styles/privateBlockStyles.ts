/**
 * Private Block Component Styles - Enterprise Emotion CSS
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
 * Creates private block container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for private block container styling
 */
export const createPrivateBlockContainerStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.lg};
  background-color: ${theme.colors.background.secondary};
  border-radius: ${theme.radius.md};
  border: ${theme.border.sm} solid ${theme.colors.border.medium};
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.sm};
  }
`;

/**
 * Creates private block header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for private block header styling
 */
export const createPrivateBlockHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.sm};
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    align-items: flex-start;
    gap: ${theme.spacing.xs};
  }
`;

/**
 * Creates private block content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for private block content styling
 */
export const createPrivateBlockContentStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.sm};
  line-height: 1.5;
`;

/**
 * Creates private block title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for private block title styling
 */
export const createPrivateBlockTitleStyles = (theme: ThemeTokens): string => css`
  margin: 0;
  font-size: ${theme.typography.fontSize.base};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.primary};
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createPrivateBlockContainerStyles instead */
export const PrivateBlockContainer = 'legacy-private-block-container-style';

/** @deprecated Use createPrivateBlockHeaderStyles instead */
export const PrivateBlockHeader = 'legacy-private-block-header-style';

/** @deprecated Use createPrivateBlockContentStyles instead */
export const PrivateBlockContent = 'legacy-private-block-content-style';

/** @deprecated Use createPrivateBlockTitleStyles instead */
export const PrivateBlockTitle = 'legacy-private-block-title-style';
