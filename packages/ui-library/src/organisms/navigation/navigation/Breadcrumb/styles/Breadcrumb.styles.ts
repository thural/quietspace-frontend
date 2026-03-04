/**
 * Breadcrumb Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for Breadcrumb component
 * with theme integration, animations, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Gets font size for breadcrumb items based on theme and size variant
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'small' | 'medium' | 'large'} size - Size variant
 * @returns {string} Font size value
 */
const getBreadcrumbFontSize = (theme: ThemeTokens, size: 'small' | 'medium' | 'large'): string => {
  const sizeMap = {
    small: theme.typography.fontSize.sm || '0.875rem',
    medium: theme.typography.fontSize.base || '1rem',
    large: theme.typography.fontSize.lg || '1.125rem'
  };

  return sizeMap[size] || sizeMap.medium;
};

/**
 * Creates breadcrumb container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for breadcrumb container styling
 */
export const createBreadcrumbContainerStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  width: 100%;
  padding: ${theme.spacing.sm} 0;
`;

/**
 * Creates breadcrumb navigation styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for breadcrumb navigation styling
 */
export const createBreadcrumbNavStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  width: 100%;
  flex-wrap: wrap;
`;

/**
 * Creates breadcrumb list styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for breadcrumb list styling
 */
export const createBreadcrumbListStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  list-style: none;
  margin: 0;
  padding: 0;
  width: 100%;
  flex-wrap: wrap;
`;

/**
 * Creates breadcrumb item styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'small' | 'medium' | 'large'} size - Item size variant
 * @param {boolean} isActive - Whether item is active
 * @param {boolean} isDisabled - Whether item is disabled
 * @param {boolean} isTruncated - Whether item is truncated
 * @returns {string} CSS string for breadcrumb item styling
 */
export const createBreadcrumbItemStyles = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large' = 'medium',
  isActive: boolean = false,
  isDisabled: boolean = false,
  isTruncated: boolean = false
): string => css`
  display: flex;
  align-items: center;
  color: ${isDisabled ?
    theme.colors.text.secondary :
    isActive ?
      theme.colors.text.primary :
      theme.colors.text.secondary};
  font-size: ${getBreadcrumbFontSize(theme, size)};
  font-weight: ${isActive ?
    theme.typography.fontWeight.medium :
    theme.typography.fontWeight.normal};
  text-decoration: none;
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  cursor: ${isDisabled ? 'not-allowed' : 'pointer'};
  opacity: ${isDisabled ? '0.6' : '1'};

  &:hover:not(:disabled) {
    color: ${theme.colors.brand[500]};
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }
`;

/**
 * Creates breadcrumb link styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'small' | 'medium' | 'large'} size - Link size variant
 * @param {boolean} isActive - Whether link is active
 * @returns {string} CSS string for breadcrumb link styling
 */
export const createBreadcrumbLinkStyles = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large' = 'medium',
  isActive: boolean = false
): string => css`
  display: flex;
  align-items: center;
  color: ${isActive ?
    theme.colors.text.primary :
    theme.colors.brand[500]};
  font-size: ${getBreadcrumbFontSize(theme, size)};
  font-weight: ${isActive ?
    theme.typography.fontWeight.medium :
    theme.typography.fontWeight.normal};
  text-decoration: none;
  transition: ${theme.animation.duration.fast} ${theme.animation.easing.ease};
  cursor: pointer;
  border-radius: ${theme.radius.sm};
  padding: ${theme.spacing.xs} ${theme.spacing.sm};

  &:hover {
    color: ${theme.colors.brand[600]};
    background-color: ${theme.colors.background.secondary};
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${theme.colors.brand[200]};
  }
`;

/**
 * Creates breadcrumb text styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'small' | 'medium' | 'large'} size - Text size variant
 * @param {boolean} isActive - Whether text is active
 * @returns {string} CSS string for breadcrumb text styling
 */
export const createBreadcrumbTextStyles = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large' = 'medium',
  isActive: boolean = false
): string => css`
  display: flex;
  align-items: center;
  color: ${isActive ?
    theme.colors.text.primary :
    theme.colors.text.secondary};
  font-size: ${getBreadcrumbFontSize(theme, size)};
  font-weight: ${isActive ?
    theme.typography.fontWeight.medium :
    theme.typography.fontWeight.normal};
