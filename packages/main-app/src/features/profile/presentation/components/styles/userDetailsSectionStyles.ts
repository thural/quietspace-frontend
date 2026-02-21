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
 * @returns {string} CSS string for user details section container styling
 */
export const createUserDetailsSectionContainerStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md};
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.sm};
  }
`;

/**
 * Creates user details section header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for user details section header styling
 */
export const createUserDetailsSectionHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  margin-bottom: ${theme.spacing.sm};
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    align-items: flex-start;
    gap: ${theme.spacing.xs};
  }
`;

/**
 * Creates user details section content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for user details section content styling
 */
export const createUserDetailsSectionContentStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.base};
  line-height: 1.6;
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.typography.fontSize.lg};
  }
`;

/**
 * Creates user details section title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for user details section title styling
 */
export const createUserDetailsSectionTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xl};
  font-weight: ${theme.typography.fontWeight.bold};
  margin: 0 0 ${theme.spacing.sm} 0;
  color: ${theme.colors.text.primary};
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.typography.fontSize.base};
  }
`;

/**
 * Creates user details section item styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for user details section item styling
 */
export const createUserDetailsSectionItemStyles = (theme: ThemeTokens): string => css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${theme.spacing.sm}0;
  border-bottom: ${theme.border.sm} solid ${theme.colors.border.light};
  
  &:last-child {
    border-bottom: none;
  }
  
  // Responsive design
  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.xs} 0;
  }
`;

/**
 * Creates user details section label styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for user details section label styling
 */
export const createUserDetailsSectionLabelStyles = (theme: ThemeTokens): string => css`
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing.xs};
  font-size: ${theme.typography.fontSize.sm};
`;

/**
 * Creates user details section value styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for user details section value styling
 */
export const createUserDetailsSectionValueStyles = (theme: ThemeTokens): string => css`
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.sm};
`;

// Legacy export for backward compatibility during migration
/** @deprecated Use createUserDetailsSectionContainerStyles instead */
export const UserDetailsSectionContainer = 'legacy-user-details-section-container-style';

/** @deprecated Use createUserDetailsSectionHeaderStyles instead */
export const UserDetailsSectionHeader = 'legacy-user-details-section-header-style';

/** @deprecated Use createUserDetailsSectionContentStyles instead */
export const UserDetailsSectionContent = 'legacy-user-details-section-content-style';

/** @deprecated Use createUserDetailsSectionTitleStyles instead */
export const UserDetailsSectionTitle = 'legacy-user-details-section-title-style';

/** @deprecated Use createUserDetailsSectionItemStyles instead */
export const UserDetailsSectionItem = 'legacy-user-details-section-item-style';

/** @deprecated Use createUserDetailsSectionLabelStyles instead */
export const UserDetailsSectionLabel = 'legacy-user-details-section-label-style';

/** @deprecated Use createUserDetailsSectionValueStyles instead */
export const UserDetailsSectionValue = 'legacy-user-details-section-value-style';
