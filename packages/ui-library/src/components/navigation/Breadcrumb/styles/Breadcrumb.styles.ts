/**
 * Breadcrumb Component Styles
 * 
 * Enterprise-grade Emotion CSS styles for Breadcrumb component
 * with theme integration, animations, and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Base container styles for breadcrumb navigation
 */
export const breadcrumbContainerStyles = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  width: 100%;
  padding: ${theme.spacing.sm} 0;
`;

/**
 * Navigation list styles
 */
export const breadcrumbNavStyles = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  width: 100%;
  flex-wrap: wrap;
`;

/**
 * Breadcrumb list (ordered list) styles
 */
export const breadcrumbListStyles = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  list-style: none;
  margin: 0;
  padding: 0;
  width: 100%;
  flex-wrap: wrap;
`;

/**
 * Individual breadcrumb item styles
 */
export const breadcrumbItemStyles = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large' = 'medium',
  isActive: boolean = false,
  isDisabled: boolean = false,
  isTruncated: boolean = false
) => css`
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
 * Breadcrumb link styles
 */
export const breadcrumbLinkStyles = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large' = 'medium',
  isActive: boolean = false
) => css`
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
 * Breadcrumb text styles (non-clickable items)
 */
export const breadcrumbTextStyles = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large' = 'medium',
  isActive: boolean = false
) => css`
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
 * Breadcrumb separator styles
 */
export const breadcrumbSeparatorStyles = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  margin: 0 ${theme.spacing.sm};
  color: ${theme.colors.text.tertiary};
  font-size: ${theme.typography.fontSize.sm};
  user-select: none;
`;

/**
 * Breadcrumb icon styles
 */
export const breadcrumbIconStyles = (theme: ThemeTokens) => css`
  display: flex;
  align-items: center;
  margin-right: ${theme.spacing.xs};
  font-size: ${theme.typography.fontSize.sm};
`;

/**
 * Truncated items indicator styles
 */
export const breadcrumbTruncatedStyles = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large' = 'medium'
) => css`
  display: flex;
  align-items: center;
  color: ${theme.colors.text.tertiary};
  font-size: ${getBreadcrumbFontSize(theme, size)};
  font-style: italic;
  margin: 0 ${theme.spacing.xs};
`;

/**
 * Get font size based on breadcrumb size
 */
const getBreadcrumbFontSize = (
  theme: ThemeTokens,
  size: 'small' | 'medium' | 'large' = 'medium'
) => {
  const fontSizes = {
    small: theme.typography.fontSize.sm,
    medium: theme.typography.fontSize.base,
    large: theme.typography.fontSize.lg
  };
  return fontSizes[size] || fontSizes.medium;
};

/**
 * Responsive styles for mobile devices
 */
export const breadcrumbResponsiveStyles = (theme: ThemeTokens) => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    ${breadcrumbListStyles(theme)} {
      flex-direction: column;
      align-items: flex-start;
      gap: ${theme.spacing.xs};
    }
    
    ${breadcrumbItemStyles(theme, 'medium', false, false, false)} {
      font-size: ${getBreadcrumbFontSize(theme, 'small')};
    }
    
    ${breadcrumbSeparatorStyles(theme)} {
      display: none;
    }
  }
`;

/**
 * Compact variant styles
 */
export const breadcrumbCompactStyles = (theme: ThemeTokens) => css`
  ${breadcrumbItemStyles(theme, 'medium', false, false, false)} {
    padding: 0;
    font-size: ${getBreadcrumbFontSize(theme, 'small')};
  }
  
  ${breadcrumbSeparatorStyles(theme)} {
    margin: 0 ${theme.spacing.xs};
  }
`;