`;

/**
 * Creates breadcrumb separator styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for breadcrumb separator styling
 */
export const createBreadcrumbSeparatorStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  margin: 0 ${theme.spacing.sm};
  color: ${theme.colors.text.tertiary};
  font-size: ${theme.typography.fontSize.sm};
  user-select: none;
`;

/**
 * Creates breadcrumb icon styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for breadcrumb icon styling
 */
export const createBreadcrumbIconStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  margin-right: ${theme.spacing.xs};
  font-size: ${theme.typography.fontSize.sm};
`;

/**
 * Creates breadcrumb truncated items indicator styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {'small' | 'medium' | 'large'} size - Truncated indicator size variant
 * @returns {string} CSS string for breadcrumb truncated indicator styling
 */
export const createBreadcrumbTruncatedStyles = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large' = 'medium'
): string => css`
  display: flex;
  align-items: center;
  color: ${theme.colors.text.tertiary};
  font-size: ${getBreadcrumbFontSize(theme, size)};
  font-style: italic;
  margin: 0 ${theme.spacing.xs};
`;

/**
 * Creates responsive styles for mobile devices using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for responsive breadcrumb styling
 */
export const createBreadcrumbResponsiveStyles = (theme: ThemeTokens): string => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .breadcrumb-list {
      flex-direction: column;
      align-items: flex-start;
      gap: ${theme.spacing.xs};
    }
    
    .breadcrumb-item {
      font-size: ${getBreadcrumbFontSize(theme, 'small')};
    }
    
    .breadcrumb-separator {
      display: none;
    }
  }
`;

/**
 * Creates compact variant styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for compact breadcrumb styling
 */
export const createBreadcrumbCompactStyles = (theme: ThemeTokens): string => css`
  .breadcrumb-item {
    padding: 0;
    font-size: ${getBreadcrumbFontSize(theme, 'small')};
  }
  
  .breadcrumb-separator {
    margin: 0 ${theme.spacing.xs};
  }
`;

// ============================================================================
// LEGACY EXPORTS (Deprecated - Use create* functions instead)
// ============================================================================

/**
 * @deprecated Use createBreadcrumbContainerStyles instead
 */
export const breadcrumbContainerStyles = createBreadcrumbContainerStyles;

/**
 * @deprecated Use createBreadcrumbNavStyles instead
 */
export const breadcrumbNavStyles = createBreadcrumbNavStyles;

/**
 * @deprecated Use createBreadcrumbListStyles instead
 */
export const breadcrumbListStyles = createBreadcrumbListStyles;

/**
 * @deprecated Use createBreadcrumbItemStyles instead
 */
export const breadcrumbItemStyles = createBreadcrumbItemStyles;

/**
 * @deprecated Use createBreadcrumbLinkStyles instead
 */
export const breadcrumbLinkStyles = createBreadcrumbLinkStyles;

/**
 * @deprecated Use createBreadcrumbTextStyles instead
 */
export const breadcrumbTextStyles = createBreadcrumbTextStyles;

/**
 * @deprecated Use createBreadcrumbSeparatorStyles instead
 */
export const breadcrumbSeparatorStyles = createBreadcrumbSeparatorStyles;

/**
 * @deprecated Use createBreadcrumbIconStyles instead
 */
export const breadcrumbIconStyles = createBreadcrumbIconStyles;

/**
 * @deprecated Use createBreadcrumbTruncatedStyles instead
 */
export const breadcrumbTruncatedStyles = createBreadcrumbTruncatedStyles;

/**
 * @deprecated Use createBreadcrumbResponsiveStyles instead
 */
export const breadcrumbResponsiveStyles = createBreadcrumbResponsiveStyles;

/**
 * @deprecated Use createBreadcrumbCompactStyles instead
 */
export const breadcrumbCompactStyles = createBreadcrumbCompactStyles;
